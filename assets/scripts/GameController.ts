import { _decorator, Component, director } from 'cc';
import { GameManager, GameState } from './GameManager';
import { GridManager } from './GridManager';
import { UIManager } from './UIManager';
import { AudioManager } from './AudioManager';
import { ConfigManager } from '../configs/GameConfig';
const { ccclass, property } = _decorator;

/**
 * 游戏控制器
 * 整合所有游戏系统，协调游戏流程
 */
@ccclass('GameController')
export class GameController extends Component {
    
    @property(GridManager)
    gridManager: GridManager = null;
    
    @property(UIManager)
    uiManager: UIManager = null;
    
    @property(AudioManager)
    audioManager: AudioManager = null;
    
    // 游戏状态
    private comboCount: number = 0;
    private lastMatchTime: number = 0;
    private comboTimeout: number = 2000; // 2秒内算连击
    
    onLoad() {
        // 确保单例
        const existingControllers = this.node.parent?.getComponentsInChildren(GameController);
        if (existingControllers && existingControllers.length > 1) {
            this.destroy();
            return;
        }
        
        // 初始化游戏系统
        this.initializeGameSystems();
    }
    
    start() {
        console.log('GameController started');
        
        // 开始游戏
        this.startGame();
    }
    
    /**
     * 初始化游戏系统
     */
    private initializeGameSystems(): void {
        // 确保所有必要的组件都存在
        if (!this.gridManager) {
            console.warn('GridManager not found, attempting to find...');
            this.gridManager = this.node.getComponentInChildren(GridManager);
        }
        
        if (!this.uiManager) {
            console.warn('UIManager not found, attempting to find...');
            this.uiManager = this.node.getComponentInChildren(UIManager);
        }
        
        if (!this.audioManager) {
            console.warn('AudioManager not found, attempting to find...');
            this.audioManager = this.node.getComponentInChildren(AudioManager);
        }
        
        // 加载游戏配置
        this.loadGameConfig();
    }
    
    /**
     * 加载游戏配置
     */
    private loadGameConfig(): void {
        const config = ConfigManager.instance.getConfig();
        console.log('Game config loaded:', config);
    }
    
    /**
     * 开始游戏
     */
    public startGame(): void {
        console.log('Starting game...');
        
        // 重置游戏状态
        this.resetGameState();
        
        // 重置网格
        if (this.gridManager) {
            this.gridManager.resetGrid();
        }
        
        // 重置UI
        if (this.uiManager) {
            this.uiManager.resetUI();
        }
        
        // 播放开始音效
        if (this.audioManager) {
            this.audioManager.playClickSound();
        }
        
        // 更新游戏状态
        GameManager.instance['_gameState'] = GameState.PLAYING;
        
        console.log('Game started successfully');
    }
    
    /**
     * 重置游戏状态
     */
    private resetGameState(): void {
        this.comboCount = 0;
        this.lastMatchTime = 0;
        
        // 重置游戏管理器分数
        GameManager.instance['_score'] = 0;
    }
    
    /**
     * 处理数字块点击
     * @param tileX 数字块X坐标
     * @param tileY 数字块Y坐标
     */
    public onTileClicked(tileX: number, tileY: number): void {
        if (GameManager.instance.gameState !== GameState.PLAYING) {
            return;
        }
        
        // 播放点击音效
        if (this.audioManager) {
            this.audioManager.playClickSound();
        }
        
        // 检查消除
        if (this.gridManager) {
            const matchedCount = this.gridManager.checkAndClearMatches(tileX, tileY);
            
            if (matchedCount > 0) {
                this.handleSuccessfulMatch(matchedCount);
            }
        }
    }
    
    /**
     * 处理成功匹配
     * @param matchedCount 匹配数量
     */
    private handleSuccessfulMatch(matchedCount: number): void {
        const currentTime = Date.now();
        
        // 检查连击
        if (currentTime - this.lastMatchTime < this.comboTimeout) {
            this.comboCount++;
        } else {
            this.comboCount = 1;
        }
        
        this.lastMatchTime = currentTime;
        
        // 计算分数
        const score = ConfigManager.instance.calculateScore(matchedCount, this.comboCount);
        GameManager.instance.addScore(score);
        
        // 更新UI
        if (this.uiManager) {
            this.uiManager.updateScoreDisplay();
        }
        
        // 播放匹配音效
        if (this.audioManager) {
            if (matchedCount >= 5) {
                this.audioManager.playVictorySound();
            } else {
                this.audioManager.playMatchSound();
            }
        }
        
        // 显示连击提示
        if (this.comboCount > 1) {
            this.showComboMessage(this.comboCount);
        }
        
        console.log(`Matched ${matchedCount} tiles, combo: ${this.comboCount}, score: ${score}`);
    }
    
    /**
     * 显示连击消息
     * @param comboCount 连击次数
     */
    private showComboMessage(comboCount: number): void {
        // 这里可以添加连击UI显示
        console.log(`COMBO x${comboCount}!`);
        
        // 播放连击音效
        if (this.audioManager) {
            this.audioManager.playClearSound();
        }
    }
    
    /**
     * 暂停游戏
     */
    public pauseGame(): void {
        if (GameManager.instance.gameState === GameState.PLAYING) {
            GameManager.instance['_gameState'] = GameState.PAUSED;
            
            // 暂停音效
            if (this.audioManager) {
                this.audioManager.pause();
            }
            
            console.log('Game paused');
        }
    }
    
    /**
     * 恢复游戏
     */
    public resumeGame(): void {
        if (GameManager.instance.gameState === GameState.PAUSED) {
            GameManager.instance['_gameState'] = GameState.PLAYING;
            
            // 恢复音效
            if (this.audioManager) {
                this.audioManager.resume();
            }
            
            console.log('Game resumed');
        }
    }
    
    /**
     * 重新开始游戏
     */
    public restartGame(): void {
        console.log('Restarting game...');
        
        // 播放点击音效
        if (this.audioManager) {
            this.audioManager.playClickSound();
        }
        
        // 重新开始游戏
        this.startGame();
    }
    
    /**
     * 返回主菜单
     */
    public returnToMenu(): void {
        console.log('Returning to menu...');
        
        // 播放点击音效
        if (this.audioManager) {
            this.audioManager.playClickSound();
        }
        
        // 返回主菜单
        GameManager.instance.returnToMenu();
    }
    
    /**
     * 游戏结束
     */
    public gameOver(): void {
        console.log('Game over!');
        
        // 播放游戏结束音效
        if (this.audioManager) {
            this.audioManager.playGameOverSound();
        }
        
        // 更新游戏状态
        GameManager.instance.gameOver();
    }
    
    /**
     * 添加时间奖励
     * @param seconds 增加的秒数
     */
    public addTimeBonus(seconds: number): void {
        if (this.uiManager) {
            this.uiManager.addTime(seconds);
        }
    }
    
    /**
     * 更新游戏配置
     * @param configUpdates 配置更新
     */
    public updateGameConfig(configUpdates: any): void {
        ConfigManager.instance.updateConfig(configUpdates);
        
        // 重新加载配置
        this.loadGameConfig();
    }
    
    /**
     * 获取当前连击数
     */
    public getComboCount(): number {
        return this.comboCount;
    }
    
    /**
     * 获取游戏状态
     */
    public getGameState(): GameState {
        return GameManager.instance.gameState;
    }
    
    update(deltaTime: number) {
        // 游戏逻辑更新
        if (GameManager.instance.gameState === GameState.PLAYING) {
            // 这里可以添加每帧更新的逻辑
        }
    }
    
    onDestroy() {
        console.log('GameController destroyed');
    }
}