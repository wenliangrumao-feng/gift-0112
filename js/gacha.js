/**
 * Pink Micro-Cyber Gacha Capsule Machine Engine
 * Replaces scratch cards in Gate 6 with 3 permanent capsule pools:
 *  - coupons: 6 廖峰撑腰特权盲盒 (non-repeating until all 6 collected + redeem modal)
 *  - comfort: 30 颗廖峰哄人夸夸胶囊
 *  - food:    12 颗今天吃/喝什么纠结终结胶囊
 */
(function (global) {
  const COUPONS = [
    {
      id: 0,
      emoji: "🚗",
      title: "随时出逃散心约会券",
      desc: "累了烦了随时召唤，带你去吃好吃的、逛街看电影或出去放空"
    },
    {
      id: 1,
      emoji: "☕",
      title: "瑞幸咖啡随叫随到券",
      desc: "工作累了随时召唤，冰的热的生椰拿铁立刻安排续命"
    },
    {
      id: 2,
      emoji: "🍫",
      title: "巧克力无限补给券",
      desc: "甜度告急或嘴馋时一键生效，爱吃的巧克力统统安排"
    },
    {
      id: 3,
      emoji: "🎮",
      title: "瓦罗兰特专属架枪券",
      desc: "随叫随到，专职贤者给你架枪、加血、兜底陪玩"
    },
    {
      id: 4,
      emoji: "🍲",
      title: "火锅 / 螺蛳粉宵夜券",
      desc: "粉色平板配火锅，或者精准口味螺蛳粉随时开炫"
    },
    {
      id: 5,
      emoji: "✨",
      title: "🐖瑞 万能许愿券",
      desc: "不限时间不限理由，今天和以后都算你的"
    }
  ];

  const COMFORT_CAPSULES = [
    "今天 🐖瑞 辛苦啦！破班的事下班就彻底清零，不许带回家内耗 💗",
    "在廖峰这里，你不需要向任何人证明什么，你永远都是满分 MVP 🏆",
    "提醒：检测到 🐖瑞 甜度不足，请立刻来一杯瑞幸或炫一块巧克力！☕🍫",
    "谁敢在工作上让你受委屈，咱就回无限模式把他的脆皮捏个稀碎！💥",
    "年后换工作慢慢挑、慢慢选，别着急，不管怎么选廖峰都在你身后撑腰。",
    "不要生病，不要受伤，天冷记得多穿一点，照顾好自己是最重要的任务 🧣",
    "打瓦有贤者给你架枪加血，生活里也有廖峰一直站在你这边 🛡️",
    "今天也要开心呀！哪怕只是看两集下饭剧、吃一顿热乎火锅也很棒 🍲",
    "坏情绪不允许过夜，现在立刻深呼吸，把烦心事交给我来兜底～",
    "你认真生活的样子真的超级闪耀，比零伤四杀还要帅一百倍！🎯",
    "如果今天特别不想上班，那就准许自己摸鱼五分钟，打开手机捏两颗脆皮！",
    "记住：工作只是生活的一小部分，你的开心和自由才是宇宙头等大事 ✨",
    "随时想吃螺蛳粉了告诉我，一碗多香菜一碗多葱花，默契永远在线 🍜",
    "累的时候就靠过来充会儿电吧，廖峰 24 小时免费提供情绪价值 🔋",
    "哪怕外面风再大，只要回头看，我一直都在原地等你呀 💗",
    "今天有没有好好喝水、好好吃饭？不许敷衍自己的小胃哦！",
    "偶尔摆烂一天完全没关系，特工 🐖瑞 拥有永久合法休息权 🛋️",
    "你笑起来真的特别好看，2027 年的愿望就是多看你笑一万次 😊",
    "画的大饼咱不吃，咱只吃香喷喷的甜巧克力和热腾腾的火锅！",
    "所有纠结的事情最后都会变好的，相信你的直觉，我也永远相信你 ✨",
    "地铁站台玻璃里的倒影我一直记得，和你待在一起什么都不干也很甜 🚇",
    "如果遇到讨厌的人，心里默念三遍「酱味大鸡」把他降维打击掉！🍗",
    "不用急着变成别人眼里的完美大人，在我这里你永远可以做快乐的小朋友 🎀",
    "今日运势播报：特工 🐖瑞 好运值 100%，坏运气已被贤者冰墙挡在门外 🧊",
    "想要粉色的小惊喜？随时发个信号，廖峰立刻准备空投补给！🎁",
    "哪怕今天过得普普通通，有你一起分享日常也变成了闪闪发光的一天。",
    "别害怕新的开始，每一次告别不开心的地方，都是为了去往更好的风景 🌸",
    "好多时候想证明给很多人看，后来才发现，有一个人懂我就足够了 💌",
    "今晚早点睡呀 🐖瑞，把好心情留给明天，晚安也有我的守护 🌙",
    "第 30 号终极彩蛋胶囊：不管过去多久，廖峰永远偏心 🐖瑞，无条件！💖"
  ];

  const FOOD_CAPSULES = [
    { emoji: "🍲", title: "热气腾腾鸳鸯火锅 + 粉色平板下饭剧", desc: "没有什么烦恼是一顿沸腾火锅解决不了的！" },
    { emoji: "🍜", title: "螺蛳粉（一碗多香菜 × 一碗多葱花）", desc: "专属默契顶配夜宵，炫完快乐值瞬间回满！" },
    { emoji: "☕", title: "瑞幸生椰拿铁 + 甜巧克力下午茶", desc: "冰冰凉凉配丝滑巧克力，打工人的顶级续命套餐！" },
    { emoji: "🥩", title: "滋滋冒油的烤肉大餐", desc: "大口吃肉、彻底放空，今天不谈热量只谈开心！" },
    { emoji: "🍰", title: "粉色系高颜值小蛋糕 + 奶茶", desc: "甜品治愈一切不开心，安排最粉最甜的那一款！" },
    { emoji: "🍣", title: "精致日料 / 寿司二人小约会", desc: "换个舒服安静的氛围，慢悠悠吃顿好的～" },
    { emoji: "🍗", title: "香脆炸鸡配冰阔落（酱味大鸡限定版）", desc: "康康附体降维打击，酥脆程度堪比脆皮捏捏！" },
    { emoji: "🥘", title: "热乎乎的煲仔饭 / 砂锅炖菜", desc: "暖胃又踏实，吃完直接幸福感爆棚。" },
    { emoji: "🍡", title: "夜市小吃一条街边逛边炫", desc: "烤冷面、章鱼小丸子、糖葫芦，想到什么吃什么！" },
    { emoji: "🍕", title: "芝士拉丝披萨 + 窝着看电影", desc: "懒人快乐宅家套餐，舒服又惬意～" },
    { emoji: "🧋", title: "先来一杯全糖去冰快乐水再散步", desc: "捧着奶茶慢慢压马路，聊聊天吹吹风。" },
    { emoji: "🚗", title: "触发【随时出逃】！廖峰带你去挑神秘餐厅", desc: "别纠结啦，直接出发交给我来安排惊喜！" }
  ];

  class PinkGachaMachine {
    constructor(opts) {
      this.mode = "coupons"; // coupons | comfort | food
      this.spinning = false;
      this.lastShakeAt = 0;
      this.shakeEnabled = false;
      this.getCollected = opts.getCollected;
      this.onCollectCoupon = opts.onCollectCoupon;
      this.onOpenRedeem = opts.onOpenRedeem;
      this.onCelebrate = opts.onCelebrate;

      this.domeEl = document.getElementById("gacha-dome");
      this.crankEl = document.getElementById("gacha-crank");
      this.dropBallEl = document.getElementById("gacha-drop-ball");
      this.resultCardEl = document.getElementById("gacha-result-card");
      this.resultTagEl = document.getElementById("gacha-result-tag");
      this.resultEmojiEl = document.getElementById("gacha-result-emoji");
      this.resultTitleEl = document.getElementById("gacha-result-title");
      this.resultDescEl = document.getElementById("gacha-result-desc");
      this.resultRedeemBtn = document.getElementById("btn-gacha-redeem");
      this.galleryEl = document.getElementById("coupon-gallery");
      this.galleryCountEl = document.getElementById("coupon-gallery-count");
      this.shakeBtn = document.getElementById("btn-enable-shake");
      this.currentCoupon = null;

      this._bindUI();
      this.renderGallery();
    }

    _bindUI() {
      // Mode tabs
      const tabsEl = document.getElementById("gacha-tabs");
      if (tabsEl) {
        tabsEl.addEventListener("click", (e) => {
          const btn = e.target.closest(".gacha-tab");
          if (!btn || this.spinning) return;
          if (global.SoundEngine) global.SoundEngine.playKeyClick();
          tabsEl.querySelectorAll(".gacha-tab").forEach((t) => t.classList.remove("active"));
          btn.classList.add("active");
          this.mode = btn.dataset.mode;
        });
      }

      // Spin buttons (crank + main CTA)
      const triggerSpin = () => this.spin();
      if (this.crankEl) this.crankEl.addEventListener("click", triggerSpin);
      const spinBtn = document.getElementById("btn-gacha-spin");
      if (spinBtn) spinBtn.addEventListener("click", triggerSpin);

      // Redeem button inside result card
      if (this.resultRedeemBtn) {
        this.resultRedeemBtn.addEventListener("click", () => {
          if (!this.currentCoupon) return;
          if (global.SoundEngine) global.SoundEngine.playKeyClick();
          this.onOpenRedeem(this.currentCoupon);
        });
      }

      // Mobile Shake-to-Spin toggle
      if (this.shakeBtn) {
        this.shakeBtn.addEventListener("click", () => this._enableShake());
      }
      // Auto-attach on Android/browsers that don't require explicit permission
      if (typeof window.DeviceMotionEvent !== "undefined" && typeof window.DeviceMotionEvent.requestPermission !== "function") {
        this._attachMotionListener();
      }
    }

    _enableShake() {
      if (global.SoundEngine) global.SoundEngine.playKeyClick();
      if (typeof window.DeviceMotionEvent === "undefined") {
        if (this.shakeBtn) this.shakeBtn.textContent = "📱 当前设备不支持摇一摇，点粉色拉杆一样爽！";
        return;
      }
      if (typeof window.DeviceMotionEvent.requestPermission === "function") {
        window.DeviceMotionEvent.requestPermission()
          .then((res) => {
            if (res === "granted") {
              this._attachMotionListener();
              if (this.shakeBtn) this.shakeBtn.textContent = "📳 摇一摇已开启！晃动手机即可扭蛋";
            } else if (this.shakeBtn) {
              this.shakeBtn.textContent = "未授权摇一摇，直接点拉杆扭蛋吧～";
            }
          })
          .catch(() => {
            if (this.shakeBtn) this.shakeBtn.textContent = "直接点粉色拉杆即可扭蛋～";
          });
      } else {
        this._attachMotionListener();
        if (this.shakeBtn) this.shakeBtn.textContent = "📳 摇一摇已开启！晃动手机即可扭蛋";
      }
    }

    _attachMotionListener() {
      if (this.shakeEnabled) return;
      this.shakeEnabled = true;
      window.addEventListener("devicemotion", (e) => {
        // Only trigger when Gate 6 is visible
        const g6 = document.getElementById("gate-6");
        if (!g6 || !g6.classList.contains("active")) return;
        const acc = e.accelerationIncludingGravity;
        if (!acc) return;
        const magnitude = Math.abs(acc.x || 0) + Math.abs(acc.y || 0) + Math.abs(acc.z || 0);
        const now = Date.now();
        if (magnitude > 28 && now - this.lastShakeAt > 1500) {
          this.lastShakeAt = now;
          this.spin();
        }
      });
    }

    spin() {
      if (this.spinning) return;
      this.spinning = true;
      if (global.SoundEngine) {
        global.SoundEngine.unlock();
        global.SoundEngine.playGachaSpin();
      }

      if (this.domeEl) this.domeEl.classList.add("tumbling");
      if (this.crankEl) this.crankEl.classList.add("turning");
      if (this.dropBallEl) {
        this.dropBallEl.classList.remove("drop-anim");
        void this.dropBallEl.offsetWidth;
        this.dropBallEl.classList.add("drop-anim");
      }

      setTimeout(() => {
        if (this.domeEl) this.domeEl.classList.remove("tumbling");
        if (this.crankEl) this.crankEl.classList.remove("turning");
        this._revealResult();
        this.spinning = false;
      }, 620);
    }

    _revealResult() {
      this.currentCoupon = null;
      this.resultRedeemBtn.classList.add("hidden");

      if (this.mode === "coupons") {
        const collected = this.getCollected() || [];
        const remaining = COUPONS.filter((c) => !collected.includes(c.id));
        const pool = remaining.length > 0 ? remaining : COUPONS;
        const picked = pool[Math.floor(Math.random() * pool.length)];
        this.currentCoupon = picked;
        const isNew = !collected.includes(picked.id);
        if (isNew) {
          this.onCollectCoupon(picked.id);
          this.renderGallery();
        }
        this.resultTagEl.textContent = isNew
          ? "SSR NEW // 解锁新撑腰特权！"
          : "SSR // 已收藏的撑腰特权";
        this.resultEmojiEl.textContent = picked.emoji;
        this.resultTitleEl.textContent = picked.title;
        this.resultDescEl.textContent = picked.desc;
        this.resultRedeemBtn.classList.remove("hidden");
      } else if (this.mode === "comfort") {
        const idx = Math.floor(Math.random() * COMFORT_CAPSULES.length);
        this.resultTagEl.textContent = `CAPSULE #${String(idx + 1).padStart(2, "0")} / 30 // 廖峰哄人胶囊`;
        this.resultEmojiEl.textContent = "💗";
        this.resultTitleEl.textContent = "专属情绪补给已送达";
        this.resultDescEl.textContent = COMFORT_CAPSULES[idx];
      } else {
        const picked = FOOD_CAPSULES[Math.floor(Math.random() * FOOD_CAPSULES.length)];
        this.resultTagEl.textContent = "DECISION // 今日吃喝已锁定";
        this.resultEmojiEl.textContent = picked.emoji;
        this.resultTitleEl.textContent = picked.title;
        this.resultDescEl.textContent = picked.desc;
      }

      this.resultCardEl.classList.remove("hidden");
      this.resultCardEl.classList.remove("pop-in");
      void this.resultCardEl.offsetWidth;
      this.resultCardEl.classList.add("pop-in");

      if (typeof this.onCelebrate === "function") {
        this.onCelebrate();
      }
    }

    renderGallery() {
      if (!this.galleryEl) return;
      const collected = this.getCollected() || [];
      if (this.galleryCountEl) {
        this.galleryCountEl.textContent = `${collected.length} / ${COUPONS.length}`;
      }
      this.galleryEl.innerHTML = "";

      COUPONS.forEach((c) => {
        const unlocked = collected.includes(c.id);
        const item = document.createElement("button");
        item.type = "button";
        item.className = `coupon-slot ${unlocked ? "unlocked" : "locked"}`;
        item.innerHTML = unlocked
          ? `
            <span class="cs-emoji">${c.emoji}</span>
            <span class="cs-name">${c.title}</span>
            <span class="cs-badge">点此兑现 💌</span>
          `
          : `
            <span class="cs-emoji">🔒</span>
            <span class="cs-name">神秘撑腰券 #0${c.id + 1}</span>
            <span class="cs-badge">扭蛋解锁</span>
          `;
        item.addEventListener("click", () => {
          if (!unlocked) {
            if (global.SoundEngine) global.SoundEngine.playKeyClick();
            this.mode = "coupons";
            document.querySelectorAll("#gacha-tabs .gacha-tab").forEach((t) => {
              t.classList.toggle("active", t.dataset.mode === "coupons");
            });
            this.spin();
            return;
          }
          if (global.SoundEngine) global.SoundEngine.playKeyClick();
          this.onOpenRedeem(c);
        });
        this.galleryEl.appendChild(item);
      });
    }
  }

  global.PinkGachaMachine = PinkGachaMachine;
})(window);
