/**
 * AGENT 🐖瑞 // 2027 PINK UNIVERSE - Upgraded 6-Gate Controller
 * Features:
 * - Anti-Spoiler Countdown Lock (until 2027-01-12 00:00:00+08:00) + 5-tap HUD backdoor
 * - Gate 1: PIN Lock (0112)
 * - Gate 2: 3-stage Crispy Squishy + Infinite Mode (7 Valorant Ranks + Hidden Spike + ZmjjKK memes)
 * - Gate 3: Birthday Movie Cinema (birthday-video.mp4)
 * - Gate 4: Valorant Dual-Queue Annual MVP (since 2026-05-03) + 5 Polaroids + Vinyl (for yr.mp3) + Voice Whisper
 * - Gate 5: Mic/Tap Blow Candle + Pink Canvas Fireworks + 2027 Wish Jar + Sage Ice Wall Runaway "才不要"
 * - Gate 6: Pink Micro-Cyber Gacha Machine (replaces scratch cards) + Wish Jar Recap + Permanent Dock
 */
(function () {
  const PASSCODE = "0112";
  const STORAGE_KEY = "agent_zr_2027_state_v3";
  const BYPASS_KEY = "agent_zr_preview_bypass";
  const UNLOCK_TIME = new Date("2027-01-12T00:00:00+08:00").getTime();
  const TOGETHER_START = new Date("2026-05-03T00:00:00+08:00").getTime();

  // Story Mode 3-Stage Crispy Squishy Data
  const STORY_SQUISHIES = [
    {
      skin: 0,
      name: "粉色巧克力脆皮小猪猪",
      label: "烦人上级 & 画的大饼",
      quote: "大饼已经彻底捏碎啦！不管上级怎么画饼，🐖瑞开心才是第一位，别为不值得的人内耗～"
    },
    {
      skin: 1,
      name: "草莓脆皮生日小蛋糕",
      label: "破班 & 无效加班",
      quote: "破班已物理超度！累了就歇，不开心咱就不干，先把甜巧克力和眼前真蛋糕吃爽再说！"
    },
    {
      skin: 2,
      name: "蓝白脆皮瑞幸冰杯",
      label: "年后辞职焦虑",
      quote: "年后辞职焦虑已清零！慢慢选、别害怕，不管走哪条路，廖峰永远给你撑腰 💗"
    }
  ];

  // Valorant 7-Tier Stress-Crushing Ranks (Infinite Squishy Mode)
  const VALORANT_RANKS = [
    { min: 0, icon: "🔩", name: "黑铁 · 初级碎饼手" },
    { min: 3, icon: "🥉", name: "青铜 · 破班小克星" },
    { min: 6, icon: "🥈", name: "白银 · 脆皮咔嚓专家" },
    { min: 10, icon: "🥇", name: "黄金 · 酱味大鸡学徒" },
    { min: 15, icon: "💎", name: "钻石 · 大狙瞬狙烦心事" },
    { min: 25, icon: "⚡", name: "神话 · 贤者捷风双排王" },
    { min: 40, icon: "👑", name: "赋能战神 · 降维打击终结者" }
  ];

  // 5 Curated Faceless Memories (extracted cleanly from the birthday movie!)
  const MEMORIES = [
    {
      code: "FILE #01 // VALORANT",
      title: "贤者 × 捷风拼豆",
      img: "./assets/memories/01.jpg",
      emoji: "🧩",
      hint: "01.jpg",
      note: "从无畏契约相识、贤者配捷风零伤四杀开始，你就成了我最想守护的队友。游戏里给你架枪加血，现实里也永远站你身旁。"
    },
    {
      code: "FILE #02 // HOTPOT",
      title: "粉色平板配火锅",
      img: "./assets/memories/02.jpg",
      emoji: "🍲",
      hint: "02.jpg",
      note: "热气腾腾的鸳鸯锅气、你最爱的粉色平板下饭剧，还有坐在对面的你——这就是我最喜欢的烟火气日常。"
    },
    {
      code: "FILE #03 // SECRET CODE",
      title: "多香菜 × 多葱花默契",
      img: "./assets/memories/03.jpg",
      emoji: "🍜",
      hint: "03.jpg",
      note: "螺蛳粉一碗多香菜、一碗多葱花的默契。被认真记住每一口偏爱的感觉，往后的每一顿饭都算数。"
    },
    {
      code: "FILE #04 // SHADOWS",
      title: "地铁站台玻璃倒影",
      img: "./assets/memories/04.jpg",
      emoji: "🚇",
      hint: "04.jpg",
      note: "不用刻意拍正脸，连地铁站台玻璃里紧紧依偎的倒影，都是我最想悄悄珍藏的温柔瞬间。"
    },
    {
      code: "FILE #05 // 2027.01.12",
      title: "粉色蛋糕与黑板告白",
      img: "./assets/memories/05.jpg",
      emoji: "🎂",
      hint: "05.jpg",
      note: "粉色气球、巧克力蛋糕、瑞幸咖啡全都安排上！祝 🐖瑞 2027 生日快乐，不要生病，不要受伤，永远开心幸福。"
    }
  ];

  // Runaway "才不要" Valorant/Couple Quips after Ice Wall breaks
  const RUNAWAY_QUIPS = [
    "🏃 点不到略略略！谁让你把贤者冰墙砸碎的～",
    "🎯 空枪了空枪了！特工 🐖瑞 再瞄准一点！",
    "🍫 再追就要没收今晚的甜巧克力了哦！",
    "🍗 康康大狙都打不中我，乖乖点【必须的】吧～",
    "💗 别挣扎啦 🐖瑞，左边那个粉色大按钮更好点！"
  ];

  // App persistent state
  let state = loadState();
  let currentStage = 1;
  let pinBuffer = "";
  let storyIdx = 0;
  let infiniteMode = false;
  let squishyEngine = null;
  let gachaMachine = null;
  let customAudioFailed = false;
  let audioPlaying = false;
  let pausedForVideo = false;
  let preloadStarted = false;
  let videoPreloadState = "idle"; // idle | loading | ready | fallback
  let audioPreloadDone = false;

  // FX Particles (Confetti + Pink Fireworks)
  let confettiParticles = [];
  let fireworkRockets = [];
  let fireworkSparks = [];
  let fxRunning = false;

  // Gate 5 state
  let candleBlown = false;
  let micStream = null;
  let micAnimId = null;
  let iceHp = 3;
  let runawayDodges = 0;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlocked: !!parsed.unlocked,
          completedStory: !!parsed.completedStory,
          totalCrushed: Number(parsed.totalCrushed) || 0,
          collectedCoupons: Array.isArray(parsed.collectedCoupons) ? parsed.collectedCoupons : [],
          wishes: Array.isArray(parsed.wishes) ? parsed.wishes : []
        };
      }
    } catch (_) {}
    return {
      unlocked: false,
      completedStory: false,
      totalCrushed: 0,
      collectedCoupons: [],
      wishes: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // Toast helper
  let toastTimer = null;
  const toastEl = document.getElementById("app-toast");
  function showToast(msg, duration = 2600) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, duration);
  }

  // =========================================================
  // Confetti + Pink Dynamic Fireworks Canvas (#fx-canvas)
  // =========================================================
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resizeFx();
  window.addEventListener("resize", resizeFx);

  function ensureFxLoop() {
    if (!fxRunning) {
      fxRunning = true;
      requestAnimationFrame(tickFx);
    }
  }

  function launchConfetti(count = 75, customColors) {
    const colors = customColors || ["#FF4D8D", "#FF85B3", "#FFD166", "#FFFFFF", "#FF6B9D", "#C77DFF"];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: window.innerWidth * (0.2 + Math.random() * 0.6),
        y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 11,
        vy: -5 - Math.random() * 9,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1
      });
    }
    ensureFxLoop();
  }

  function spawnFireworkBurst(bx, by, isHeart) {
    const colors = ["#FF4D8D", "#FF85B3", "#FFD166", "#FFE0F0", "#E0AAFF", "#FFFFFF"];
    const mainColor = colors[Math.floor(Math.random() * colors.length)];
    if (window.SoundEngine) window.SoundEngine.playFireworkPop();

    if (isHeart) {
      // Heart-shaped pink firework!
      const pts = 38;
      for (let i = 0; i < pts; i++) {
        const t = (Math.PI * 2 * i) / pts;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        fireworkSparks.push({
          x: bx,
          y: by,
          vx: hx * 0.24,
          vy: hy * 0.24,
          r: 2.6 + Math.random() * 1.4,
          color: i % 3 === 0 ? "#FFFFFF" : "#FF4D8D",
          alpha: 1,
          decay: 0.013 + Math.random() * 0.006
        });
      }
    } else {
      const pts = 44;
      for (let i = 0; i < pts; i++) {
        const angle = (Math.PI * 2 * i) / pts + (Math.random() - 0.5) * 0.14;
        const speed = 2.2 + Math.random() * 4.8;
        fireworkSparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 2 + Math.random() * 2,
          color: Math.random() > 0.35 ? mainColor : "#FFFFFF",
          alpha: 1,
          decay: 0.015 + Math.random() * 0.009
        });
      }
    }
  }

  function launchFireworks(burstCount = 6) {
    for (let i = 0; i < burstCount; i++) {
      setTimeout(() => {
        const tx = window.innerWidth * (0.16 + Math.random() * 0.68);
        const ty = window.innerHeight * (0.16 + Math.random() * 0.34);
        fireworkRockets.push({
          x: tx + (Math.random() - 0.5) * 60,
          y: window.innerHeight + 10,
          tx,
          ty,
          isHeart: i % 2 === 1,
          color: "#FF85B3"
        });
        ensureFxLoop();
      }, i * 260);
    }
  }

  function tickFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);

    // Update & render rising firework rockets
    for (let i = fireworkRockets.length - 1; i >= 0; i--) {
      const r = fireworkRockets[i];
      r.x += (r.tx - r.x) * 0.14;
      r.y += (r.ty - r.y) * 0.14 - 4.5;
      fxCtx.save();
      fxCtx.fillStyle = "#FFE5F0";
      fxCtx.shadowColor = "#FF4D8D";
      fxCtx.shadowBlur = 10;
      fxCtx.beginPath();
      fxCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();

      if (r.y <= r.ty + 14) {
        spawnFireworkBurst(r.x, r.y, r.isHeart);
        fireworkRockets.splice(i, 1);
      }
    }

    // Update & render firework sparks
    for (let i = fireworkSparks.length - 1; i >= 0; i--) {
      const s = fireworkSparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.06;
      s.vx *= 0.975;
      s.vy *= 0.975;
      s.alpha -= s.decay;
      if (s.alpha <= 0) {
        fireworkSparks.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, s.alpha);
      fxCtx.fillStyle = s.color;
      fxCtx.shadowColor = s.color;
      fxCtx.shadowBlur = 8;
      fxCtx.beginPath();
      fxCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      fxCtx.fill();
      fxCtx.restore();
    }

    // Update & render confetti
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.alpha -= 0.011;
      if (p.alpha <= 0 || p.y > fxCanvas.height + 30) {
        confettiParticles.splice(i, 1);
        continue;
      }
      fxCtx.save();
      fxCtx.globalAlpha = p.alpha;
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      fxCtx.restore();
    }

    if (confettiParticles.length > 0 || fireworkRockets.length > 0 || fireworkSparks.length > 0) {
      requestAnimationFrame(tickFx);
    } else {
      fxRunning = false;
    }
  }

  // =========================================================
  // Anti-Spoiler Countdown Lock (before 2027-01-12 00:00) + 5-Tap Backdoor
  // =========================================================
  const countdownVault = document.getElementById("countdown-vault");
  const stageContainer = document.getElementById("stage-container");
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");
  const hudBackdoor = document.getElementById("hud-backdoor");

  let countdownTimer = null;
  let backdoorClicks = [];

  function isCountdownBypassed() {
    try {
      return sessionStorage.getItem(BYPASS_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function unlockCountdownVault(isManualBackdoor) {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
    countdownVault.classList.add("hidden");
    stageContainer.classList.remove("hidden");
    if (isManualBackdoor) {
      try { sessionStorage.setItem(BYPASS_KEY, "1"); } catch (_) {}
      window.SoundEngine.unlock();
      window.SoundEngine.playUnlockSuccess();
      showToast("🔓 导演测试后门已开启（仅本次浏览生效）", 2600);
    }
    setTimeout(startStagedPreload, 600);
  }

  function updateCountdownDisplay() {
    const diff = UNLOCK_TIME - Date.now();
    if (diff <= 0) {
      unlockCountdownVault(false);
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    cdDays.textContent = String(d).padStart(2, "0");
    cdHours.textContent = String(h).padStart(2, "0");
    cdMins.textContent = String(m).padStart(2, "0");
    cdSecs.textContent = String(s).padStart(2, "0");
  }

  function initCountdownLock() {
    if (Date.now() < UNLOCK_TIME && !isCountdownBypassed()) {
      countdownVault.classList.remove("hidden");
      stageContainer.classList.add("hidden");
      updateCountdownDisplay();
      countdownTimer = setInterval(updateCountdownDisplay, 1000);
    } else {
      countdownVault.classList.add("hidden");
      stageContainer.classList.remove("hidden");
      // Start silent background preloading early while user is on Gate 1 (~40s total buffer window!)
      setTimeout(startStagedPreload, 600);
    }
  }

  // Secret 5-tap backdoor on top-left HUD badge
  hudBackdoor.addEventListener("click", () => {
    const now = Date.now();
    backdoorClicks = backdoorClicks.filter((t) => now - t < 3000);
    backdoorClicks.push(now);
    if (backdoorClicks.length >= 5) {
      backdoorClicks = [];
      if (!countdownVault.classList.contains("hidden")) {
        unlockCountdownVault(true);
      } else {
        showToast("✨ 当前已处于解锁预览状态", 1800);
      }
    }
  });

  // =========================================================
  // Navigation & HUD (Strict 6-Gate One-Way until Gate 6)
  // =========================================================
  const hudStage = document.getElementById("hud-stage");
  const bottomDock = document.getElementById("bottom-dock");
  const btnSound = document.getElementById("btn-sound");

  btnSound.addEventListener("click", () => {
    window.SoundEngine.unlock();
    const nextMuted = !window.SoundEngine.muted;
    window.SoundEngine.setMuted(nextMuted);
    btnSound.textContent = nextMuted ? "🔇" : "🔊";
    if (nextMuted) {
      pauseVinyl();
    }
  });

  function goToGate(num, opts = {}) {
    // Stop mic if leaving Gate 5
    if (currentStage === 5 && num !== 5) stopMicListening();

    currentStage = num;
    document.querySelectorAll(".gate").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.stage) === num);
    });
    hudStage.textContent = `0${num} / 06`;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Strictly one-way until Gate 6 is reached (never show dock on Gate 1)
    if (num === 1) {
      bottomDock.classList.add("hidden");
    } else if (state.completedStory || num >= 6) {
      bottomDock.classList.remove("hidden");
    } else {
      bottomDock.classList.add("hidden");
    }

    document.querySelectorAll(".dock-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.target) === num);
    });

    if (num === 2) {
      startStagedPreload();
      if (opts.infinite) {
        enterInfiniteSquishyMode();
      } else {
        enterStorySquishyMode();
      }
      if (audioPlaying && !customAudioFailed) {
        audioEl.volume = 0.35;
      }
    } else if (num === 3) {
      startStagedPreload();
      updateVideoLoadingOverlay();
      if (audioPlaying) {
        pausedForVideo = true;
        pauseVinyl();
      }
    } else if (num === 4 || num === 5 || num === 6) {
      preloadAudioNow();
      if (!customAudioFailed) {
        audioEl.volume = 0.85;
      }
      if (pausedForVideo && !window.SoundEngine.muted) {
        pausedForVideo = false;
        playVinyl();
      }
    }

    if (num === 6) {
      state.completedStory = true;
      saveState();
      bottomDock.classList.remove("hidden");
      renderWishRecap();
      if (gachaMachine) gachaMachine.renderGallery();
    }
  }

  document.querySelectorAll(".dock-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.SoundEngine.playKeyClick();
      const target = Number(btn.dataset.target);
      const wantInf = btn.dataset.infinite === "true";
      goToGate(target, { infinite: wantInf });
    });
  });

  // =========================================================
  // GATE 1: PIN PAD (0112)
  // =========================================================
  const pinSlotsEl = document.getElementById("pin-slots");
  const pinFeedback = document.getElementById("pin-feedback");
  const slotEls = Array.from(pinSlotsEl.querySelectorAll(".pin-slot"));

  function renderPin() {
    slotEls.forEach((slot, i) => {
      const char = pinBuffer[i] || "";
      slot.querySelector("span").textContent = char;
      slot.classList.toggle("filled", !!char);
      slot.classList.remove("success");
    });
  }

  document.getElementById("keypad").addEventListener("click", (e) => {
    const btn = e.target.closest(".key-btn");
    if (!btn) return;
    window.SoundEngine.unlock();

    const key = btn.dataset.key;
    if (key === "clear") {
      pinBuffer = "";
      window.SoundEngine.playKeyClick();
      pinFeedback.className = "pin-feedback";
      pinFeedback.textContent = "HINT // 今天是个超级重要的 4 位数字（月日）🎂";
      renderPin();
      return;
    }
    if (key === "back") {
      pinBuffer = pinBuffer.slice(0, -1);
      window.SoundEngine.playKeyClick();
      renderPin();
      return;
    }
    if (pinBuffer.length >= 4) return;

    pinBuffer += key;
    window.SoundEngine.playKeyClick();
    renderPin();

    if (pinBuffer.length === 4) {
      if (pinBuffer === PASSCODE) {
        slotEls.forEach((s) => s.classList.add("success"));
        pinFeedback.className = "pin-feedback success";
        pinFeedback.textContent = "ACCESS GRANTED // 欢迎归队，特工 🐖瑞！🎉";
        window.SoundEngine.playUnlockSuccess();
        launchConfetti(55);
        state.unlocked = true;
        saveState();
        setTimeout(() => {
          if (state.completedStory) {
            goToGate(6);
          } else {
            goToGate(2, { infinite: false });
          }
        }, 780);
      } else {
        pinSlotsEl.classList.remove("shake");
        void pinSlotsEl.offsetWidth;
        pinSlotsEl.classList.add("shake");
        pinFeedback.className = "pin-feedback error";
        pinFeedback.textContent = "暗号不对哦 🐖瑞～ 提示：生日四位数（0112）🎂";
        window.SoundEngine.playError();
        setTimeout(() => {
          pinBuffer = "";
          renderPin();
        }, 420);
      }
    }
  });

  // =========================================================
  // GATE 2: CRISPY SQUISHY (Story 3-Stage + Infinite Mode w/ Valorant Rank + Spike)
  // =========================================================
  const sqModeTag = document.getElementById("squishy-mode-tag");
  const sqTitle = document.getElementById("squishy-title");
  const sqDesc = document.getElementById("squishy-desc");
  const sqStepsWrap = document.getElementById("squishy-steps");
  const infControls = document.getElementById("infinite-controls");
  const totalCrushedEl = document.getElementById("total-crushed");
  const rankIconEl = document.getElementById("rank-icon");
  const rankNameEl = document.getElementById("rank-name");
  const rankBarFill = document.getElementById("rank-bar-fill");
  const rankNextHint = document.getElementById("rank-next-hint");
  const targetLabelEl = document.getElementById("squishy-target-label");
  const crackPercentEl = document.getElementById("crack-percent");
  const crackBarFill = document.getElementById("crack-bar-fill");
  const tapHintEl = document.getElementById("squishy-tap-hint");
  const quoteBox = document.getElementById("squishy-quote-box");
  const quoteBadge = document.getElementById("squishy-quote-badge");
  const quoteText = document.getElementById("squishy-quote-text");
  const btnNextSquishy = document.getElementById("btn-next-squishy");
  const btnPinkSnap = document.getElementById("btn-pink-snap");
  const btnRedip = document.getElementById("btn-redip");

  function updateRankUI() {
    const count = state.totalCrushed;
    totalCrushedEl.textContent = count;

    let currentIdx = 0;
    for (let i = 0; i < VALORANT_RANKS.length; i++) {
      if (count >= VALORANT_RANKS[i].min) currentIdx = i;
    }
    const cur = VALORANT_RANKS[currentIdx];
    const next = VALORANT_RANKS[currentIdx + 1];
    rankIconEl.textContent = cur.icon;
    rankNameEl.textContent = cur.name;

    if (!next) {
      rankBarFill.style.width = "100%";
      rankNextHint.textContent = "👑 已达最高赋能段位 · 破班终结者！";
    } else {
      const span = next.min - cur.min;
      const pct = Math.min(100, Math.max(8, Math.round(((count - cur.min) / span) * 100)));
      rankBarFill.style.width = `${pct}%`;
      rankNextHint.textContent = `再捏碎 ${next.min - count} 颗晋升「${next.name}」`;
    }
  }

  squishyEngine = new window.CrispySquishyEngine(
    document.getElementById("squishy-canvas"),
    document.getElementById("squishy-canvas-wrap"),
    document.getElementById("squishy-float-layer"),
    {
      onProgress(pct) {
        crackPercentEl.textContent = `${pct}%`;
        crackBarFill.style.width = `${pct}%`;
        if (pct > 0) tapHintEl.classList.add("hidden");
        else tapHintEl.classList.remove("hidden");
      },
      onBurst(skin, label) {
        const prevRank = VALORANT_RANKS.filter((r) => state.totalCrushed >= r.min).length;
        state.totalCrushed += 1;
        saveState();
        updateRankUI();
        const newRank = VALORANT_RANKS.filter((r) => state.totalCrushed >= r.min).length;
        if (infiniteMode && newRank > prevRank) {
          const promoted = VALORANT_RANKS[newRank - 1];
          showToast(`🎖️ 段位晋升：${promoted.icon} ${promoted.name}！`, 2800);
        }

        launchConfetti(48);

        if (!infiniteMode) {
          const item = STORY_SQUISHIES[storyIdx];
          quoteBadge.textContent = "💗 廖峰撑腰补给";
          quoteText.textContent = item.quote;
          quoteBox.classList.remove("hidden");
          updateStoryStepUI();
          if (storyIdx < STORY_SQUISHIES.length - 1) {
            btnNextSquishy.classList.remove("hidden");
          } else {
            btnPinkSnap.classList.remove("hidden");
          }
        } else {
          if (skin === 3) {
            quoteBadge.textContent = "🎯 ZMJJKK 康康附体播报";
            quoteText.textContent = `🍗 降维打击（酱味大鸡）！！都是同龄人，「${label}」已被 🐖瑞 一波带走，烦恼彻底清零！`;
          } else {
            quoteBadge.textContent = "💗 廖峰撑腰补给";
            const infQuotes = [
              `「${label}」已被彻底捏爆！不开心就多捏几颗，廖峰永远站你这边 💗`,
              `咔嚓！所有破事灰飞烟灭～ 喝口瑞幸吃块巧克力，气消啦！`,
              `完美清零！🐖瑞今天也要开开心心，坏情绪统统不许留过夜 ✨`
            ];
            quoteText.textContent = infQuotes[Math.floor(Math.random() * infQuotes.length)];
          }
          quoteBox.classList.remove("hidden");
          btnRedip.classList.remove("hidden");
        }
      }
    }
  );

  function updateStoryStepUI() {
    sqStepsWrap.querySelectorAll(".sq-step").forEach((el) => {
      const idx = Number(el.dataset.step);
      el.classList.toggle("active", idx === storyIdx);
      el.classList.toggle("done", idx < storyIdx || (idx === storyIdx && squishyEngine.isBurst));
    });
  }

  function loadStorySquishy(idx) {
    storyIdx = idx;
    const item = STORY_SQUISHIES[idx];
    targetLabelEl.textContent = item.label;
    quoteBox.classList.add("hidden");
    btnNextSquishy.classList.add("hidden");
    btnPinkSnap.classList.add("hidden");
    btnRedip.classList.add("hidden");
    squishyEngine.setSquishy(item.skin, item.label);
    updateStoryStepUI();
  }

  function enterStorySquishyMode() {
    infiniteMode = false;
    sqModeTag.textContent = "MISSION 01 // 物理粉碎压力源";
    sqTitle.textContent = "脆皮捏捏三连爆破";
    sqDesc.textContent = "检测到 🐖瑞 近期存在工作怨气残留，快把这 3 颗脆皮捏捏按到「咔嚓」爆碎！";
    sqStepsWrap.classList.remove("hidden");
    infControls.classList.add("hidden");
    loadStorySquishy(0);
  }

  function enterInfiniteSquishyMode() {
    infiniteMode = true;
    sqModeTag.textContent = "INFINITE MODE // 年后常驻出气神器";
    sqTitle.textContent = "无限脆皮捏捏解压机";
    sqDesc.textContent = "随时贴上烦心事开捏冲段位，还有隐藏款「🎯 粉色爆能器（酱味大鸡）」等你捏爆！";
    sqStepsWrap.classList.add("hidden");
    infControls.classList.remove("hidden");
    updateRankUI();
    btnNextSquishy.classList.add("hidden");
    btnPinkSnap.classList.add("hidden");
    quoteBox.classList.add("hidden");
    btnRedip.classList.add("hidden");
    const customText = document.getElementById("custom-stress-input").value.trim() || "破班与坏情绪退退退";
    targetLabelEl.textContent = customText;
    const activePill = document.querySelector("#skin-switcher .skin-pill.active");
    const targetSkin = activePill ? Number(activePill.dataset.skin) : 0;
    squishyEngine.setSquishy(targetSkin, customText);
  }

  btnNextSquishy.addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    loadStorySquishy(storyIdx + 1);
  });

  btnPinkSnap.addEventListener("click", () => {
    window.SoundEngine.playSnap();
    launchConfetti(110);
    const overlay = document.getElementById("snap-overlay");
    overlay.classList.remove("hidden");
    setTimeout(() => {
      goToGate(3);
    }, 680);
    setTimeout(() => {
      overlay.classList.add("hidden");
    }, 1300);
  });

  document.getElementById("skin-switcher").addEventListener("click", (e) => {
    const btn = e.target.closest(".skin-pill");
    if (!btn) return;
    window.SoundEngine.playKeyClick();
    document.querySelectorAll(".skin-pill").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    const skinId = Number(btn.dataset.skin);
    const label = document.getElementById("custom-stress-input").value.trim() || targetLabelEl.textContent;
    quoteBox.classList.add("hidden");
    btnRedip.classList.add("hidden");
    squishyEngine.setSquishy(skinId, label);
  });

  document.getElementById("btn-apply-label").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    const val = document.getElementById("custom-stress-input").value.trim();
    if (!val) return;
    targetLabelEl.textContent = val;
    squishyEngine.setLabel(val);
    if (squishyEngine.isBurst) {
      quoteBox.classList.add("hidden");
      btnRedip.classList.add("hidden");
      squishyEngine.redip();
    }
  });

  btnRedip.addEventListener("click", () => {
    quoteBox.classList.add("hidden");
    btnRedip.classList.add("hidden");
    squishyEngine.redip();
  });

  // =========================================================
  // GATE 3: VIDEO CINEMA + SMART STAGED BACKGROUND PRELOADER
  // =========================================================
  const videoEl = document.getElementById("birthday-video");
  const videoPlaceholder = document.getElementById("video-placeholder");
  const localVideoInput = document.getElementById("local-video-input");
  const videoLoadingOverlay = document.getElementById("video-loading-overlay");
  const vloText = document.getElementById("vlo-text");
  const vloFill = document.getElementById("vlo-fill");

  function updateVideoLoadingOverlay(pct) {
    if (!videoLoadingOverlay) return;
    if (typeof pct === "number") {
      vloText.textContent = `📡 正在高速空投大片… ${pct}%`;
      vloFill.style.width = `${Math.max(4, pct)}%`;
    }
    if (currentStage === 3 && videoPreloadState === "loading") {
      videoLoadingOverlay.classList.remove("hidden");
    } else {
      videoLoadingOverlay.classList.add("hidden");
    }
  }

  function preloadAudioNow() {
    if (audioPreloadDone) return;
    audioPreloadDone = true;
    const srcEl = audioEl.querySelector("source");
    const audioUrl = srcEl ? srcEl.getAttribute("src") : "./assets/for-yr.mp3";
    fetch(audioUrl)
      .then((res) => (res.ok ? res.blob() : Promise.reject()))
      .then((blob) => {
        if (!audioPlaying) {
          audioEl.src = URL.createObjectURL(blob);
          audioEl.load();
        }
      })
      .catch(() => {});
  }

  function startStagedPreload() {
    if (preloadStarted) return;
    preloadStarted = true;

    // Step 1: Preload all 5 lightweight Polaroid images immediately (~270KB total)
    MEMORIES.forEach((m) => {
      const im = new Image();
      im.src = m.img;
    });

    // Step 2: Quietly fetch the ~4.9MB video into memory while user plays Gate 2 (~30s)
    const srcEl = videoEl.querySelector("source");
    const videoUrl = srcEl ? srcEl.getAttribute("src") : "./assets/birthday-video.mp4";
    videoPreloadState = "loading";
    updateVideoLoadingOverlay(5);

    fetch(videoUrl)
      .then((res) => {
        if (!res.ok) throw new Error("HTTP " + res.status);
        const total = Number(res.headers.get("content-length")) || 0;
        if (!res.body || !total) {
          return res.blob();
        }
        const reader = res.body.getReader();
        const chunks = [];
        let loaded = 0;
        function pump() {
          return reader.read().then(({ done, value }) => {
            if (done) return new Blob(chunks, { type: "video/mp4" });
            chunks.push(value);
            loaded += value.byteLength;
            const pct = Math.min(99, Math.round((loaded / total) * 100));
            updateVideoLoadingOverlay(pct);
            return pump();
          });
        }
        return pump();
      })
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        videoPreloadState = "ready";
        videoEl.src = blobUrl;
        videoEl.load();
        showVideoReady();
        updateVideoLoadingOverlay(100);
        // Step 3: Once video is cached, quietly preload FlowMusic song before Gate 4!
        preloadAudioNow();
      })
      .catch(() => {
        videoPreloadState = "fallback";
        videoEl.preload = "auto";
        updateVideoLoadingOverlay();
        preloadAudioNow();
      });
  }

  function showVideoReady() {
    videoEl.classList.remove("hidden");
    videoPlaceholder.classList.add("hidden");
  }

  videoEl.addEventListener("loadedmetadata", showVideoReady);
  videoEl.addEventListener("error", () => {
    videoEl.classList.add("hidden");
    videoPlaceholder.classList.remove("hidden");
  });

  localVideoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    videoEl.src = URL.createObjectURL(file);
    showVideoReady();
    videoEl.play().catch(() => {});
  });

  videoEl.addEventListener("play", () => {
    if (audioPlaying) {
      pausedForVideo = true;
      pauseVinyl();
    }
  });

  document.getElementById("btn-to-gate4").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    if (!videoEl.paused) videoEl.pause();
    pausedForVideo = false;
    goToGate(4);
    // Plan A: Auto-start & loop FlowMusic song on entering Gate 4
    if (!window.SoundEngine.muted && !audioPlaying) {
      playVinyl();
    }
  });

  // =========================================================
  // GATE 4: LIVE TIMER (2026.05.03) + 5 POLAROIDS + VINYL + VOICE WHISPER
  // =========================================================
  const togetherTimerEl = document.getElementById("together-timer");

  function updateTogetherTimer() {
    const diff = Math.max(0, Date.now() - TOGETHER_START);
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    togetherTimerEl.textContent = `${days} 天 ${String(hrs).padStart(2, "0")} 时 ${String(mins).padStart(2, "0")} 分 ${String(secs).padStart(2, "0")} 秒`;
  }
  updateTogetherTimer();
  setInterval(updateTogetherTimer, 1000);

  const memoriesGrid = document.getElementById("memories-grid");
  function buildMemories() {
    memoriesGrid.innerHTML = "";
    MEMORIES.forEach((m, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "memory-card-wrap";
      wrap.innerHTML = `
        <div class="memory-card-inner">
          <div class="memory-face memory-front">
            <div class="memory-photo-box">
              <img src="${m.img}" alt="${m.title}" />
              <div class="memory-svg-fallback hidden">
                <div class="mf-emoji">${m.emoji}</div>
                <div class="mf-hint">${m.hint}</div>
              </div>
            </div>
            <div class="memory-meta">
              <span class="memory-title">${m.title}</span>
              <span class="memory-flip-cue">翻转 ↻</span>
            </div>
          </div>
          <div class="memory-face memory-back">
            <div>
              <div class="memory-back-code">${m.code}</div>
              <div class="memory-back-title">${m.title}</div>
            </div>
            <p class="memory-back-note">${m.note}</p>
            <div class="memory-back-foot">0${idx + 1} / 05 · 廖峰记</div>
          </div>
        </div>
      `;
      const img = wrap.querySelector("img");
      const fallback = wrap.querySelector(".memory-svg-fallback");
      img.addEventListener("error", () => {
        img.classList.add("hidden");
        fallback.classList.remove("hidden");
      });
      wrap.addEventListener("click", () => {
        window.SoundEngine.playCardFlip();
        wrap.classList.toggle("flipped");
      });
      memoriesGrid.appendChild(wrap);
    });
  }
  buildMemories();

  // Vinyl Audio Player (./assets/for yr.mp3)
  const audioEl = document.getElementById("birthday-audio");
  const vinylDisc = document.getElementById("vinyl-disc");
  const vinylArm = document.getElementById("vinyl-arm");
  const btnVinylPlay = document.getElementById("btn-vinyl-play");
  const vinylPlayIcon = document.getElementById("vinyl-play-icon");
  const vinylPlayText = document.getElementById("vinyl-play-text");
  const vinylStatus = document.getElementById("vinyl-status");
  const localAudioInput = document.getElementById("local-audio-input");

  audioEl.volume = 0.85;
  audioEl.loop = true;

  audioEl.addEventListener("canplay", () => {
    customAudioFailed = false;
    vinylStatus.textContent = "🎵 专属歌曲《for yr》已装盘 · 单曲循环陪伴中";
  });

  audioEl.addEventListener("error", () => {
    customAudioFailed = true;
    vinylStatus.textContent = "🎵 音频加载失败，已切换内置粉色八音盒旋律";
  });

  localAudioInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    pauseVinyl();
    customAudioFailed = false;
    audioEl.src = URL.createObjectURL(file);
    vinylStatus.textContent = `🎵 正在试听：${file.name}`;
    playVinyl();
  });

  function playVinyl() {
    if (window.SoundEngine.muted) return;
    window.SoundEngine.unlock();
    audioPlaying = true;
    vinylDisc.classList.add("playing");
    vinylArm.classList.add("playing");
    btnVinylPlay.classList.add("playing");
    vinylPlayIcon.textContent = "⏸";
    vinylPlayText.textContent = "暂停专属音乐";

    if (!customAudioFailed) {
      audioEl.loop = true;
      audioEl.volume = currentStage === 2 ? 0.35 : 0.85;
      const p = audioEl.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (audioEl.error) {
            customAudioFailed = true;
            window.SoundEngine.startMusicBox();
          }
        });
      }
    } else {
      window.SoundEngine.startMusicBox();
    }
  }

  function pauseVinyl() {
    audioPlaying = false;
    vinylDisc.classList.remove("playing");
    vinylArm.classList.remove("playing");
    btnVinylPlay.classList.remove("playing");
    vinylPlayIcon.textContent = "▶";
    vinylPlayText.textContent = "播放专属生日音乐";
    try { audioEl.pause(); } catch (_) {}
    window.SoundEngine.stopMusicBox();
  }

  btnVinylPlay.addEventListener("click", () => {
    pausedForVideo = false;
    if (audioPlaying) pauseVinyl();
    else playVinyl();
  });

  document.getElementById("btn-to-gate5").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    goToGate(5);
  });

  // =========================================================
  // GATE 5: MIC/TAP BLOW CANDLE + FIREWORKS + WISH JAR + SAGE ICE WALL RUNAWAY
  // =========================================================
  const candleFlame = document.getElementById("candle-flame");
  const candleSmoke = document.getElementById("candle-smoke");
  const candleStatusTag = document.getElementById("candle-status-tag");
  const micMeterWrap = document.getElementById("mic-meter-wrap");
  const micBarFill = document.getElementById("mic-bar-fill");
  const candleControls = document.getElementById("candle-controls");
  const wishJarSection = document.getElementById("wish-jar-section");
  const gate5JarStars = document.getElementById("gate5-jar-stars");
  const wishInput = document.getElementById("wish-input");
  const wishSealedMsg = document.getElementById("wish-sealed-msg");
  const finalChoiceCard = document.getElementById("final-choice-card");

  function stopMicListening() {
    if (micAnimId) {
      cancelAnimationFrame(micAnimId);
      micAnimId = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    micMeterWrap.classList.add("hidden");
  }

  function extinguishCandle() {
    if (candleBlown) return;
    candleBlown = true;
    stopMicListening();

    candleFlame.classList.add("extinguished");
    candleSmoke.classList.remove("hidden");
    candleStatusTag.textContent = "🎆 蜡烛熄灭！2027 粉色烟花已为 🐖瑞 绽放";
    candleControls.classList.add("hidden");

    window.SoundEngine.unlock();
    window.SoundEngine.playBlowOut();
    launchFireworks(6);
    launchConfetti(65);

    setTimeout(() => {
      wishJarSection.classList.remove("hidden");
      finalChoiceCard.classList.remove("hidden");
      renderGate5JarStars();
    }, 550);
  }

  document.getElementById("btn-mic-blow").addEventListener("click", () => {
    window.SoundEngine.unlock();
    if (candleBlown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast("当前环境不支持麦克风，已为你准备好一键吹灭按钮 💨");
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then((stream) => {
        micStream = stream;
        micMeterWrap.classList.remove("hidden");
        const ctx = window.SoundEngine.ensureContext();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        const source = ctx.createMediaStreamSource(stream);
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        let hotFrames = 0;

        const detect = () => {
          if (candleBlown || !micStream) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i];
          const avg = sum / data.length;
          micBarFill.style.width = `${Math.min(100, Math.round(avg * 2.2))}%`;

          if (avg > 42) {
            hotFrames++;
            if (hotFrames >= 3) {
              extinguishCandle();
              return;
            }
          } else {
            hotFrames = Math.max(0, hotFrames - 1);
          }
          micAnimId = requestAnimationFrame(detect);
        };
        detect();
      })
      .catch(() => {
        showToast("未开启麦克风权限也没关系，直接点下方按钮吹灭蜡烛吧 💨", 2600);
      });
  });

  document.getElementById("btn-tap-blow").addEventListener("click", extinguishCandle);

  function renderGate5JarStars() {
    gate5JarStars.innerHTML = "";
    const count = Math.max(1, Math.min(12, state.wishes.length + 1));
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "jar-hint-star";
      s.textContent = i % 2 === 0 ? "⭐" : "✨";
      gate5JarStars.appendChild(s);
    }
  }

  function addWish(text) {
    const clean = text.trim();
    if (!clean) return false;
    state.wishes.unshift({
      text: clean,
      date: new Date().toLocaleDateString("zh-CN")
    });
    saveState();
    return true;
  }

  document.getElementById("btn-seal-wish").addEventListener("click", () => {
    const val = wishInput.value.trim();
    if (!val) {
      showToast("先写下你的 2027 愿望再封存哦 ✨");
      return;
    }
    if (addWish(val)) {
      wishInput.value = "";
      window.SoundEngine.playUnlockSuccess();
      launchConfetti(40);
      renderGate5JarStars();
      wishSealedMsg.textContent = `✨ 愿望「${val}」已化作粉色星光封存进 2027 许愿瓶！`;
      wishSealedMsg.classList.remove("hidden");
    }
  });

  // Sage Ice Wall Frozen "才不要" (3 taps shatter -> Runaway teleport!)
  const arenaEl = document.getElementById("runaway-arena");
  const btnNo = document.getElementById("btn-choice-no");
  const noBtnLabel = document.getElementById("no-btn-label");
  const iceQuipBox = document.getElementById("ice-quip-box");

  function moveNoButtonAway() {
    const aw = arenaEl.clientWidth || 300;
    const ah = arenaEl.clientHeight || 146;
    const bw = btnNo.offsetWidth || 100;
    const bh = btnNo.offsetHeight || 44;

    const maxX = Math.max(10, aw - bw - 10);
    const maxY = Math.max(10, ah - bh - 10);

    // Pick a spot cleanly away from current spot
    const curLeft = parseFloat(btnNo.style.left) || aw * 0.55;
    const curTop = parseFloat(btnNo.style.top) || ah * 0.35;
    let nx = 10 + Math.random() * maxX;
    let ny = 10 + Math.random() * maxY;
    for (let tries = 0; tries < 8; tries++) {
      const cx = 10 + Math.random() * maxX;
      const cy = 10 + Math.random() * maxY;
      if (Math.hypot(cx - curLeft, cy - curTop) > 75) {
        nx = cx;
        ny = cy;
        break;
      }
    }

    btnNo.style.left = `${Math.round(nx)}px`;
    btnNo.style.top = `${Math.round(ny)}px`;
    const scale = Math.max(0.76, 1 - runawayDodges * 0.05);
    btnNo.style.transform = `scale(${scale})`;
  }

  btnNo.addEventListener("click", (e) => {
    e.preventDefault();
    window.SoundEngine.unlock();

    if (iceHp > 0) {
      iceHp -= 1;
      if (iceHp === 2) {
        btnNo.classList.add("ice-1");
        noBtnLabel.textContent = "🧊 才不要 (2/3)";
        iceQuipBox.textContent = "⚡ 喂！真敢砸贤者冰墙啊？！冰墙出现裂纹 (1/3)";
        window.SoundEngine.playIceCrack(1);
      } else if (iceHp === 1) {
        btnNo.classList.remove("ice-1");
        btnNo.classList.add("ice-2");
        noBtnLabel.textContent = "🧊 才不要 (1/3)";
        iceQuipBox.textContent = "⚠️ 警告！冰墙濒临破碎，再点一下它就要溜了！(2/3)";
        window.SoundEngine.playIceCrack(2);
      } else {
        // Shatter the Sage Ice Wall!
        btnNo.classList.remove("frozen", "ice-1", "ice-2");
        btnNo.classList.add("runaway");
        noBtnLabel.textContent = "🏃 才不要";
        iceQuipBox.classList.add("escaped");
        iceQuipBox.textContent = "💥 冰墙碎啦！它解冻跑路啦，有本事来抓它呀 😏";
        window.SoundEngine.playIceShatter();
        launchConfetti(42, ["#67E8F9", "#22D3EE", "#FFFFFF", "#FF85B3"]);
        moveNoButtonAway();
      }
      return;
    }

    // Runaway dodge phase!
    runawayDodges += 1;
    window.SoundEngine.playKeyClick();
    moveNoButtonAway();
    const quip = RUNAWAY_QUIPS[(runawayDodges - 1) % RUNAWAY_QUIPS.length];
    iceQuipBox.textContent = quip;
    if (runawayDodges === 3) {
      showToast("🏆 隐藏成就解锁：调皮破冰王 🐖瑞！", 3000);
    }
  });

  document.getElementById("btn-choice-yes").addEventListener("click", () => {
    window.SoundEngine.unlock();
    window.SoundEngine.playUnlockSuccess();
    launchFireworks(7);
    launchConfetti(85);
    setTimeout(() => {
      goToGate(6);
    }, 650);
  });

  // =========================================================
  // GATE 6: PINK GACHA CAPSULE MACHINE + WISH RECAP + INFINITE LAUNCHER
  // =========================================================
  const redeemModal = document.getElementById("redeem-modal");
  const modalEmoji = document.getElementById("modal-emoji");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const wishRecapList = document.getElementById("wish-recap-list");
  const hubWishInput = document.getElementById("hub-wish-input");

  function openRedeemModal(coupon) {
    modalEmoji.textContent = coupon.emoji;
    modalTitle.textContent = coupon.title;
    modalDesc.textContent = coupon.desc;
    redeemModal.classList.remove("hidden");
  }

  gachaMachine = new window.PinkGachaMachine({
    getCollected: () => state.collectedCoupons,
    onCollectCoupon: (id) => {
      if (!state.collectedCoupons.includes(id)) {
        state.collectedCoupons.push(id);
        saveState();
      }
    },
    onOpenRedeem: openRedeemModal,
    onCelebrate: () => launchConfetti(38)
  });

  function renderWishRecap() {
    if (!wishRecapList) return;
    wishRecapList.innerHTML = "";
    if (!state.wishes || state.wishes.length === 0) {
      wishRecapList.innerHTML = `<div class="wish-empty">星光瓶还空着呢～ 随时在下方投进你的 2027 小心愿 ✨</div>`;
      return;
    }
    state.wishes.forEach((w) => {
      const row = document.createElement("div");
      row.className = "wish-item";
      row.innerHTML = `<span>⭐</span><div><strong>${escapeHtml(w.text)}</strong><div style="font-size:10.5px;color:#7a5664;margin-top:2px;">封存于 ${escapeHtml(w.date || "2027.01.12")}</div></div>`;
      wishRecapList.appendChild(row);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.getElementById("btn-hub-add-wish").addEventListener("click", () => {
    const val = hubWishInput.value.trim();
    if (!val) return;
    if (addWish(val)) {
      hubWishInput.value = "";
      window.SoundEngine.playUnlockSuccess();
      launchConfetti(32);
      renderWishRecap();
      showToast("✨ 新心愿已投入 2027 许愿瓶！");
    }
  });

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    redeemModal.classList.add("hidden");
  });

  redeemModal.addEventListener("click", (e) => {
    if (e.target === redeemModal) redeemModal.classList.add("hidden");
  });

  document.getElementById("btn-open-infinite").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    goToGate(2, { infinite: true });
  });

  function resetGate5UI() {
    candleBlown = false;
    stopMicListening();
    candleFlame.classList.remove("extinguished");
    candleSmoke.classList.add("hidden");
    candleStatusTag.textContent = "🕯️ 烛火燃烧中 · 默念你的 2027 愿望";
    candleControls.classList.remove("hidden");
    wishJarSection.classList.add("hidden");
    wishSealedMsg.classList.add("hidden");
    finalChoiceCard.classList.add("hidden");

    iceHp = 3;
    runawayDodges = 0;
    btnNo.className = "choice-no-btn frozen";
    btnNo.style.left = "";
    btnNo.style.top = "";
    btnNo.style.transform = "";
    noBtnLabel.textContent = "🧊 才不要";
    iceQuipBox.className = "ice-quip-box";
    iceQuipBox.textContent = "🧊 贤者冰墙状态：封冻中（剩余耐久 3/3）";
  }

  document.getElementById("btn-reset-demo").addEventListener("click", () => {
    window.SoundEngine.playKeyClick();
    pauseVinyl();
    state = { unlocked: false, completedStory: false, totalCrushed: 0, collectedCoupons: [], wishes: [] };
    saveState();
    pinBuffer = "";
    renderPin();
    pinFeedback.className = "pin-feedback";
    pinFeedback.textContent = "HINT // 今天是个超级重要的 4 位数字（月日）🎂";
    bottomDock.classList.add("hidden");
    resetGate5UI();
    if (gachaMachine) {
      gachaMachine.renderGallery();
      document.getElementById("gacha-result-card").classList.add("hidden");
    }
    document.querySelectorAll(".memory-card-wrap").forEach((el) => el.classList.remove("flipped"));
    goToGate(1);
    showToast("🔄 已重置为全新首通单程体验");
  });

  // Boot
  bottomDock.classList.add("hidden");
  initCountdownLock();
})();
