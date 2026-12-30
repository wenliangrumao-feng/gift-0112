/**
 * Procedural ASMR & Tactical Sound Engine (Zero external MP3 dependencies!)
 * Synthesizes crispy chocolate/sugar glaze crackles, soft squishy bounces,
 * keypad clicks, pink snap, card flips, scratch grain, and fallback music-box.
 */
(function (global) {
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.noiseBuffer = null;
      this.muted = false;
      this.musicBoxTimer = null;
      this.musicBoxPlaying = false;
      this.lastScratchAt = 0;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this._buildNoiseBuffer();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    unlock() {
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        gain.gain.value = 0.0001;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.01);
      } catch (_) {}
    }

    _buildNoiseBuffer() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 1.0;
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.muted) {
        this.stopMusicBox();
      }
    }

    vibrate(pattern) {
      try {
        if (navigator && typeof navigator.vibrate === "function") {
          navigator.vibrate(pattern);
        }
      } catch (_) {}
    }

    playKeyClick() {
      this.vibrate(10);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(860, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    playError() {
      this.vibrate([30, 40, 30]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.11].forEach((offset) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(200, now + offset);
        osc.frequency.linearRampToValueAtTime(150, now + offset + 0.08);
        gain.gain.setValueAtTime(0.08, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.095);
      });
    }

    playUnlockSuccess() {
      this.vibrate([25, 30, 45]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const t = now + i * 0.08;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
    }

    /**
     * Multi-layered ASMR Crispy Glaze Crunch ("咔嚓咔嚓") + Soft Squishy Thump
     * @param {number} progress 0..1 current crack ratio
     */
    playCrunch(progress = 0.3) {
      const vib = progress > 0.65 ? [28, 12, 40] : [20, 10, 26];
      this.vibrate(vib);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;

      const now = ctx.currentTime;

      // 1) Soft gelatinous squishy core thump
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = "sine";
      thumpOsc.frequency.setValueAtTime(165, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(62, now + 0.11);
      thumpGain.gain.setValueAtTime(0.16, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      thumpOsc.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.13);

      // 2) Clustered crispy shell crackles (4 to 6 sharp glassy snaps)
      const count = 4 + Math.floor(progress * 3);
      for (let i = 0; i < count; i++) {
        const delay = i * (0.014 + Math.random() * 0.016);
        const start = now + delay;
        const dur = 0.014 + Math.random() * 0.018;

        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(2200 + Math.random() * 4400, start);
        filter.Q.setValueAtTime(2.6 + Math.random() * 2.5, start);

        const gain = ctx.createGain();
        const peak = 0.28 + Math.random() * 0.18;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(peak, start + 0.002);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        const offset = Math.random() * 0.6;
        src.start(start, offset, dur + 0.01);
      }

      // 3) Crisp high-frequency glaze snap accent
      const snapSrc = ctx.createBufferSource();
      snapSrc.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(4200, now);
      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.22, now + 0.005);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      snapSrc.connect(hp);
      hp.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapSrc.start(now + 0.005, Math.random() * 0.5, 0.04);
    }

    /**
     * Juicy shell-burst shatter + happy pink sparkle chime!
     */
    playBurst() {
      this.vibrate([45, 20, 65, 20, 95]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      // Big multi-shard crunch cascade
      for (let i = 0; i < 9; i++) {
        const start = now + i * 0.018;
        const dur = 0.02 + Math.random() * 0.024;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1900 + Math.random() * 5000, start);
        filter.Q.setValueAtTime(2.2, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.32, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(start, Math.random() * 0.5, dur + 0.01);
      }

      // Sparkling chime celebration
      const notes = [659.25, 830.61, 987.77, 1318.51];
      notes.forEach((f, idx) => {
        const t = now + 0.08 + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.45);
      });
    }

    /**
     * Pink Infinity Snap!
     */
    playSnap() {
      this.vibrate([40, 25, 90]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      // Sharp finger snap impulse
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(2100, now);
      bp.Q.setValueAtTime(3.2, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.55, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(ctx.destination);
      src.start(now, 0.1, 0.06);

      // Magical pink shimmer sweep
      [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98].forEach((f, i) => {
        const t = now + 0.06 + i * 0.055;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.58);
      });
    }

    playCardFlip() {
      this.vibrate(12);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(3200, now + 0.09);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now, 0.2, 0.12);
    }

    playScratchTick() {
      const ts = performance.now();
      if (ts - this.lastScratchAt < 48) return;
      this.lastScratchAt = ts;
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.setValueAtTime(3600 + Math.random() * 1400, now);
      hp.Q.setValueAtTime(3, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(ctx.destination);
      src.start(now, Math.random() * 0.5, 0.035);
    }

    /**
     * Gentle built-in pink music-box Birthday melody (fallback before FlowMusic MP3 is added)
     */
    startMusicBox() {
      if (this.muted || this.musicBoxPlaying) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      this.musicBoxPlaying = true;

      // Happy Birthday melody (notes in Hz, duration in beats)
      const melody = [
        [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [523.25, 1], [493.88, 2],
        [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [587.33, 1], [523.25, 2],
        [392.0, 0.75], [392.0, 0.25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440.0, 1.5],
        [698.46, 0.75], [698.46, 0.25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.2]
      ];
      let idx = 0;
      const beatMs = 430;

      const playNext = () => {
        if (!this.musicBoxPlaying || this.muted) return;
        const [freq, beats] = melody[idx];
        idx = (idx + 1) % melody.length;

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        overtone.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        overtone.frequency.setValueAtTime(freq * 2, now);

        const overGain = ctx.createGain();
        overGain.gain.value = 0.16;

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + beats * 0.48 + 0.35);

        osc.connect(gain);
        overtone.connect(overGain);
        overGain.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + beats * 0.5 + 0.4);
        overtone.stop(now + beats * 0.5 + 0.4);

        this.musicBoxTimer = setTimeout(playNext, beats * beatMs);
      };

      playNext();
    }

    stopMusicBox() {
      this.musicBoxPlaying = false;
      if (this.musicBoxTimer) {
        clearTimeout(this.musicBoxTimer);
        this.musicBoxTimer = null;
      }
    }

    /**
     * Sage Ice Wall crack sound (level 1 or 2)
     */
    playIceCrack(level = 1) {
      this.vibrate(level === 2 ? [25, 15, 35] : 22);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      const count = level === 2 ? 5 : 3;
      for (let i = 0; i < count; i++) {
        const start = now + i * 0.018;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(4800 + Math.random() * 2800, start);
        bp.Q.setValueAtTime(4.5, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.24, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.025);
        src.connect(bp);
        bp.connect(gain);
        gain.connect(ctx.destination);
        src.start(start, Math.random() * 0.5, 0.03);
      }

      const chime = ctx.createOscillator();
      const cg = ctx.createGain();
      chime.type = "sine";
      chime.frequency.setValueAtTime(level === 2 ? 2350 : 1850, now);
      chime.frequency.exponentialRampToValueAtTime(1180, now + 0.12);
      cg.gain.setValueAtTime(0.11, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      chime.connect(cg);
      cg.connect(ctx.destination);
      chime.start(now);
      chime.stop(now + 0.14);
    }

    /**
     * Full Sage Ice Wall shatter!
     */
    playIceShatter() {
      this.vibrate([40, 18, 55, 18, 70]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      for (let i = 0; i < 10; i++) {
        const start = now + i * 0.016;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.setValueAtTime(3600 + Math.random() * 3200, start);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.26, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.035);
        src.connect(hp);
        hp.connect(gain);
        gain.connect(ctx.destination);
        src.start(start, Math.random() * 0.5, 0.045);
      }

      [2093, 2637, 3135, 3520].forEach((freq, idx) => {
        const t = now + idx * 0.035;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.24);
      });
    }

    /**
     * Gentle airflow candle blow-out + starry wish chime
     */
    playBlowOut() {
      this.vibrate([25, 25, 45]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      // Soft breath whoosh
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = "bandpass";
      lp.frequency.setValueAtTime(900, now);
      lp.frequency.exponentialRampToValueAtTime(320, now + 0.35);
      lp.Q.setValueAtTime(1.4, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      src.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);
      src.start(now, 0.05, 0.42);

      // Magical wish arpeggio
      [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => {
        const t = now + 0.18 + i * 0.06;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
      });
    }

    /**
     * Firework pop + sparkly crackle
     */
    playFireworkPop() {
      this.vibrate(18);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
      og.gain.setValueAtTime(0.2, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.19);

      for (let i = 0; i < 6; i++) {
        const start = now + 0.03 + i * 0.028;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(2400 + Math.random() * 3800, start);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.14, start);
        g.gain.exponentialRampToValueAtTime(0.001, start + 0.05);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(start, Math.random() * 0.5, 0.06);
      }
    }

    /**
     * Gacha machine crank ratchet + capsule drop pop!
     */
    playGachaSpin() {
      this.vibrate([18, 28, 18, 28, 35]);
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // 4 ratchet clicks
      [0, 0.09, 0.18, 0.28].forEach((offset, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(520 + i * 65, now + offset);
        osc.frequency.exponentialRampToValueAtTime(220, now + offset + 0.04);
        g.gain.setValueAtTime(0.075, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.045);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.05);
      });

      // Capsule pop-out chime
      [659.25, 880, 1174.66].forEach((f, idx) => {
        const t = now + 0.44 + idx * 0.07;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.13, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.34);
      });
    }
  }

  global.SoundEngine = new SoundEngine();
})(window);
