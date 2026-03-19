/**
 * 游戏配置
 * 定义游戏的核心参数和设置
 */

export interface GameConfig {
    // 游戏基本信息
    gameName: string;
    version: string;
    
    // 分辨率设置
    designResolution: {
        width: number;
        height: number;
        policy: ResolutionPolicy;
    };
    
    // 游戏网格设置
    grid: {
        width: number;
        height: number;
        tileSize: number;
        tileSpacing: number;
        tileTypes: number;
    };
    
    // 游戏规则
    rules: {
        minMatchCount: number;
        baseScorePerTile: number;
        comboMultiplier: number;
        gameTime: number; // 秒
        timeBonusPerMatch: number;
    };
    
    // 分数设置
    scoring: {
        match3: number;
        match4: number;
        match5: number;
        match6Plus: number;
        comboBonus: number;
    };
    
    // 颜色配置
    colors: {
        tileColors: string[];
        backgroundColor: string;
        uiBackgroundColor: string;
        textColor: string;
        highlightColor: string;
    };
    
    // 动画配置
    animations: {
        tileClearDuration: number;
        tileDropDuration: number;
        tileSpawnDuration: number;
        uiFadeDuration: number;
    };
    
    // 音效配置
    audio: {
        enabled: boolean;
        volume: number;
        soundEffects: SoundEffectConfig[];
    };
}

export enum ResolutionPolicy {
    FIXED_WIDTH = 'fixed_width',
    FIXED_HEIGHT = 'fixed_height',
    SHOW_ALL = 'show_all',
    NO_BORDER = 'no_border',
    EXACT_FIT = 'exact_fit'
}

export interface SoundEffectConfig {
    name: string;
    path: string;
    volume: number;
}

/**
 * 默认游戏配置
 */
export const DefaultGameConfig: GameConfig = {
    gameName: '数字消除大师',
    version: '1.0.0',
    
    designResolution: {
        width: 720,
        height: 1280,
        policy: ResolutionPolicy.FIXED_HEIGHT
    },
    
    grid: {
        width: 5,
        height: 7,
        tileSize: 100,
        tileSpacing: 10,
        tileTypes: 5
    },
    
    rules: {
        minMatchCount: 3,
        baseScorePerTile: 10,
        comboMultiplier: 1.5,
        gameTime: 60,
        timeBonusPerMatch: 2
    },
    
    scoring: {
        match3: 30,      // 3个相连：30分
        match4: 50,      // 4个相连：50分
        match5: 80,      // 5个相连：80分
        match6Plus: 120, // 6个以上：120分
        comboBonus: 20   // 连击奖励
    },
    
    colors: {
        tileColors: [
            '#FF6B6B', // 红色
            '#4ECDC4', // 青色
            '#FFD166', // 黄色
            '#06D6A0', // 绿色
            '#118AB2'  // 蓝色
        ],
        backgroundColor: '#1A1A2E',
        uiBackgroundColor: '#16213E',
        textColor: '#FFFFFF',
        highlightColor: '#FFD166'
    },
    
    animations: {
        tileClearDuration: 0.2,
        tileDropDuration: 0.3,
        tileSpawnDuration: 0.4,
        uiFadeDuration: 0.25
    },
    
    audio: {
        enabled: true,
        volume: 0.7,
        soundEffects: [
            { name: 'click', path: 'sounds/click', volume: 0.5 },
            { name: 'match', path: 'sounds/match', volume: 0.6 },
            { name: 'clear', path: 'sounds/clear', volume: 0.7 },
            { name: 'game_over', path: 'sounds/game_over', volume: 0.8 },
            { name: 'victory', path: 'sounds/victory', volume: 0.8 }
        ]
    }
};

/**
 * 配置管理器
 */
export class ConfigManager {
    private static _instance: ConfigManager = null;
    private config: GameConfig = DefaultGameConfig;
    
    public static get instance(): ConfigManager {
        if (!ConfigManager._instance) {
            ConfigManager._instance = new ConfigManager();
        }
        return ConfigManager._instance;
    }
    
    private constructor() {
        this.loadConfig();
    }
    
    /**
     * 获取游戏配置
     */
    public getConfig(): GameConfig {
        return { ...this.config };
    }
    
    /**
     * 更新配置
     * @param newConfig 新的配置（部分更新）
     */
    public updateConfig(newConfig: Partial<GameConfig>): void {
        this.config = { ...this.config, ...newConfig };
        this.saveConfig();
    }
    
    /**
     * 重置为默认配置
     */
    public resetToDefault(): void {
        this.config = { ...DefaultGameConfig };
        this.saveConfig();
    }
    
    /**
     * 获取网格配置
     */
    public getGridConfig() {
        return this.config.grid;
    }
    
    /**
     * 获取规则配置
     */
    public getRulesConfig() {
        return this.config.rules;
    }
    
    /**
     * 获取分数配置
     */
    public getScoringConfig() {
        return this.config.scoring;
    }
    
    /**
     * 获取颜色配置
     */
    public getColorsConfig() {
        return this.config.colors;
    }
    
    /**
     * 获取动画配置
     */
    public getAnimationsConfig() {
        return this.config.animations;
    }
    
    /**
     * 获取音效配置
     */
    public getAudioConfig() {
        return this.config.audio;
    }
    
    /**
     * 根据匹配数量计算分数
     * @param matchCount 匹配数量
     * @param comboCount 连击次数
     */
    public calculateScore(matchCount: number, comboCount: number = 0): number {
        const scoring = this.config.scoring;
        let baseScore = 0;
        
        if (matchCount >= 6) {
            baseScore = scoring.match6Plus;
        } else if (matchCount === 5) {
            baseScore = scoring.match5;
        } else if (matchCount === 4) {
            baseScore = scoring.match4;
        } else if (matchCount >= 3) {
            baseScore = scoring.match3;
        }
        
        // 应用连击加成
        if (comboCount > 0) {
            baseScore += comboCount * scoring.comboBonus;
        }
        
        return baseScore;
    }
    
    /**
     * 加载配置
     */
    private loadConfig(): void {
        try {
            const saved = localStorage.getItem('number_match_game_config');
            if (saved) {
                const parsed = JSON.parse(saved);
                this.config = { ...DefaultGameConfig, ...parsed };
            }
        } catch (error) {
            console.warn('Failed to load config, using defaults:', error);
        }
    }
    
    /**
     * 保存配置
     */
    private saveConfig(): void {
        try {
            localStorage.setItem('number_match_game_config', JSON.stringify(this.config));
        } catch (error) {
            console.error('Failed to save config:', error);
        }
    }
}