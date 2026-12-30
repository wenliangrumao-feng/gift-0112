/**
 * Interactive Crispy Squishy Physics & Glaze-Crack Canvas Engine
 * Skins:
 *  0: 粉色巧克力脆皮小猪猪 (🐖瑞限定)
 *  1: 草莓脆皮生日小蛋糕
 *  2: 蓝白脆皮瑞幸冰杯
 *  3: 隐藏款 · 粉色爆能器脆皮 (zmjjkk 降维打击 / 酱味大鸡)
 */
(function (global) {
  const HIT_WORDS = [
    "咔嚓！大饼 -999",
    "脆皮裂开啦！",
    "怨气 -100 💥",
    "浩克点了个赞 👍",
    "爽！咔嚓咔嚓",
    "破班退退退！",
    "压力粉碎中 ✨",
    "甜度 +100 🍓"
  ];

  const ZMJJKK_HIT_WORDS = [
    "🍗 酱味大鸡！",
    "都是同龄人，本来没想降维打击！",
    "康康附体！一枪秒破班！",
    "大狙架死画饼上级！🎯",
    "都是铜陵人，酱味大鸡！",
    "零伤四杀！烦恼清零！💥"
  ];

  class CrispySquishyEngine {
    constructor(canvas, wrapEl, floatLayerEl, callbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.wrapEl = wrapEl;
      this.floatLayerEl = floatLayerEl;
      this.callbacks = callbacks || {};

      this.width = 340;
      this.height = 320;
      this._setupHiDPI();

      // State
      this.skin = 0;
      this.stressLabel = "烦人上级 & 画的大饼";
      this.crackProgress = 0; // 0..100
      this.isBurst = false;
      this.redipAnim = 0; // 0..1 pouring animation

      // Spring physics
      this.scaleX = 1;
      this.scaleY = 1;
      this.velX = 0;
      this.velY = 0;
      this.tilt = 0;
      this.velTilt = 0;
      this.isDown = false;
      this.holdTimer = null;
      this.faceSquint = 0; // >0 shows > < face

      // Visual elements
      this.cracks = [];
      this.shards = [];
      this.ripples = [];
      this.time = 0;

      this._bindEvents();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
    }

    _setupHiDPI() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = this.width * dpr;
      this.canvas.height = this.height * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    setSquishy(skin, label) {
      this.skin = skin;
      this.stressLabel = label || "烦心事退退退";
      this.crackProgress = 0;
      this.isBurst = false;
      this.cracks = [];
      this.shards = [];
      this.ripples = [];
      this.redipAnim = 1;
      this.scaleX = 0.85;
      this.scaleY = 1.15;
      this.velX = 0;
      this.velY = 0;
      this._notifyProgress();
    }

    setLabel(label) {
      this.stressLabel = label || "烦心事退退退";
    }

    redip() {
      this.crackProgress = 0;
      this.isBurst = false;
      this.cracks = [];
      this.redipAnim = 1;
      this.scaleX = 0.84;
      this.scaleY = 1.18;
      this.velX = 0;
      this.velY = 0;
      if (global.SoundEngine) global.SoundEngine.playUnlockSuccess();
      this._notifyProgress();
    }

    _notifyProgress() {
      if (typeof this.callbacks.onProgress === "function") {
        this.callbacks.onProgress(Math.min(100, Math.round(this.crackProgress)), this.isBurst);
      }
    }

    _getLocalPoint(e) {
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * this.width,
        y: ((e.clientY - rect.top) / rect.height) * this.height
      };
    }

    _bindEvents() {
      const onDown = (e) => {
        e.preventDefault();
        if (global.SoundEngine) global.SoundEngine.unlock();
        const pt = this._getLocalPoint(e);
        this.isDown = true;
        this._applySquish(pt.x, pt.y, true);

        // Allow continuous kneading while pressing and holding
        clearInterval(this.holdTimer);
        this.holdTimer = setInterval(() => {
          if (!this.isDown) return;
          const jitterX = this.width / 2 + (Math.random() - 0.5) * 90;
          const jitterY = this.height / 2 + (Math.random() - 0.5) * 70;
          this._applySquish(jitterX, jitterY, false);
        }, 260);
      };

      const onUp = () => {
        if (!this.isDown) return;
        this.isDown = false;
        clearInterval(this.holdTimer);
        // Elastic pop rebound
        this.velX -= 0.08;
        this.velY += 0.1;
      };

      this.canvas.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    }

    _applySquish(x, y, isFreshTap) {
      const cx = this.width / 2;
      const cy = this.height / 2 + 8;

      // Squish physics impulse
      this.scaleX = 1.24;
      this.scaleY = 0.75;
      this.velX = 0.05;
      this.velY = -0.06;
      const offsetNorm = Math.max(-1, Math.min(1, (x - cx) / 100));
      this.velTilt += offsetNorm * 0.08;
      this.faceSquint = 18;

      // Touch ripple
      this.ripples.push({ x, y, r: 8, maxR: 52, alpha: 0.75 });

      // Subtle micro-shake feedback (helps iOS feel the impact too)
      this.wrapEl.classList.remove("impact-shake");
      void this.wrapEl.offsetWidth;
      this.wrapEl.classList.add("impact-shake");

      // Already burst -> soft bouncy marshmallow squish!
      if (this.isBurst) {
        if (global.SoundEngine) {
          global.SoundEngine.vibrate(14);
          global.SoundEngine.playKeyClick();
        }
        this._spawnShards(x, y, 6, true);
        if (isFreshTap) this._spawnFloatingWord(x, y, "软乎乎～ 💗");
        return;
      }

      // Increment crack progress (6-7 juicy squishes to burst)
      const gain = isFreshTap ? 16 + Math.random() * 4 : 13 + Math.random() * 4;
      this.crackProgress = Math.min(100, this.crackProgress + gain);

      // Add branching glaze crack lines at touch point (clamped inside body)
      const clampedX = Math.max(cx - 72, Math.min(cx + 72, x));
      const clampedY = Math.max(cy - 68, Math.min(cy + 65, y));
      this._addCrackTree(clampedX - cx, clampedY - cy);

      if (this.crackProgress >= 100) {
        this.isBurst = true;
        this.scaleX = 1.34;
        this.scaleY = 0.68;
        this._spawnShards(cx, cy, 48, false);
        this._spawnShards(cx, cy, 18, true);
        if (global.SoundEngine) global.SoundEngine.playBurst();
        const burstText = this.skin === 3
          ? "🍗 降维打击（酱味大鸡）！！"
          : "💥 脆皮彻底捏爆啦！！";
        this._spawnFloatingWord(cx, cy - 35, burstText);
        if (typeof this.callbacks.onBurst === "function") {
          this.callbacks.onBurst(this.skin, this.stressLabel);
        }
      } else {
        this._spawnShards(clampedX, clampedY, 15, false);
        if (global.SoundEngine) global.SoundEngine.playCrunch(this.crackProgress / 100);
        const pool = this.skin === 3 ? ZMJJKK_HIT_WORDS : HIT_WORDS;
        const word = pool[Math.floor(Math.random() * pool.length)];
        this._spawnFloatingWord(clampedX, clampedY - 24, word);
      }

      this._notifyProgress();
    }

    _addCrackTree(ox, oy) {
      const branches = 3 + Math.floor(Math.random() * 2);
      for (let b = 0; b < branches; b++) {
        const pts = [{ x: ox, y: oy }];
        let angle = (Math.PI * 2 * b) / branches + (Math.random() - 0.5) * 0.9;
        let curX = ox;
        let curY = oy;
        const segs = 3 + Math.floor(Math.random() * 3);
        for (let s = 0; s < segs; s++) {
          const len = 12 + Math.random() * 16;
          angle += (Math.random() - 0.5) * 0.75;
          curX += Math.cos(angle) * len;
          curY += Math.sin(angle) * len;
          pts.push({ x: curX, y: curY });
        }
        this.cracks.push(pts);
      }
    }

    _spawnShards(x, y, count, isSparkle) {
      const palettes = {
        0: ["#FF7BB3", "#FF4D8D", "#5B3228", "#FFD1E3", "#FFF0F6"],
        1: ["#FF8DBB", "#5B3228", "#FFF7FA", "#FF4F79", "#FFD966"],
        2: ["#2358FF", "#FFFFFF", "#FF9EC5", "#D6E4FF", "#C49A6C"],
        3: ["#FF4D8D", "#00E5FF", "#5B3228", "#FFB5D4", "#FFD166"]
      };
      const colors = isSparkle ? ["#FF4D8D", "#FF9BC4", "#FFD166", "#FFFFFF"] : (palettes[this.skin] || palettes[0]);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (isSparkle ? 2.2 : 3.2) + Math.random() * 5.8;
        this.shards.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (2.4 + Math.random() * 3.2),
          size: isSparkle ? 4 + Math.random() * 4 : 5 + Math.random() * 7,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.28,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          isSparkle
        });
      }
    }

    _spawnFloatingWord(x, y, text) {
      if (!this.floatLayerEl) return;
      const el = document.createElement("div");
      el.className = "float-hit-text";
      el.textContent = text;
      el.style.left = `${(x / this.width) * 100}%`;
      el.style.top = `${(y / this.height) * 100}%`;
      this.floatLayerEl.appendChild(el);
      setTimeout(() => el.remove(), 860);
    }

    _loop() {
      this.time += 0.04;
      this._updatePhysics();
      this._render();
      requestAnimationFrame(this._loop);
    }

    _updatePhysics() {
      const targetX = this.isDown ? 1.18 : 1 + Math.sin(this.time * 1.4) * 0.012;
      const targetY = this.isDown ? 0.82 : 1 - Math.sin(this.time * 1.4) * 0.012;

      const k = 0.16;
      const damp = 0.72;

      this.velX = (this.velX + (targetX - this.scaleX) * k) * damp;
      this.velY = (this.velY + (targetY - this.scaleY) * k) * damp;
      this.scaleX += this.velX;
      this.scaleY += this.velY;

      this.velTilt = (this.velTilt + (0 - this.tilt) * 0.14) * 0.76;
      this.tilt += this.velTilt;

      if (this.faceSquint > 0) this.faceSquint--;
      if (this.redipAnim > 0) this.redipAnim = Math.max(0, this.redipAnim - 0.05);

      // Update shards
      for (let i = this.shards.length - 1; i >= 0; i--) {
        const s = this.shards[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.24;
        s.rot += s.vrot;
        s.alpha -= 0.022;
        if (s.alpha <= 0 || s.y > this.height + 30) {
          this.shards.splice(i, 1);
        }
      }

      // Update ripples
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const rp = this.ripples[i];
        rp.r += 2.8;
        rp.alpha -= 0.05;
        if (rp.alpha <= 0) this.ripples.splice(i, 1);
      }
    }

    _render() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      const cx = this.width / 2;
      const cy = this.height / 2 + 12;

      // Soft pink ground shadow
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy + 94, 92 * this.scaleX, 17, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 77, 141, 0.16)";
      ctx.fill();
      ctx.restore();

      // Aura glow when burst
      if (this.isBurst) {
        ctx.save();
        const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, 130);
        grad.addColorStop(0, "rgba(255, 133, 179, 0.42)");
        grad.addColorStop(1, "rgba(255, 133, 179, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 130, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Transform for squishy body
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(this.tilt);
      ctx.scale(this.scaleX, this.scaleY);

      if (this.skin === 0) {
        this._drawPiggySquishy(ctx);
      } else if (this.skin === 1) {
        this._drawCakeSquishy(ctx);
      } else if (this.skin === 2) {
        this._drawLuckinSquishy(ctx);
      } else {
        this._drawSpikeSquishy(ctx);
      }

      // Draw progressive crispy cracks (before full burst)
      if (!this.isBurst && this.cracks.length > 0) {
        this._drawCracks(ctx);
      }

      // Draw stress-seal sticker (before full burst)
      if (!this.isBurst) {
        this._drawStressSticker(ctx);
      }

      // Re-dip glaze pouring effect
      if (this.redipAnim > 0) {
        ctx.save();
        ctx.globalAlpha = this.redipAnim * 0.65;
        ctx.fillStyle = "#FF85B3";
        ctx.beginPath();
        ctx.ellipse(0, -100 + (1 - this.redipAnim) * 140, 95, 40, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();

      // Touch ripples
      this.ripples.forEach((rp) => {
        ctx.save();
        ctx.strokeStyle = `rgba(255, 77, 141, ${rp.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Flying glaze shards & sparkles
      this.shards.forEach((s) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.color;
        if (s.isSparkle) {
          ctx.beginPath();
          ctx.arc(0, 0, s.size * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(-s.size * 0.6, -s.size * 0.35);
          ctx.lineTo(s.size * 0.5, -s.size * 0.5);
          ctx.lineTo(s.size * 0.65, s.size * 0.35);
          ctx.lineTo(-s.size * 0.35, s.size * 0.55);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      });
    }

    /** Skin 0: 粉色巧克力脆皮小猪猪 */
    _drawPiggySquishy(ctx) {
      const burst = this.isBurst;
      // Cute Pig Ears
      [[-58, -68, -0.45], [58, -68, 0.45]].forEach(([ex, ey, rot]) => {
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(rot);
        ctx.fillStyle = burst ? "#FFB7D5" : "#FF70A8";
        ctx.beginPath();
        ctx.ellipse(0, 0, 26, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFD8E8";
        ctx.beginPath();
        ctx.ellipse(0, 3, 14, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Main chubby body (soft marshmallow vs crispy pink shell)
      const bodyGrad = ctx.createRadialGradient(-28, -32, 14, 0, 0, 108);
      if (burst) {
        bodyGrad.addColorStop(0, "#FFF0F6");
        bodyGrad.addColorStop(1, "#FFB5D4");
      } else {
        bodyGrad.addColorStop(0, "#FFA3C7");
        bodyGrad.addColorStop(0.65, "#FF70A8");
        bodyGrad.addColorStop(1, "#E84B8A");
      }
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(0, 4, 96, 84, 0, 0, Math.PI * 2);
      ctx.fill();

      // Thick Chocolate Crispy Glaze Drizzle on top (only when shell intact)
      if (!burst) {
        ctx.fillStyle = "#5B3228";
        ctx.beginPath();
        ctx.moveTo(-84, -26);
        ctx.bezierCurveTo(-84, -82, 84, -82, 84, -26);
        ctx.bezierCurveTo(72, -6, 54, -12, 46, -24);
        ctx.bezierCurveTo(36, 4, 16, 4, 8, -22);
        ctx.bezierCurveTo(-4, 10, -28, 8, -34, -20);
        ctx.bezierCurveTo(-48, -2, -70, -4, -84, -26);
        ctx.closePath();
        ctx.fill();

        // Colorful sugar sprinkles on chocolate glaze
        const sprinkles = [
          [-45, -52, 0.4, "#FFD166"], [-12, -62, -0.3, "#FFF"], [22, -55, 0.8, "#FF85B3"],
          [48, -42, -0.5, "#FFF"], [-25, -36, 0.2, "#FF9EC5"], [15, -32, -0.6, "#FFD166"]
        ];
        sprinkles.forEach(([sx, sy, sr, sc]) => {
          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(sr);
          ctx.fillStyle = sc;
          ctx.beginPath();
          ctx.roundRect(-6, -2.2, 12, 4.4, 2.2);
          ctx.fill();
          ctx.restore();
        });

        // Glossy specular shine (makes it look crispy/hard!)
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.ellipse(-42, -54, 22, 8, -0.35, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rosy cheeks
      ctx.fillStyle = "rgba(255, 62, 127, 0.28)";
      ctx.beginPath();
      ctx.ellipse(-54, 20, 15, 9, 0, 0, Math.PI * 2);
      ctx.ellipse(54, 20, 15, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cute Eyes
      this._drawKawaiiEyes(ctx, 4);

      // Cute Pig Snout
      ctx.fillStyle = "#FFB5D1";
      ctx.strokeStyle = "#E84B8A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 22, 24, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#5B3228";
      ctx.beginPath();
      ctx.ellipse(-7, 22, 3.6, 5.5, 0, 0, Math.PI * 2);
      ctx.ellipse(7, 22, 3.6, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    /** Skin 1: 草莓脆皮生日小蛋糕 */
    _drawCakeSquishy(ctx) {
      const burst = this.isBurst;

      // Cake base sponge/frosting cylinder
      const grad = ctx.createLinearGradient(-86, -40, 86, 80);
      if (burst) {
        grad.addColorStop(0, "#FFF5F9");
        grad.addColorStop(1, "#FFC4DC");
      } else {
        grad.addColorStop(0, "#FF99C2");
        grad.addColorStop(1, "#FF5E9C");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(-88, -36, 176, 120, [26, 26, 36, 36]);
      ctx.fill();

      // Crispy white-pink icing & chocolate drip
      if (!burst) {
        ctx.fillStyle = "#5B3228";
        ctx.beginPath();
        ctx.roundRect(-92, -46, 184, 48, [28, 28, 16, 16]);
        ctx.fill();

        // Drips
        [-68, -28, 16, 56].forEach((dx, idx) => {
          const h = idx % 2 === 0 ? 34 : 24;
          ctx.beginPath();
          ctx.roundRect(dx, -12, 20, h, 10);
          ctx.fill();
        });

        // Glossy sugar shell highlight
        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.beginPath();
        ctx.roundRect(-70, -38, 52, 10, 5);
        ctx.fill();
      } else {
        // Soft creamy top wave
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.roundRect(-84, -44, 168, 30, 16);
        ctx.fill();
      }

      // Whipped cream puffs
      [-48, 0, 48].forEach((px) => {
        ctx.fillStyle = "#FFF8FB";
        ctx.beginPath();
        ctx.arc(px, -48, 18, 0, Math.PI * 2);
        ctx.fill();
      });

      // Strawberry on left
      ctx.fillStyle = "#FF3B6B";
      ctx.beginPath();
      ctx.ellipse(-46, -64, 14, 16, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#34D399";
      ctx.beginPath();
      ctx.ellipse(-48, -78, 9, 4, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Birthday Candle in center
      ctx.fillStyle = "#FFF";
      ctx.strokeStyle = "#FF6BA6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-6, -92, 12, 38, 4);
      ctx.fill();
      ctx.stroke();

      // Flickering flame
      const flick = Math.sin(this.time * 6) * 2;
      ctx.fillStyle = "#FFB703";
      ctx.beginPath();
      ctx.ellipse(flick * 0.5, -104, 7, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFF3B0";
      ctx.beginPath();
      ctx.ellipse(flick * 0.3, -102, 3.5, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Face
      this._drawKawaiiEyes(ctx, 22);
      ctx.strokeStyle = "#5B3228";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 34, 8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    /** Skin 2: 蓝白脆皮瑞幸冰杯 */
    _drawLuckinSquishy(ctx) {
      const burst = this.isBurst;

      // Straw
      ctx.save();
      ctx.rotate(0.14);
      ctx.fillStyle = "#2358FF";
      ctx.beginPath();
      ctx.roundRect(-6, -118, 12, 60, 5);
      ctx.fill();
      ctx.restore();

      // Dome lid (crispy pink-vanilla glaze)
      ctx.fillStyle = burst ? "rgba(255, 240, 246, 0.92)" : "#FFB5D4";
      ctx.strokeStyle = "#FF6BA6";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -40, 68, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cup body (trapezoid with soft rounded corners)
      ctx.beginPath();
      ctx.moveTo(-72, -40);
      ctx.lineTo(72, -40);
      ctx.lineTo(56, 84);
      ctx.quadraticCurveTo(0, 96, -56, 84);
      ctx.closePath();
      const cupGrad = ctx.createLinearGradient(-60, -40, 60, 84);
      if (burst) {
        cupGrad.addColorStop(0, "#FFFFFF");
        cupGrad.addColorStop(1, "#DCE7FF");
      } else {
        cupGrad.addColorStop(0, "#2962FF");
        cupGrad.addColorStop(0.58, "#1E4AE9");
        cupGrad.addColorStop(0.58, "#FFFFFF");
        cupGrad.addColorStop(1, "#F4F7FF");
      }
      ctx.fillStyle = cupGrad;
      ctx.fill();
      ctx.strokeStyle = "#2358FF";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Cup rim
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(-78, -46, 156, 14, 7);
      ctx.fill();
      ctx.strokeStyle = "#2358FF";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Crispy glossy highlight on cup
      if (!burst) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
        ctx.beginPath();
        ctx.roundRect(-58, -22, 16, 76, 8);
        ctx.fill();
      }

      // Cute Luckin-style badge emblem
      ctx.fillStyle = burst ? "#2358FF" : "#FFFFFF";
      ctx.font = "bold 11px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("LUCKIN × 🐖瑞", 0, -14);

      // Cute face
      this._drawKawaiiEyes(ctx, 20);
      ctx.strokeStyle = "#3D212B";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 32, 8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    /** Skin 3: 隐藏款 · 粉色爆能器脆皮 (Valorant Spike × 巧克力脆皮) */
    _drawSpikeSquishy(ctx) {
      const burst = this.isBurst;
      const pulse = 0.65 + Math.sin(this.time * 4.5) * 0.35;

      // Top cyber antenna prongs
      ctx.strokeStyle = "#FF4D8D";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-26, -78);
      ctx.lineTo(-42, -104);
      ctx.moveTo(26, -78);
      ctx.lineTo(42, -104);
      ctx.stroke();

      // Top glowing crystal tip
      ctx.fillStyle = `rgba(0, 229, 255, ${0.7 + pulse * 0.3})`;
      ctx.beginPath();
      ctx.moveTo(0, -114);
      ctx.lineTo(13, -88);
      ctx.lineTo(0, -74);
      ctx.lineTo(-13, -88);
      ctx.closePath();
      ctx.fill();

      // Outer tactical side fins
      [[-76, -6, -1], [76, -6, 1]].forEach(([fx, fy, dir]) => {
        ctx.fillStyle = burst ? "#FFD1E3" : "#FF5E9C";
        ctx.strokeStyle = "#5B3228";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 38);
        ctx.lineTo(fx + dir * 22, fy - 14);
        ctx.lineTo(fx + dir * 18, fy + 44);
        ctx.lineTo(fx, fy + 58);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Main chubby hexagonal Spike body
      const bodyGrad = ctx.createLinearGradient(-72, -74, 72, 84);
      if (burst) {
        bodyGrad.addColorStop(0, "#FFF5F9");
        bodyGrad.addColorStop(1, "#FFB5D4");
      } else {
        bodyGrad.addColorStop(0, "#FF85B3");
        bodyGrad.addColorStop(0.55, "#FF4D8D");
        bodyGrad.addColorStop(1, "#D81B60");
      }
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = "#5B3228";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-48, -76);
      ctx.lineTo(48, -76);
      ctx.lineTo(74, -22);
      ctx.lineTo(62, 74);
      ctx.lineTo(0, 92);
      ctx.lineTo(-62, 74);
      ctx.lineTo(-74, -22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crispy dark chocolate glaze crown (when intact)
      if (!burst) {
        ctx.fillStyle = "#5B3228";
        ctx.beginPath();
        ctx.moveTo(-52, -76);
        ctx.lineTo(52, -76);
        ctx.lineTo(68, -36);
        ctx.bezierCurveTo(48, -14, 30, -28, 18, -38);
        ctx.bezierCurveTo(6, -12, -14, -14, -22, -38);
        ctx.bezierCurveTo(-36, -18, -54, -20, -68, -36);
        ctx.closePath();
        ctx.fill();

        // Glossy specular shine
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.beginPath();
        ctx.roundRect(-42, -66, 38, 9, 4.5);
        ctx.fill();
      }

      // Pulsing Valorant Radianite Core
      ctx.save();
      ctx.shadowColor = "#00E5FF";
      ctx.shadowBlur = 14 * pulse;
      ctx.fillStyle = burst ? "#FFF" : "#E0FBFF";
      ctx.strokeStyle = "#00B8D4";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, -14, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#FF4D8D";
      ctx.font = "900 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("SPIKE", 0, -10);

      // Cute kawaii eyes + mouth
      this._drawKawaiiEyes(ctx, 22);
      ctx.strokeStyle = "#3D212B";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 34, 8, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    _drawKawaiiEyes(ctx, y) {
      ctx.strokeStyle = "#3D212B";
      ctx.fillStyle = "#3D212B";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";

      if (this.faceSquint > 0 || this.isDown) {
        // Adorable > < squeezed eyes
        ctx.beginPath();
        ctx.moveTo(-36, y - 6);
        ctx.lineTo(-24, y);
        ctx.lineTo(-36, y + 6);
        ctx.moveTo(36, y - 6);
        ctx.lineTo(24, y);
        ctx.lineTo(36, y + 6);
        ctx.stroke();
      } else if (this.isBurst) {
        // Super happy ^ ^ eyes
        ctx.beginPath();
        ctx.arc(-30, y + 2, 8, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(30, y + 2, 8, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      } else {
        // Big glossy eyes
        [-30, 30].forEach((ex) => {
          ctx.beginPath();
          ctx.arc(ex, y, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath();
          ctx.arc(ex - 2.2, y - 2.5, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#3D212B";
        });
      }
    }

    _drawCracks(ctx) {
      ctx.save();
      this.cracks.forEach((pts) => {
        if (pts.length < 2) return;
        // White glossy edge highlight
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(pts[0].x + 1.2, pts[0].y + 1.2);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x + 1.2, pts[i].y + 1.2);
        ctx.stroke();

        // Deep crack core
        ctx.strokeStyle = "#4A1E2E";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
      });
      ctx.restore();
    }

    _drawStressSticker(ctx) {
      const tearSplit = this.crackProgress > 52 ? (this.crackProgress - 52) * 0.22 : 0;
      ctx.save();
      ctx.translate(0, 48);
      ctx.rotate(-0.07);

      // Left/Right half offset when tearing
      ctx.fillStyle = "#FFFDF2";
      ctx.strokeStyle = "#FF4D8D";
      ctx.lineWidth = 2;
      ctx.shadowColor = "rgba(91, 50, 40, 0.16)";
      ctx.shadowBlur = 8;

      ctx.beginPath();
      ctx.roundRect(-84 - tearSplit, -17, 168 + tearSplit * 2, 34, 6);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#D81B60";
      ctx.font = '800 13px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const displayLabel = this.stressLabel.length > 13
        ? this.stressLabel.slice(0, 13) + "…"
        : this.stressLabel;
      ctx.fillText(`🏷️ ${displayLabel}`, 0, 1);

      // Jagged tear line across sticker when cracked > 40%
      if (this.crackProgress > 40) {
        ctx.strokeStyle = "#FF4D8D";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -17);
        ctx.lineTo(-4, -5);
        ctx.lineTo(5, 4);
        ctx.lineTo(-2, 17);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  global.CrispySquishyEngine = CrispySquishyEngine;
})(window);
