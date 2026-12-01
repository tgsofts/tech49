const SoundFX = {
  enabled: true,
  ctx: null,
  bgmStarted: false,

  init() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      if (!this.bgmStarted && this.enabled) this.startMusic();
    } catch (e) {}
  },

  startMusic() {
    this.bgmStarted = true;
    const chords = [
      [110.0, 164.8, 220.0, 261.6],
      [87.3,  130.8, 174.6, 220.0],
      [130.8, 196.0, 246.9, 293.6],
      [98.0,  146.8, 196.0, 246.9]
    ];
    let step = 0;

    const playChord = () => {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      chords[step++ % chords.length].forEach(freq => {
        const osc = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        flt.type = "lowpass";
        flt.frequency.setValueAtTime(380, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.016, now + 1.5);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.0);
        osc.connect(flt);
        flt.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 5.1);
      });
    };

    playChord();
    setInterval(playChord, 5000);
  },

  tone(freq, type, duration, vol = 0.08) {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  blip()    { this.tone(950, "sine", 0.03, 0.015); },
  click()   { this.init(); this.tone(600, "triangle", 0.06, 0.07); },
  success() { this.init(); this.tone(523, "sine", 0.15); setTimeout(() => this.tone(659, "sine", 0.15), 100); setTimeout(() => this.tone(784, "sine", 0.3), 200); },
  error()   { this.init(); this.tone(180, "sawtooth", 0.25); setTimeout(() => this.tone(140, "sawtooth", 0.35), 180); },
  alarm()   { this.init(); this.tone(440, "square", 0.2); setTimeout(() => this.tone(330, "square", 0.3), 220); }
};

document.addEventListener("pointerdown", () => SoundFX.init(), { once: true });
