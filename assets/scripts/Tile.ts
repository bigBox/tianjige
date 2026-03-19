import { _decorator, Component, Node, Sprite, Color, SpriteFrame, EventTouch, input, Input } from 'cc';
import { GridManager } from './GridManager';
const { ccclass, property } = _decorator;

/**
 * 数字块组件
 * 表示游戏中的一个数字块，处理点击和显示逻辑
 */
@ccclass('Tile')
export class Tile extends Component {
    
    @property(Sprite)
    sprite: Sprite = null;
    
    @property([SpriteFrame])
    numberSprites: SpriteFrame[] = [];
    
    // 网格位置
    private _gridX: number = -1;
    private _gridY: number = -1;
    
    // 数字值（1-5）
    private _tileValue: number = 1;
    
    // 是否被选中
    private _isSelected: boolean = false;
    
    onLoad() {
        // 注册触摸事件
        this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }
    
    onDestroy() {
        // 移除事件监听
        this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchCancel, this);
    }
    
    /**
     * 初始化数字块
     * @param x 网格X坐标
     * @param y 网格Y坐标
     * @param value 数字值（1-5）
     */
    public initialize(x: number, y: number, value: number): void {
        this._gridX = x;
        this._gridY = y;
        this._tileValue = Math.max(1, Math.min(value, 5));
        this.updateDisplay();
    }
    
    /**
     * 更新显示
     */
    private updateDisplay(): void {
        if (!this.sprite) return;
        
        // 设置数字精灵
        if (this.numberSprites.length >= this._tileValue) {
            this.sprite.spriteFrame = this.numberSprites[this._tileValue - 1];
        }
        
        // 根据是否选中改变颜色
        if (this._isSelected) {
            this.sprite.color = new Color(200, 200, 255, 255); // 浅蓝色
        } else {
            this.sprite.color = Color.WHITE;
        }
    }
    
    /**
     * 触摸开始事件
     */
    private onTouchStart(event: EventTouch): void {
        this._isSelected = true;
        this.updateDisplay();
        
        // 轻微放大效果
        this.node.setScale(1.1, 1.1, 1);
    }
    
    /**
     * 触摸结束事件
     */
    private onTouchEnd(event: EventTouch): void {
        this._isSelected = false;
        this.updateDisplay();
        
        // 恢复原始大小
        this.node.setScale(1, 1, 1);
        
        // 通知GridManager检查消除
        const gridManager = this.node.parent?.parent?.getComponent(GridManager);
        if (gridManager) {
            gridManager.checkAndClearMatches(this._gridX, this._gridY);
        }
    }
    
    /**
     * 触摸取消事件
     */
    private onTouchCancel(event: EventTouch): void {
        this._isSelected = false;
        this.updateDisplay();
        this.node.setScale(1, 1, 1);
    }
    
    /**
     * 获取网格位置
     */
    public get gridPosition(): { x: number, y: number } {
        return { x: this._gridX, y: this._gridY };
    }
    
    /**
     * 更新网格位置
     * @param x 新的X坐标
     * @param y 新的Y坐标
     */
    public updateGridPosition(x: number, y: number): void {
        this._gridX = x;
        this._gridY = y;
    }
    
    /**
     * 获取数字值
     */
    public get tileValue(): number {
        return this._tileValue;
    }
    
    /**
     * 设置数字值
     * @param value 新的数字值（1-5）
     */
    public set tileValue(value: number) {
        this._tileValue = Math.max(1, Math.min(value, 5));
        this.updateDisplay();
    }
    
    /**
     * 检查是否与另一个数字块相邻
     * @param other 另一个数字块
     */
    public isAdjacentTo(other: Tile): boolean {
        if (!other) return false;
        
        const dx = Math.abs(this._gridX - other.gridPosition.x);
        const dy = Math.abs(this._gridY - other.gridPosition.y);
        
        // 相邻：水平或垂直相邻，且距离为1
        return (dx === 1 && dy === 0) || (dx === 0 && dy === 1);
    }
    
    /**
     * 检查是否与另一个数字块值相同
     * @param other 另一个数字块
     */
    public hasSameValue(other: Tile): boolean {
        return other && this._tileValue === other.tileValue;
    }
    
    /**
     * 播放消除动画
     */
    public playClearAnimation(): void {
        // 简单的缩放消失动画
        this.node.runAction(
            cc.scaleTo(0.2, 0, 0).easing(cc.easeBackIn())
        );
    }
    
    /**
     * 播放下落动画
     * @param targetY 目标Y位置
     * @param duration 动画时长
     */
    public playDropAnimation(targetY: number, duration: number = 0.3): void {
        const targetPos = cc.v3(this.node.position.x, targetY, 0);
        this.node.runAction(
            cc.moveTo(duration, targetPos).easing(cc.easeSineOut())
        );
    }
}