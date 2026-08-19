class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private uiGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private currentAmbientSource: AudioNode | null = null;
  private isMuted: boolean = true;
  private volume: number = 0.5;

  public init(uiSoundEnabled: boolean, ambientSoundEnabled: boolean, volume: number) {
    this.isMuted = !uiSoundEnabled && !ambientSoundEnabled;
    this.volume = Math.max(0, Math.min(1, volume));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.uiGain = this.ctx.createGain();
        this.uiGain.gain.setValueAtTime(0.7, this.ctx.currentTime);
        this.uiGain.connect(this.masterGain);

        this.ambientGain = this.ctx.createGain();
        this.ambientGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
        this.ambientGain.connect(this.masterGain);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public playUiSound(type: 'pin' | 'save' | 'comment' | 'open' | 'drawer' | 'success' | 'fail' | 'notify') {
    const ctx = this.ensureContext();
    if (!ctx || !this.uiGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    gain.connect(this.uiGain);
    osc.connect(gain);

    switch (type) {
      case 'pin':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(580, now);
        osc.frequency.exponentialRampToValueAtTime(320, now + 0.08);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.09);
        break;

      case 'save':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
        break;

      case 'comment':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.setValueAtTime(480, now + 0.04);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.11);
        break;

      case 'open':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.07);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.08);
        break;

      case 'drawer':
        // Filtered low scrape
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(90, now + 0.15);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.16);
        break;

      case 'success':
        // Soft three-note wooden/paper acoustic cue (C4 -> E4 -> G4)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(261.63, now); // C4
        osc.frequency.setValueAtTime(329.63, now + 0.09); // E4
        osc.frequency.setValueAtTime(392.00, now + 0.18); // G4
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now);
        osc.stop(now + 0.46);
        break;

      case 'fail':
        // Quiet low tap (110 Hz rapid dampening)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.12);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
        break;

      case 'notify':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.setValueAtTime(680, now + 0.06);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.23);
        break;
    }
  }

  public setAmbient(theme: 'quiet' | 'wind' | 'archive' | 'crt' | 'lantern' | 'patternLab' | 'none') {
    this.stopAmbient();
    if (theme === 'none') return;

    const ctx = this.ensureContext();
    if (!ctx || !this.ambientGain) return;

    const now = ctx.currentTime;

    if (theme === 'crt') {
      // 60 Hz hum + subtle harmonics
      const osc60 = ctx.createOscillator();
      osc60.type = 'sine';
      osc60.frequency.setValueAtTime(60, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.06, now);
      gain.connect(this.ambientGain);
      osc60.connect(gain);
      osc60.start();
      this.currentAmbientSource = osc60;
    } else if (theme === 'patternLab') {
      // 110 Hz deep sine harmonic
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.04, now);
      gain.connect(this.ambientGain);
      osc.connect(gain);
      osc.start();
      this.currentAmbientSource = osc;
    } else if (theme === 'archive' || theme === 'wind' || theme === 'quiet' || theme === 'lantern') {
      // Low noise buffer
      try {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.05;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(theme === 'wind' ? 320 : 180, now);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(theme === 'quiet' ? 0.02 : 0.05, now);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ambientGain);

        noise.start();
        this.currentAmbientSource = noise;
      } catch (e) {
        // Fallback gracefully
      }
    }
  }

  public stopAmbient() {
    if (this.currentAmbientSource) {
      try {
        (this.currentAmbientSource as any).stop?.();
        this.currentAmbientSource.disconnect();
      } catch (e) {}
      this.currentAmbientSource = null;
    }
  }
}

export const audioEngine = new ProceduralAudioEngine();
