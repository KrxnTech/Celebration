/**
 * Romantic Audio Helper
 * Plays the user's song at a gentle, soft background volume (8% / 0.08)
 * as requested ("quit low but enough for understanding like 5 % or 10 %").
 * Provides instant mute/unmute and turn-off controls.
 */

class RomanticAudioManager {
  private audioElement: HTMLAudioElement | null = null;
  private audioSrc = './audio/30 Minutes With ARIJIT SINGH.mp3';
  private currentVolume = 0.08; // 8% volume (in the 5%-10% range)
  private isAudioPlaying = false;
  private listeners: ((playing: boolean) => void)[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      this.initAudio();
    }
  }

  private initAudio() {
    if (!this.audioElement && typeof window !== 'undefined') {
      this.audioElement = new Audio(this.audioSrc);
      this.audioElement.loop = true;
      this.audioElement.volume = this.currentVolume;

      this.audioElement.addEventListener('play', () => {
        this.isAudioPlaying = true;
        this.notifyListeners();
      });

      this.audioElement.addEventListener('pause', () => {
        this.isAudioPlaying = false;
        this.notifyListeners();
      });

      this.audioElement.addEventListener('ended', () => {
        this.isAudioPlaying = false;
        this.notifyListeners();
      });
    }
  }

  public subscribe(listener: (playing: boolean) => void) {
    this.listeners.push(listener);
    listener(this.isAudioPlaying);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener(this.isAudioPlaying));
  }

  public async play(): Promise<boolean> {
    this.initAudio();
    if (!this.audioElement) return false;

    try {
      this.audioElement.volume = this.currentVolume;
      await this.audioElement.play();
      this.isAudioPlaying = true;
      this.notifyListeners();
      return true;
    } catch {
      // Browser autoplay restriction before user gesture
      this.isAudioPlaying = false;
      this.notifyListeners();
      return false;
    }
  }

  public pause(): void {
    if (this.audioElement) {
      this.audioElement.pause();
      this.isAudioPlaying = false;
      this.notifyListeners();
    }
  }

  public stop(): void {
    if (this.audioElement) {
      this.audioElement.pause();
      this.audioElement.currentTime = 0;
      this.isAudioPlaying = false;
      this.notifyListeners();
    }
  }

  public toggle(): boolean {
    if (this.isAudioPlaying) {
      this.pause();
      return false;
    } else {
      this.play();
      return true;
    }
  }

  public setVolume(vol: number): void {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    if (this.audioElement) {
      this.audioElement.volume = this.currentVolume;
    }
  }

  public getVolume(): number {
    return this.currentVolume;
  }

  public isPlaying(): boolean {
    return this.isAudioPlaying;
  }
}

export const romanticAudio = new RomanticAudioManager();
