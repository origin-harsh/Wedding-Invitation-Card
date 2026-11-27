// A self-contained wedding music engine using the Web Audio API.
// Generates a looping shehnai-style melodic piece with a tanpura drone
// and a soft tabla-like rhythm — no external audio files required.

type Voice = {
  osc: OscillatorNode;
  gain: GainNode;
};

export class WeddingMusic {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneNodes: Voice[] = [];
  private melodyTimer: number | null = null;
  private rhythmTimer: number | null = null;
  private playing = false;
  private muted = false;
  private volume = 0.35;

  // Raga-inspired melodic phrase in D (Sa = D4).
  // Frequencies approximate just-intonation intervals for a soothing feel.
  // Notes: D  E  F#  G  A  B  C#  D  (Bilawal / major-ish thaat)
  private readonly noteFreqs: Record<string, number> = {
    D4: 293.66,
    E4: 329.63,
    Fs4: 369.99,
    G4: 392.0,
    A4: 440.0,
    B4: 493.88,
    Cs5: 554.37,
    D5: 587.33,
    E5: 659.25,
    Fs5: 739.99,
    A5: 880.0,
    R: 0, // rest
  };

  // A gentle ascending + descending melodic phrase (16 steps)
  private readonly melody: string[] = [
    'D4', 'E4', 'Fs4', 'A4',
    'A4', 'B4', 'A4', 'Fs4',
    'E4', 'D4', 'E4', 'Fs4',
    'D4', 'E4', 'Fs4', 'A4',
    'B4', 'A4', 'Fs4', 'E4',
    'D4', 'Fs4', 'A4', 'B4',
    'A4', 'Fs4', 'E4', 'D4',
    'E4', 'Fs4', 'E4', 'D4',
  ];

  // Rhythm pattern: 1 = strike, 0 = silence (8th notes)
  private readonly rhythm: number[] = [
    1, 0, 1, 1, 0, 1, 0, 1,
    1, 0, 1, 0, 1, 1, 0, 1,
  ];

  private tempo = 130; // ms per step for melody (moderate, meditative)

  isPlaying() {
    return this.playing;
  }

  isMuted() {
    return this.muted;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      const target = muted ? 0 : this.volume;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        target,
        this.ctx.currentTime + 0.2
      );
    }
  }

  start() {
    if (this.playing) return;

    if (!this.ctx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new Ctx();
    }
    const ctx = this.ctx;
    if (ctx.state === 'suspended') ctx.resume();

    // master gain with gentle fade-in
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(
      this.muted ? 0 : this.volume,
      ctx.currentTime + 1.5
    );

    // soft reverb-ish via a lowpass + slight delay
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2200;
    filter.Q.value = 0.5;

    const delay = ctx.createDelay();
    delay.delayTime.value = 0.18;
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.25;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;

    this.masterGain.connect(filter);
    filter.connect(ctx.destination);
    filter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(ctx.destination);
    delay.connect(feedback);
    feedback.connect(delay);

    this.startDrone(ctx, filter);
    this.startMelody(ctx, filter);
    this.startRhythm(ctx, filter);

    this.playing = true;
  }

  stop() {
    if (this.melodyTimer) {
      clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.rhythmTimer) {
      clearInterval(this.rhythmTimer);
      this.rhythmTimer = null;
    }
    this.droneNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(this.ctx!.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + 0.5);
        osc.stop(this.ctx!.currentTime + 0.6);
      } catch {
        /* already stopped */
      }
    });
    this.droneNodes = [];

    if (this.masterGain && this.ctx) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
    }

    // suspend context after fadeout
    setTimeout(() => {
      if (this.ctx && this.ctx.state !== 'closed') {
        this.ctx.suspend();
      }
    }, 700);

    this.playing = false;
  }

  // Tanpura-style continuous drone: Sa + Pa (D + A)
  private startDrone(ctx: AudioContext, dest: AudioNode) {
    const droneFreqs = [146.83, 220.0]; // D3 (low Sa) + A3 (Pa)
    droneFreqs.forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;

      const gain = ctx.createGain();
      gain.gain.value = 0.12;

      // slow shimmer
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.15;
      lfoGain.gain.value = 0.04;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);
      lfo.start();

      osc.connect(gain);
      gain.connect(dest);
      osc.start();

      this.droneNodes.push({ osc, gain });
    });
  }

  // Shehnai-style melodic line — steps through the phrase
  private startMelody(ctx: AudioContext, dest: AudioNode) {
    let step = 0;

    const playNote = () => {
      const noteName = this.melody[step % this.melody.length];
      step++;
      if (noteName === 'R') return;

      const freq = this.noteFreqs[noteName];
      if (!freq) return;

      const now = ctx.currentTime;
      const duration = (this.tempo / 1000) * 1.8;

      // primary oscillator — shehnai-like (triangle + sawtooth blend)
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = freq;

      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.value = freq;
      const osc2Gain = ctx.createGain();
      osc2Gain.gain.value = 0.15;

      // slight pitch bend for ornamentation (meend)
      osc.frequency.setValueAtTime(freq * 0.98, now);
      osc.frequency.linearRampToValueAtTime(freq, now + 0.05);
      osc.frequency.linearRampToValueAtTime(freq * 1.01, now + duration * 0.7);
      osc.frequency.linearRampToValueAtTime(freq, now + duration);

      const gain = ctx.createGain();
      // envelope: gentle attack, sustain, soft release
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.04);
      gain.gain.linearRampToValueAtTime(0.18, now + duration * 0.5);
      gain.gain.linearRampToValueAtTime(0, now + duration);

      osc.connect(gain);
      osc2.connect(osc2Gain);
      osc2Gain.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    };

    // play first note immediately, then on interval
    playNote();
    this.melodyTimer = window.setInterval(playNote, this.tempo);
  }

  // Soft tabla-like percussive taps
  private startRhythm(ctx: AudioContext, dest: AudioNode) {
    let step = 0;
    const interval = this.tempo / 2; // 8th notes

    const playTap = () => {
      const hit = this.rhythm[step % this.rhythm.length];
      step++;
      if (!hit) return;

      const now = ctx.currentTime;
      const isStrong = step % 16 === 1;

      // noise burst for tabla skin
      const bufferSize = ctx.sampleRate * 0.08;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = isStrong ? 180 : 320;
      filter.Q.value = 2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(isStrong ? 0.18 : 0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      noise.start(now);
      noise.stop(now + 0.1);
    };

    this.rhythmTimer = window.setInterval(playTap, interval);
  }

  destroy() {
    this.stop();
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}
