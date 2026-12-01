const SoundFX = {
  enabled: true,
  ctx: null,
  bgmStarted: false,
  rogueMode: false,

  init() {
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === "suspended") this.ctx.resume();
      if (!this.bgmStarted && this.enabled) this.startMusic();
    } catch (e) {}
  },

  setRogueMode(isRogue) {
    this.rogueMode = isRogue;
  },

  startMusic() {
    this.bgmStarted = true;
    const calmChords = [
      { pad: [110.0, 164.8, 220.0], arp: [329.6, 392.0, 440.0, 493.9] },
      { pad: [87.3,  130.8, 174.6], arp: [349.2, 440.0, 523.3, 440.0] },
      { pad: [130.8, 196.0, 246.9], arp: [392.0, 493.9, 587.3, 659.3] },
      { pad: [98.0,  146.8, 196.0], arp: [392.0, 440.0, 493.9, 392.0] }
    ];
    const battleBass = [55.0, 55.0, 65.4, 73.4, 55.0, 55.0, 82.4, 73.4]; // Aggressive A1-C2-D2-E2
    const battleArp  = [220.0, 261.6, 329.6, 440.0, 329.6, 261.6, 246.9, 329.6];
    let tick = 0;

    setInterval(() => {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;

      if (!this.rogueMode) {
        // ACT I: Calm Space Ambient (triggers every 16 ticks = 4.8s)
        if (tick % 16 === 0) {
          const chord = calmChords[(tick / 16) % calmChords.length];
          chord.pad.forEach(freq => {
            const osc = this.ctx.createOscillator(), flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
            osc.type = "sawtooth"; osc.frequency.setValueAtTime(freq, now);
            flt.type = "lowpass"; flt.frequency.setValueAtTime(360, now);
            g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.014, now + 1.2); g.gain.exponentialRampToValueAtTime(0.0001, now + 4.6);
            osc.connect(flt); flt.connect(g); g.connect(this.ctx.destination);
            osc.start(now); osc.stop(now + 4.7);
          });
          chord.arp.forEach((n, i) => {
            const t = now + i * 1.1;
            const o = this.ctx.createOscillator(), g = this.ctx.createGain();
            o.type = "triangle"; o.frequency.setValueAtTime(n, t);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.02, t + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
            o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 1.4);
          });
        }
      } else {
        // ACT II & III: Intense Cinematic Assault Pulse (triggers every 300ms)
        const step = tick % 8;

        // 1. Driving Synth Bass
        const bassOsc = this.ctx.createOscillator(), bassFlt = this.ctx.createBiquadFilter(), bassGain = this.ctx.createGain();
        bassOsc.type = "sawtooth";
        bassOsc.frequency.setValueAtTime(battleBass[step], now);
        bassFlt.type = "lowpass";
        bassFlt.frequency.setValueAtTime(280, now);
        bassFlt.frequency.exponentialRampToValueAtTime(110, now + 0.26);
        bassGain.gain.setValueAtTime(0.06, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        bassOsc.connect(bassFlt); bassFlt.connect(bassGain); bassGain.connect(this.ctx.destination);
        bassOsc.start(now); bassOsc.stop(now + 0.29);

        // 2. Deep Kick Drum on beats 0, 2, 4, 6
        if (step % 2 === 0) {
          const kickOsc = this.ctx.createOscillator(), kickGain = this.ctx.createGain();
          kickOsc.type = "sine";
          kickOsc.frequency.setValueAtTime(120, now);
          kickOsc.frequency.exponentialRampToValueAtTime(35, now + 0.18);
          kickGain.gain.setValueAtTime(0.11, now);
          kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          kickOsc.connect(kickGain); kickGain.connect(this.ctx.destination);
          kickOsc.start(now); kickOsc.stop(now + 0.23);
        }

        // 3. Urgent High Synth Arpeggio
        const arpOsc = this.ctx.createOscillator(), arpGain = this.ctx.createGain();
        arpOsc.type = "square";
        arpOsc.frequency.setValueAtTime(battleArp[step], now);
        arpGain.gain.setValueAtTime(0.012, now);
        arpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        arpOsc.connect(arpGain); arpGain.connect(this.ctx.destination);
        arpOsc.start(now); arpOsc.stop(now + 0.25);
      }
      tick++;
    }, 300);
  },

  tone(freq, type, duration, vol = 0.08) {
    if (!this.enabled || !this.ctx) return;
    const osc = this.ctx.createOscillator(), gain = this.ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain); gain.connect(this.ctx.destination); osc.start(); osc.stop(this.ctx.currentTime + duration);
  },

  blip()    { this.tone(950, "sine", 0.03, 0.015); },
  click()   { this.init(); this.tone(600, "triangle", 0.06, 0.07); },
  success() { this.init(); this.tone(523, "sine", 0.15); setTimeout(() => this.tone(659, "sine", 0.15), 100); setTimeout(() => this.tone(784, "sine", 0.3), 200); },
  error()   { this.init(); this.tone(180, "sawtooth", 0.25); setTimeout(() => this.tone(140, "sawtooth", 0.35), 180); },
  alarm()   { this.init(); this.tone(440, "square", 0.2); setTimeout(() => this.tone(330, "square", 0.3), 220); }
};

document.addEventListener("pointerdown", () => SoundFX.init(), { once: true });
