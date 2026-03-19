import { _decorator, Component, AudioSource, AudioClip } from 'cc';
import { ConfigManager } from '../configs/GameConfig';
const { ccclass, property } = _decorator;

/**
 * 音效管理器
 * 负责游戏音效的播放和管理
 */
@ccclass('AudioManager')
export class AudioManager extends Component {
    
    private static _instance: AudioManager = null;
    
    @property(AudioSource)
    audioSource: AudioSource = null;
    
    @property([AudioClip])
    audioClips: AudioClip[] = [];
    
    // 音效映射
    private soundMap: Map<string, AudioClip> = new Map();
    
    // 音效配置
    private volume: number = 0.7;
    private enabled: boolean = true;
    
    public static get instance(): AudioManager {
        return AudioManager._instance;
    }
    
    onLoad() {
        if (AudioManager._instance && AudioManager._instance !== this) {
            this.destroy();
            return;
        }
        AudioManager._instance = this;
        
        // 初始化音效映射
        this.initializeSoundMap();
        
        // 加载配置
        this.loadAudioConfig();
    }
    
    /**
     * 初始化音效映射
     */
    private initializeSoundMap(): void {
        // 这里可以根据实际音效文件进行映射
        // 暂时使用索引映射
        const soundNames = ['click', 'match', 'clear', 'game_over', 'victory'];
        
        soundNames.forEach((name, index) => {
            if (index < this.audioClips.length) {
                this.soundMap.set(name, this.audioClips[index]);
            }
        });
    }
    
    /**
     * 加载音效配置
     */
    private loadAudioConfig(): void {
        const audioConfig = ConfigManager.instance.getAudioConfig();
        this.enabled = audioConfig.enabled;
        this.volume = audioConfig.volume;
        
        if (this.audioSource) {
            this.audioSource.volume = this.volume;
        }
    }
    
    /**
     * 播放音效
     * @param soundName 音效名称
     * @param volume 音量（0-1）
     */
    public playSound(soundName: string, volume: number = 1.0): void {
        if (!this.enabled || !this.audioSource) return;
        
        const clip = this.soundMap.get(soundName);
        if (clip) {
            this.audioSource.playOneShot(clip, volume * this.volume);
        }
    }
    
    /**
     * 播放点击音效
     */
    public playClickSound(): void {
        this.playSound('click', 0.5);
    }
    
    /**
     * 播放匹配音效
     */
    public playMatchSound(): void {
        this.playSound('match', 0.6);
    }
    
    /**
     * 播放消除音效
     */
    public playClearSound(): void {
        this.playSound('clear', 0.7);
    }
    
    /**
     * 播放游戏结束音效
     */
    public playGameOverSound(): void {
        this.playSound('game_over', 0.8);
    }
    
    /**
     * 播放胜利音效
     */
    public playVictorySound(): void {
        this.playSound('victory', 0.8);
    }
    
    /**
     * 设置音效启用状态
     * @param enabled 是否启用
     */
    public setEnabled(enabled: boolean): void {
        this.enabled = enabled;
    }
    
    /**
     * 设置音量
     * @param volume 音量（0-1）
     */
    public setVolume(volume: number): void {
        this.volume = Math.max(0, Math.min(1, volume));
        if (this.audioSource) {
            this.audioSource.volume = this.volume;
        }
        
        // 保存配置
        ConfigManager.instance.updateConfig({
            audio: {
                ...ConfigManager.instance.getAudioConfig(),
                volume: this.volume
            }
        });
    }
    
    /**
     * 获取当前音量
     */
    public getVolume(): number {
        return this.volume;
    }
    
    /**
     * 获取音效启用状态
     */
    public isEnabled(): boolean {
        return this.enabled;
    }
    
    /**
     * 停止所有音效
     */
    public stopAllSounds(): void {
        if (this.audioSource) {
            this.audioSource.stop();
        }
    }
    
    /**
     * 暂停音效
     */
    public pause(): void {
        if (this.audioSource && this.audioSource.playing) {
            this.audioSource.pause();
        }
    }
    
    /**
     * 恢复音效
     */
    public resume(): void {
        if (this.audioSource && !this.audioSource.playing) {
            this.audioSource.play();
        }
    }
}