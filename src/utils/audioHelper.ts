/**
 * Romantic Audio Helper
 * Provides seamless playback for the anniversary website.
 * If a custom audio file (tu-thodi-der.mp3) is present in public/audio/,
 * it plays it; otherwise it synthesizes a gentle, romantic acoustic piano
 * chord progression inspired by "Tu Thodi Der Aur Thehar Ja" using Web Audio API.
 */

class RomanticAudioManager {
  private ctx: AudioContext | null = null;
  private isSynthesizing = false;
  private synthInterval: any = null;
  private audioElement: HTMLAudioElement | null = null;
  private isAudioElementPlaying = false;
  private isMuted = false;

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public initAudioElement(src: string): HTMLAudioElement {
    if (!this.audioElement && typeof window !== 'undefined') {
      this.audioElement = new Audio(src);
      this.audioElement.loop = true;
      this.audioElement.volume = 0.5;
    }
    return this.audioElement!;
  }

  // Play a soft bell/piano tone
  private playNote(freq: number, duration: number, delay: number = 0) {
    if (!this.ctx || this.isMuted) return;

    setTimeout(() => {
      if (!this.ctx || this.isMuted || !this.isSynthesizing) return;
      try {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Soft piano envelope
        const now = this.ctx.currentTime;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
      } catch (e) {
        // Safe catch for browser restrictions
      }
    }, delay);
  }

  // Romantic acoustic chord progression (C - G/B - Am - F)
  private playChordProgression() {
    // Notes: C4, E4, G4, B4, A4, D4, F4
    const chords = [
      [261.63, 329.63, 392.00, 523.25], // C Major
      [246.94, 293.66, 392.00, 493.88], // G/B
      [220.00, 261.63, 329.63, 440.00], // A minor
      [174.61, 261.63, 349.23, 440.00], // F Major
    ];

    let chordIdx = 0;
    const step = () => {
      if (!this.isSynthesizing) return;
      const currentChord = chords[chordIdx];
      // Arpeggiate
      currentChord.forEach((freq, i) => {
        this.playNote(freq, 2.5, i * 400);
      });
      chordIdx = (chordIdx + 1) % chords.length;
    };

    step();
    this.synthInterval = setInterval(step, 2400);
  }

  public play(src?: string): Promise<boolean> {
    this.initContext();
    this.isMuted = false;

    if (src) {
      const audio = this.initAudioElement(src);
      return audio.play().then(() => {
        this.isAudioElementPlaying = true;
        this.stopSynth();
        return true;
      }).catch(() => {
        // Fallback to ambient romantic synth if file is not yet placed
        this.startSynth();
        return false;
      });
    } else {
      this.startSynth();
      return Promise.resolve(true);
    }
  }

  public startSynth() {
    this.initContext();
    if (this.isSynthesizing) return;
    this.isSynthesizing = true;
    this.playChordProgression();
  }

  public stopSynth() {
    this.isSynthesizing = false;
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }

  public pause() {
    this.stopSynth();
    if (this.audioElement) {
      this.audioElement.pause();
      this.isAudioElementPlaying = false;
    }
  }

  public toggle(src?: string): boolean {
    if (this.isAudioElementPlaying || this.isSynthesizing) {
      this.pause();
      return false;
    } else {
      this.play(src);
      return true;
    }
  }

  public isPlaying(): boolean {
    return this.isAudioElementPlaying || this.isSynthesizing;
  }
}

export const romanticAudio = new RomanticAudioManager();
