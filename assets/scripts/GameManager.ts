import { _decorator, Component, director, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 游戏总管理器
 * 负责游戏状态管理、场景切换、数据持久化
 */
@ccclass('GameManager')
export class GameManager extends Component {
    
    private static _instance: GameManager = null;
    
    // 游戏状态
    private _gameState: GameState = GameState.MENU;
    private _score: number = 0;
    private _highScore: number = 0;
    
    // 游戏配置
    private readonly GRID_WIDTH: number = 5;
    private readonly GRID_HEIGHT: number = 7;
    private readonly TILE_TYPES: number = 5; // 1-5
    
    public static get instance(): GameManager {
        return GameManager._instance;
    }
    
    onLoad() {
        if (GameManager._instance && GameManager._instance !== this) {
            this.destroy();
            return;
        }
        GameManager._instance = this;
        director.addPersistRootNode(this.node);
        
        // 加载最高分
        this.loadHighScore();
    }
    
    start() {
        console.log('GameManager started');
    }
    
    /**
     * 开始新游戏
     */
    public startNewGame(): void {
        this._gameState = GameState.PLAYING;
        this._score = 0;
        director.loadScene('Game');
    }
    
    /**
     * 返回主菜单
     */
    public returnToMenu(): void {
        this._gameState = GameState.MENU;
        director.loadScene('Main');
    }
    
    /**
     * 游戏结束
     */
    public gameOver(): void {
        this._gameState = GameState.GAME_OVER;
        
        // 更新最高分
        if (this._score > this._highScore) {
            this._highScore = this._score;
            this.saveHighScore();
        }
        
        director.loadScene('GameOver');
    }
    
    /**
     * 增加分数
     * @param points 增加的分数
     */
    public addScore(points: number): void {
        this._score += points;
        console.log(`Score: ${this._score}`);
    }
    
    /**
     * 获取当前分数
     */
    public get score(): number {
        return this._score;
    }
    
    /**
     * 获取最高分
     */
    public get highScore(): number {
        return this._highScore;
    }
    
    /**
     * 获取游戏状态
     */
    public get gameState(): GameState {
        return this._gameState;
    }
    
    /**
     * 获取网格宽度
     */
    public get gridWidth(): number {
        return this.GRID_WIDTH;
    }
    
    /**
     * 获取网格高度
     */
    public get gridHeight(): number {
        return this.GRID_HEIGHT;
    }
    
    /**
     * 获取数字类型数量
     */
    public get tileTypes(): number {
        return this.TILE_TYPES;
    }
    
    /**
     * 保存最高分到本地存储
     */
    private saveHighScore(): void {
        try {
            localStorage.setItem('number_match_high_score', this._highScore.toString());
        } catch (error) {
            console.error('Failed to save high score:', error);
        }
    }
    
    /**
     * 从本地存储加载最高分
     */
    private loadHighScore(): void {
        try {
            const saved = localStorage.getItem('number_match_high_score');
            if (saved) {
                this._highScore = parseInt(saved, 10);
            }
        } catch (error) {
            console.error('Failed to load high score:', error);
        }
    }
}

/**
 * 游戏状态枚举
 */
export enum GameState {
    MENU = 'menu',
    PLAYING = 'playing',
    PAUSED = 'paused',
    GAME_OVER = 'game_over'
}