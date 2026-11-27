
export class WeddingMusic {
  private audio: HTMLAudioElement;
  private muted = false;
  private volume = 0.5;

  constructor() {
    this.audio = new Audio('/music/chandni.mp3');
    this.audio.loop = true;
    this.audio.volume = this.volume;
    this.audio.preload = 'auto';
  }

  isPlaying() {
    return !this.audio.paused;
  }

  isMuted() {
    return this.muted;
  }

  async start() {
    try {
      await this.audio.play();
    } catch (error) {
      console.error('Music playback failed:', error);
      throw error;
    }
  }

  stop() {
    this.audio.pause();
    this.audio.currentTime = 0;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    this.audio.muted = muted;
  }

  destroy() {
    this.audio.pause();
    this.audio.removeAttribute('src');
    this.audio.load();
  }
}
