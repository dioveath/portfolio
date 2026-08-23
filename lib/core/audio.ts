export class Sound {
  private readonly player: HTMLAudioElement;
  private playPromise: Promise<void> | null = null;
  private resumeHandler: (() => void) | null = null;

  constructor(srcPath: string, loop: boolean) {
    this.player = new Audio(srcPath);
    this.player.loop = loop;
  }

  public get loop(): boolean {
    return this.player.loop;
  }

  public set loop(value: boolean) {
    this.player.loop = value;
  }

  public play(volume: number = 1): void {
    this.stop();
    this.player.volume = volume;
    this.startPlayback();
  }

  private startPlayback(): void {
    this.playPromise = this.player.play().catch((error: DOMException) => {
      if (error.name !== 'NotAllowedError') {
        console.error('Unable to play audio:', error);
        return;
      }

      this.removeResumeHandler();
      this.resumeHandler = () => {
        this.removeResumeHandler();
        this.startPlayback();
      };
      document.addEventListener('pointerdown', this.resumeHandler, { once: true });
    });
  }

  private removeResumeHandler(): void {
    if (!this.resumeHandler) return;
    document.removeEventListener('pointerdown', this.resumeHandler);
    this.resumeHandler = null;
  }

  public pause(): void {
    this.player.pause();
  }

  public stop(): void {
    this.player.pause();
    this.player.currentTime = 0;
  }

  public async destroy(): Promise<void> {
    this.removeResumeHandler();
    await this.playPromise;
    this.stop();
    this.player.removeAttribute('src');
    this.player.load();
  }
}

export default class AudioManager {
  private readonly sounds: Record<string, Sound> = {};

  public loadSound(srcPath: string, soundName: string, loop: boolean = false): void {
    this.sounds[soundName] = new Sound(srcPath, loop);
  }

  public playSound(soundName: string, volume: number = 1): void {
    this.sounds[soundName]?.play(volume);
  }

  public stopSound(soundName: string): void {
    this.sounds[soundName]?.stop();
  }

  public pauseAll(): void {
    for (const sound of Object.values(this.sounds)) sound.pause();
  }

  public stopAll(): void {
    for (const sound of Object.values(this.sounds)) sound.stop();
  }

  public destroy(): void {
    for (const sound of Object.values(this.sounds)) void sound.destroy();
  }
}
