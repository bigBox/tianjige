import { _decorator, Component, Label, Button, Node, ProgressBar } from 'cc';
import { GameManager, GameState } from './GameManager';
const { ccclass, property } = _decorator;

/**
 * UI管理器
 * 负责游戏界面的更新和控制
 */
@ccclass('UIManager')
export class UIManager extends Component {
    
    // 主菜单UI
    @property(Node)
    menuUI: Node = null;
    
    @property(Button)
    startButton: Button = null;
    
    @property(Label)
    highScoreLabel: Label = null;
    
    // 游戏UI
    @property(Node)
    gameUI: Node = null;
    
    @property(Label)
    scoreLabel: Label = null;
    
    @property(Label)
    timerLabel: Label = null;
    
    @property(ProgressBar)
    timerProgress: ProgressBar = null;
    
    @property(Button)
    pauseButton: Button = null;
    
    // 游戏结束UI
    @property(Node)
    gameOverUI: Node = null;
    
    @property(Label)
    finalScoreLabel: Label = null;
    
    @property(Label)
    bestScoreLabel: Label = null;
    
    @property(Button)
    restartButton: Button = null;
    
    @property(Button)
    menuButton: Button = null;
    
    // 游戏计时器
    private gameTimer: number = 60; // 60秒游戏时间
    private timerInterval: any = null;
    
    onLoad() {
        this.initializeUI();
        this.setupEventListeners();
    }
    
    start() {
        this.updateUIForState(GameManager.instance.gameState);
    }
    
    /**
     * 初始化UI
     */
    private initializeUI(): void {
        // 确保只有一个UI管理器
        const existingManagers = this.node.parent?.getComponentsInChildren(UIManager);
        if (existingManagers && existingManagers.length > 1) {
            this.destroy();
            return;
        }
    }
    
    /**
     * 设置事件监听器
     */
    private setupEventListeners(): void {
        // 开始按钮
        if (this.startButton) {
            this.startButton.node.on(Button.EventType.CLICK, this.onStartButtonClick, this);
        }
        
        // 暂停按钮
        if (this.pauseButton) {
            this.pauseButton.node.on(Button.EventType.CLICK, this.onPauseButtonClick, this);
        }
        
        // 重新开始按钮
        if (this.restartButton) {
            this.restartButton.node.on(Button.EventType.CLICK, this.onRestartButtonClick, this);
        }
        
        // 返回菜单按钮
        if (this.menuButton) {
            this.menuButton.node.on(Button.EventType.CLICK, this.onMenuButtonClick, this);
        }
    }
    
    /**
     * 根据游戏状态更新UI
     * @param state 游戏状态
     */
    public updateUIForState(state: GameState): void {
        // 隐藏所有UI
        if (this.menuUI) this.menuUI.active = false;
        if (this.gameUI) this.gameUI.active = false;
        if (this.gameOverUI) this.gameOverUI.active = false;
        
        switch (state) {
            case GameState.MENU:
                this.showMenuUI();
                break;
                
            case GameState.PLAYING:
                this.showGameUI();
                this.startGameTimer();
                break;
                
            case GameState.PAUSED:
                this.showGameUI();
                this.stopGameTimer();
                break;
                
            case GameState.GAME_OVER:
                this.showGameOverUI();
                this.stopGameTimer();
                break;
        }
    }
    
    /**
     * 显示主菜单UI
     */
    private showMenuUI(): void {
        if (this.menuUI) {
            this.menuUI.active = true;
            
            // 更新最高分显示
            if (this.highScoreLabel) {
                this.highScoreLabel.string = `最高分: ${GameManager.instance.highScore}`;
            }
        }
    }
    
    /**
     * 显示游戏UI
     */
    private showGameUI(): void {
        if (this.gameUI) {
            this.gameUI.active = true;
            
            // 更新分数显示
            this.updateScoreDisplay();
            
            // 更新计时器显示
            this.updateTimerDisplay();
        }
    }
    
    /**
     * 显示游戏结束UI
     */
    private showGameOverUI(): void {
        if (this.gameOverUI) {
            this.gameOverUI.active = true;
            
            // 更新最终分数
            if (this.finalScoreLabel) {
                this.finalScoreLabel.string = `得分: ${GameManager.instance.score}`;
            }
            
            // 更新最佳分数
            if (this.bestScoreLabel) {
                this.bestScoreLabel.string = `最佳: ${GameManager.instance.highScore}`;
            }
        }
    }
    
    /**
     * 更新分数显示
     */
    public updateScoreDisplay(): void {
        if (this.scoreLabel) {
            this.scoreLabel.string = `分数: ${GameManager.instance.score}`;
        }
    }
    
    /**
     * 更新计时器显示
     */
    private updateTimerDisplay(): void {
        if (this.timerLabel) {
            this.timerLabel.string = `时间: ${Math.ceil(this.gameTimer)}`;
        }
        
        if (this.timerProgress) {
            this.timerProgress.progress = this.gameTimer / 60;
        }
    }
    
    /**
     * 开始游戏计时器
     */
    private startGameTimer(): void {
        this.gameTimer = 60; // 重置为60秒
        
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.timerInterval = setInterval(() => {
            this.gameTimer -= 0.1;
            this.updateTimerDisplay();
            
            if (this.gameTimer <= 0) {
                this.gameTimer = 0;
                this.stopGameTimer();
                GameManager.instance.gameOver();
            }
        }, 100);
    }
    
    /**
     * 停止游戏计时器
     */
    private stopGameTimer(): void {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    
    /**
     * 开始按钮点击事件
     */
    private onStartButtonClick(): void {
        GameManager.instance.startNewGame();
    }
    
    /**
     * 暂停按钮点击事件
     */
    private onPauseButtonClick(): void {
        const gameManager = GameManager.instance;
        
        if (gameManager.gameState === GameState.PLAYING) {
            gameManager['_gameState'] = GameState.PAUSED;
            this.stopGameTimer();
        } else if (gameManager.gameState === GameState.PAUSED) {
            gameManager['_gameState'] = GameState.PLAYING;
            this.startGameTimer();
        }
    }
    
    /**
     * 重新开始按钮点击事件
     */
    private onRestartButtonClick(): void {
        GameManager.instance.startNewGame();
    }
    
    /**
     * 返回菜单按钮点击事件
     */
    private onMenuButtonClick(): void {
        GameManager.instance.returnToMenu();
    }
    
    /**
     * 增加时间（道具效果）
     * @param seconds 增加的秒数
     */
    public addTime(seconds: number): void {
        this.gameTimer += seconds;
        this.updateTimerDisplay();
    }
    
    /**
     * 重置UI状态
     */
    public resetUI(): void {
        this.gameTimer = 60;
        this.updateTimerDisplay();
        this.updateScoreDisplay();
    }
    
    onDestroy() {
        this.stopGameTimer();
        
        // 移除事件监听器
        if (this.startButton) {
            this.startButton.node.off(Button.EventType.CLICK, this.onStartButtonClick, this);
        }
        
        if (this.pauseButton) {
            this.pauseButton.node.off(Button.EventType.CLICK, this.onPauseButtonClick, this);
        }
        
        if (this.restartButton) {
            this.restartButton.node.off(Button.EventType.CLICK, this.onRestartButtonClick, this);
        }
        
        if (this.menuButton) {
            this.menuButton.node.off(Button.EventType.CLICK, this.onMenuButtonClick, this);
        }
    }
}