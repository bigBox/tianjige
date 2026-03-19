/**
 * 场景配置
 * 定义游戏中的场景信息和配置
 */

export interface SceneConfig {
    name: string;
    path: string;
    type: SceneType;
    uiLayers: UILayer[];
}

export enum SceneType {
    MENU = 'menu',
    GAME = 'game',
    GAME_OVER = 'game_over',
    SETTINGS = 'settings'
}

export interface UILayer {
    name: string;
    zIndex: number;
    components: string[];
}

/**
 * 场景配置数据
 */
export const SceneConfigs: Record<string, SceneConfig> = {
    Main: {
        name: 'Main',
        path: 'scenes/Main',
        type: SceneType.MENU,
        uiLayers: [
            {
                name: 'Background',
                zIndex: 0,
                components: ['Sprite']
            },
            {
                name: 'Title',
                zIndex: 10,
                components: ['Label', 'Sprite']
            },
            {
                name: 'Buttons',
                zIndex: 20,
                components: ['Button', 'Label']
            },
            {
                name: 'HighScore',
                zIndex: 30,
                components: ['Label']
            }
        ]
    },
    
    Game: {
        name: 'Game',
        path: 'scenes/Game',
        type: SceneType.GAME,
        uiLayers: [
            {
                name: 'Background',
                zIndex: 0,
                components: ['Sprite']
            },
            {
                name: 'GameGrid',
                zIndex: 10,
                components: ['Node', 'GridManager']
            },
            {
                name: 'GameUI',
                zIndex: 20,
                components: ['UIManager', 'Label', 'Button', 'ProgressBar']
            },
            {
                name: 'PauseMenu',
                zIndex: 30,
                components: ['Node', 'Button', 'Label']
            }
        ]
    },
    
    GameOver: {
        name: 'GameOver',
        path: 'scenes/GameOver',
        type: SceneType.GAME_OVER,
        uiLayers: [
            {
                name: 'Background',
                zIndex: 0,
                components: ['Sprite']
            },
            {
                name: 'Result',
                zIndex: 10,
                components: ['Label', 'Sprite']
            },
            {
                name: 'Buttons',
                zIndex: 20,
                components: ['Button', 'Label']
            },
            {
                name: 'ScoreDisplay',
                zIndex: 30,
                components: ['Label']
            }
        ]
    }
};

/**
 * 获取场景配置
 * @param sceneName 场景名称
 */
export function getSceneConfig(sceneName: string): SceneConfig | null {
    return SceneConfigs[sceneName] || null;
}

/**
 * 获取所有场景配置
 */
export function getAllSceneConfigs(): SceneConfig[] {
    return Object.values(SceneConfigs);
}

/**
 * 根据类型获取场景配置
 * @param type 场景类型
 */
export function getSceneConfigsByType(type: SceneType): SceneConfig[] {
    return Object.values(SceneConfigs).filter(config => config.type === type);
}