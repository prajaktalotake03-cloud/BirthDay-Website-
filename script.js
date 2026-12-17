/**
 * ============================================================================
 *  A LOVE STORY WRITTEN IN THE STARS ❤️ — Interactive Application Controller
 * ============================================================================
 */
(() => {
  "use strict";

  const cfg = window.BIRTHDAY_CONFIG || {};
  const msgs = cfg.personalMessages || {};

  const SCENE_TITLES = [
    "Prologue",
    "Birthday Reveal",
    "Our Memories",
    "Love Letter",
    "My Special Poem",
    "10 Reasons",
    "Secret Surprise"
  ];

  const TOTAL_SCENES = 7;

  const state = {
    currentScene: 1,
    musicStartedByUser: false,
    musicPlaying: false,
    musicMuted: false,
    userPausedMusic: false,
    lightboxIndex: 0,
    lightboxOpen: false,
    letterOpened: false,
    typingTimer: null,
    poemTimers: [],
    giftOpened: false
  };

  // DOM References
  const el = {
    loader: document.getElementById("loader"),
    starCanvas: document.getElementById("starfield-canvas"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    bgMusic: document.getElementById("bg-music"),
    musicToggleBtn: document.getElementById("music-toggle-btn"),
    musicMuteBtn: document.getElementById("music-mute-btn"),
    musicStatusLabel: document.getElementById("music-status-label"),
    musicEq: document.getElementById("music-eq"),
    iconPlay: document.getElementById("icon-play"),
    iconPause: document.getElementById("icon-pause"),
    iconVolOn: document.getElementById("icon-vol-on"),
    iconVolOff: document.getElementById("icon-vol-off"),
    hudHomeBtn: document.getElementById("hud-home-btn"),
    hudDateBadge: document.getElementById("hud-date-badge"),
    progressFill: document.getElementById("progress-fill"),
    progressDots: document.querySelectorAll(".progress-dot"),
    sceneCounter: document.getElementById("scene-counter"),
    navSceneTitle: document.getElementById("nav-scene-title"),
    prevSceneBtn: document.getElementById("prev-scene-btn"),
    nextSceneBtn: document.getElementById("next-scene-btn"),
    scrollTopBtn: document.getElementById("scroll-top-btn"),
    scenes: document.querySelectorAll(".scene"),
    secretHeartsLayer: document.getElementById("secret-hearts-layer"),
    secretToast: document.getElementById("secret-toast"),
    secretToastText: document.getElementById("secret-toast-text"),
    secretToastClose: document.getElementById("secret-toast-close"),

    // Scene 1
    introLine1: document.getElementById("intro-line-1"),
    introLine2: document.getElementById("intro-line-2"),
    introLine3: document.getElementById("intro-line-3"),
    enterUniverseBtn: document.getElementById("enter-universe-btn"),

    // Scene 2
    balloonsContainer: document.getElementById("balloons-container"),
    birthdaySubtitle: document.getElementById("birthday-subtitle"),
    birthdayHeadline: document.getElementById("birthday-headline"),
    candles: document.querySelectorAll(".candle"),
    makeWishBtn: document.getElementById("make-wish-btn"),
    relightCandlesBtn: document.getElementById("relight-candles-btn"),
    wishMessage: document.getElementById("wish-message"),

    // Scene 3
    galleryGrid: document.getElementById("gallery-grid"),
    lightbox: document.getElementById("lightbox"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxDesc: document.getElementById("lightbox-desc"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxCounter: document.getElementById("lightbox-counter"),

    // Scene 4
    envelopeWrapper: document.getElementById("envelope-wrapper"),
    waxSealBtn: document.getElementById("wax-seal-btn"),
    openLetterBtn: document.getElementById("open-letter-btn"),
    replayLetterBtn: document.getElementById("replay-letter-btn"),
    sealLetterBtn: document.getElementById("seal-letter-btn"),
    letterTypedText: document.getElementById("letter-typed-text"),
    typingCursor: document.getElementById("typing-cursor"),

    // Scene 5
    poemPetals: document.getElementById("poem-petals"),
    poemHeading: document.getElementById("poem-heading"),
    poemContainer: document.getElementById("poem-container"),
    replayPoemBtn: document.getElementById("replay-poem-btn"),

    // Scene 6
    reasonsGrid: document.getElementById("reasons-grid"),
    reasonsCounter: document.getElementById("reasons-counter"),
    revealAllReasonsBtn: document.getElementById("reveal-all-reasons-btn"),
    resetReasonsBtn: document.getElementById("reset-reasons-btn"),

    // Scene 7
    giftStage: document.getElementById("gift-stage"),
    giftBoxBtn: document.getElementById("gift-box-btn"),
    giftBox: document.getElementById("gift-box"),
    finalRevealStage: document.getElementById("final-reveal-stage"),
    finalMessageText: document.getElementById("final-message-text"),
    replayStoryBtn: document.getElementById("replay-story-btn")
  };

  /* ========================================================================
     1. PERSONALIZATION HYDRATION
     ======================================================================== */
  function hydrateConfig() {
    const boyfriendName = cfg.boyfriendName || "My Love";
    const yourName = cfg.yourName || "Yours Forever";

    if (el.hudDateBadge) {
      el.hudDateBadge.textContent = cfg.birthdayDate || "Special Day";
    }

    if (el.introLine1 && msgs.introLine1) el.introLine1.textContent = msgs.introLine1;
    if (el.introLine2 && msgs.introLine2) el.introLine2.textContent = msgs.introLine2;
    if (el.introLine3 && msgs.introLine3) el.introLine3.textContent = msgs.introLine3;

    if (el.birthdaySubtitle && msgs.birthdaySubtitle) {
      el.birthdaySubtitle.textContent = msgs.birthdaySubtitle;
    }

    if (el.birthdayHeadline) {
      el.birthdayHeadline.innerHTML = `HAPPY BIRTHDAY <span class="highlight-name">${escapeHTML(boyfriendName.toUpperCase())}</span> ❤️`;
    }

    if (el.poemHeading && cfg.poemHeading) {
      el.poemHeading.textContent = cfg.poemHeading;
    }

    if (el.finalMessageText) {
      const rawFinal = msgs.finalMessage || "Happy Birthday, My Love! ❤️\n\nForever yours,\n[YOUR NAME]";
      el.finalMessageText.textContent = rawFinal.replace(/\[YOUR NAME\]/gi, yourName);
    }

    if (el.bgMusic && cfg.musicFile) {
      el.bgMusic.src = cfg.musicFile;
      el.bgMusic.volume = 0.55;
    }
    if (el.musicToggleBtn && cfg.musicTitle) {
      el.musicToggleBtn.title = `Play / Pause: ${cfg.musicTitle}`;
    }
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /* ========================================================================
     2. STARFIELD & SHOOTING STARS CANVAS
     ======================================================================== */
  function initStarfield() {
    const canvas = el.starCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(180, Math.floor((width * height) / 8500));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.35,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.015 + 0.004,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.72 ? "#C9A06A" : "#F5EDEB"
    }));

    let shootingStar = null;

    function spawnShootingStar() {
      shootingStar = {
        x: Math.random() * width * 0.7,
        y: Math.random() * height * 0.35,
        vx: 7 + Math.random() * 4,
        vy: 3 + Math.random() * 2.5,
        len: 85,
        alpha: 1
      };
    }

    setInterval(() => {
      if (!shootingStar && Math.random() > 0.35) {
        spawnShootingStar();
      }
    }, 5200);

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        s.phase += s.speed;
        const a = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shootingStar) {
        ctx.save();
        ctx.globalAlpha = shootingStar.alpha;
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.len,
          shootingStar.y - shootingStar.len * 0.45
        );
        grad.addColorStop(0, "#F5EDEB");
        grad.addColorStop(0.4, "#C9A06A");
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(shootingStar.x - shootingStar.len, shootingStar.y - shootingStar.len * 0.45);
        ctx.stroke();
        ctx.restore();

        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.alpha -= 0.018;
        if (shootingStar.alpha <= 0 || shootingStar.x > width + 100) {
          shootingStar = null;
        }
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    draw();
  }

  /* ========================================================================
     3. CONFETTI & FLOATING HEARTS ENGINE
     ======================================================================== */
  const confettiPieces = [];
  let confettiAnimating = false;

  function launchConfetti(count = 110) {
    const canvas = el.confettiCanvas;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#C9A06A", "#F5EDEB", "#800020", "#ff5c7c", "#e4c596"];
    for (let i = 0; i < count; i++) {
      confettiPieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 2.5 + Math.random() * 4.5,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        color: palette[i % palette.length],
        alpha: 1
      });
    }

    if (!confettiAnimating) {
      confettiAnimating = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rot += p.vRot;
      if (p.y > canvas.height * 0.8) {
        p.alpha -= 0.025;
      }

      if (p.alpha <= 0 || p.y > canvas.height + 30) {
        confettiPieces.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      ctx.restore();
    }

    if (confettiPieces.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimating = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  function burstHearts(x, y, count = 8) {
    const hearts = ["❤️", "💖", "✨", "🌹"];
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "burst-heart";
      span.textContent = hearts[i % hearts.length];
      span.style.left = `${x}px`;
      span.style.top = `${y}px`;
      span.style.setProperty("--dx", `${(Math.random() - 0.5) * 140}px`);
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 1500);
    }
  }

  /* ========================================================================
     4. BACKGROUND MUSIC CONTROLS (USER-INTERACTION GATED)
     ======================================================================== */
  function updateMusicUI() {
    if (!el.musicToggleBtn) return;

    if (state.musicPlaying) {
      el.iconPlay.classList.add("hidden");
      el.iconPause.classList.remove("hidden");
      el.musicStatusLabel.textContent = cfg.musicTitle || "Pause";
      el.musicEq.classList.add("playing");
    } else {
      el.iconPlay.classList.remove("hidden");
      el.iconPause.classList.add("hidden");
      el.musicStatusLabel.textContent = cfg.musicTitle ? `Play: ${cfg.musicTitle}` : "Play Music";
      el.musicEq.classList.remove("playing");
    }

    if (state.musicMuted) {
      el.iconVolOn.classList.add("hidden");
      el.iconVolOff.classList.remove("hidden");
    } else {
      el.iconVolOn.classList.remove("hidden");
      el.iconVolOff.classList.add("hidden");
    }
  }

  async function startMusic() {
    if (!el.bgMusic) return;
    try {
      await el.bgMusic.play();
      state.musicStartedByUser = true;
      state.musicPlaying = true;
      state.userPausedMusic = false;
      updateMusicUI();
    } catch (_) {
      // Browser blocked or audio unavailable; fail gracefully without crashing
      state.musicPlaying = false;
      updateMusicUI();
    }
  }

  function toggleMusic() {
    if (!el.bgMusic) return;
    if (state.musicPlaying) {
      el.bgMusic.pause();
      state.musicPlaying = false;
      state.userPausedMusic = true;
      updateMusicUI();
    } else {
      startMusic();
    }
  }

  function toggleMute() {
    if (!el.bgMusic) return;
    state.musicMuted = !state.musicMuted;
    el.bgMusic.muted = state.musicMuted;
    updateMusicUI();
  }

  /* ========================================================================
     5. SCENE NAVIGATION, PROGRESS BAR & SCROLL-TO-TOP
     ======================================================================== */
  function goToScene(num) {
    const target = Math.max(1, Math.min(TOTAL_SCENES, num));
    if (target === state.currentScene && document.getElementById(`scene-${target}`).classList.contains("active")) {
      return;
    }

    state.currentScene = target;

    el.scenes.forEach((sec) => {
      const sNum = Number(sec.dataset.scene);
      if (sNum === target) {
        sec.classList.add("active");
        sec.scrollTop = 0;
        if (window.gsap) {
          window.gsap.fromTo(
            sec.querySelector(".scene-inner"),
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.75, ease: "power3.out", clearProps: "transform" }
          );
        }
      } else {
        sec.classList.remove("active");
      }
    });

    // Update Progress Bar & Dots
    const pct = ((target - 1) / (TOTAL_SCENES - 1)) * 100;
    if (el.progressFill) el.progressFill.style.width = `${pct}%`;

    el.progressDots.forEach((dot) => {
      const dNum = Number(dot.dataset.goto);
      dot.classList.toggle("active", dNum === target);
      dot.classList.toggle("completed", dNum < target);
    });

    if (el.sceneCounter) el.sceneCounter.textContent = `Scene ${target} of ${TOTAL_SCENES}`;
    if (el.navSceneTitle) el.navSceneTitle.textContent = SCENE_TITLES[target - 1] || "";

    if (el.prevSceneBtn) el.prevSceneBtn.disabled = target === 1;
    if (el.nextSceneBtn) el.nextSceneBtn.disabled = target === TOTAL_SCENES;

    updateScrollTopVisibility();

    // Trigger scene-specific entrance animations
    if (target === 5) {
      playPoemAnimation();
    }
  }

  function updateScrollTopVisibility() {
    const activeScene = document.querySelector(".scene.active");
    if (!activeScene || !el.scrollTopBtn) return;
    el.scrollTopBtn.classList.toggle("hidden", activeScene.scrollTop < 120);
  }

  /* ========================================================================
     6. HIDDEN CLICKABLE HEART MESSAGES
     ======================================================================== */
  let toastTimeout = null;

  function initSecretHearts() {
    const notes = msgs.secretHearts || [];
    if (!el.secretHeartsLayer || notes.length === 0) return;

    const positions = [
      { top: "20%", left: "6%" },
      { top: "74%", left: "8%" },
      { top: "24%", right: "6%" },
      { top: "72%", right: "7%" },
      { bottom: "16%", left: "18%" }
    ];

    notes.forEach((note, idx) => {
      const pos = positions[idx % positions.length];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "secret-heart-btn";
      btn.setAttribute("aria-label", `Hidden love note ${idx + 1}`);
      btn.title = "Tap for a hidden love note ❤️";
      btn.textContent = "❤";
      btn.style.animationDelay = `${idx * 0.9}s`;
      Object.entries(pos).forEach(([k, v]) => {
        btn.style[k] = v;
      });

      btn.addEventListener("click", (e) => {
        btn.classList.add("discovered");
        burstHearts(e.clientX, e.clientY, 6);
        showSecretToast(note);
      });

      el.secretHeartsLayer.appendChild(btn);
    });
  }

  function showSecretToast(message) {
    if (!el.secretToast || !el.secretToastText) return;
    el.secretToastText.textContent = message;
    el.secretToast.classList.add("visible");
    el.secretToast.setAttribute("aria-hidden", "false");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(hideSecretToast, 5500);
  }

  function hideSecretToast() {
    if (!el.secretToast) return;
    el.secretToast.classList.remove("visible");
    el.secretToast.setAttribute("aria-hidden", "true");
  }

  /* ========================================================================
     7. SCENE 1: CINEMATIC INTRO
     ======================================================================== */
  function animateScene1Intro() {
    if (!window.gsap) return;
    window.gsap.fromTo(
      [el.introLine1, el.introLine2, el.introLine3, ".intro-cta-wrap"],
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 1.0, stagger: 0.45, ease: "power2.out", delay: 0.35 }
    );
  }

  /* ========================================================================
     8. SCENE 2: BIRTHDAY REVEAL, BALLOONS & CANDLES
     ======================================================================== */
  function initBalloons() {
    if (!el.balloonsContainer) return;
    const colors = [
      "radial-gradient(circle at 30% 30%, #ff758f, #800020)",
      "radial-gradient(circle at 30% 30%, #f3d5a5, #C9A06A)",
      "radial-gradient(circle at 30% 30%, #9b2242, #4A071B)"
    ];

    for (let i = 0; i < 12; i++) {
      const b = document.createElement("div");
      b.className = "balloon";
      b.style.left = `${5 + ((i * 8.2) % 90)}%`;
      b.style.background = colors[i % colors.length];
      b.style.animationDuration = `${11 + (i % 5) * 2.6}s`;
      b.style.animationDelay = `${(i % 6) * 1.3}s`;
      el.balloonsContainer.appendChild(b);
    }
  }

  function blowCandle(candle) {
    if (!candle.classList.contains("lit")) return;
    candle.classList.remove("lit");
    candle.classList.add("blowing");
    candle.setAttribute("aria-label", `Candle ${Number(candle.dataset.candle) + 1}, blown out. Click to relight`);
    setTimeout(() => candle.classList.remove("blowing"), 1100);
  }

  function lightCandle(candle) {
    candle.classList.add("lit");
    candle.setAttribute("aria-label", `Candle ${Number(candle.dataset.candle) + 1}, lit. Click to blow out`);
  }

  function checkAllCandlesOut() {
    const anyLit = Array.from(el.candles).some((c) => c.classList.contains("lit"));
    if (!anyLit) {
      el.relightCandlesBtn.classList.remove("hidden");
    }
  }

  function triggerMakeAWish() {
    const candlesArr = Array.from(el.candles);
    candlesArr.forEach((c, idx) => {
      setTimeout(() => blowCandle(c), idx * 95);
    });

    setTimeout(() => {
      launchConfetti(130);
      const cakeRect = document.getElementById("birthday-cake").getBoundingClientRect();
      burstHearts(cakeRect.left + cakeRect.width / 2, cakeRect.top + 40, 12);

      el.wishMessage.textContent =
        msgs.birthdayWishGranted || "May all your wishes come true! Happy Birthday ❤️";
      el.wishMessage.classList.remove("hidden");
      el.relightCandlesBtn.classList.remove("hidden");
    }, candlesArr.length * 95 + 180);
  }

  function relightAllCandles() {
    el.candles.forEach((c) => lightCandle(c));
    el.wishMessage.classList.add("hidden");
    el.relightCandlesBtn.classList.add("hidden");
  }

  /* ========================================================================
     9. SCENE 3: OUR MEMORIES GALLERY & LIGHTBOX
     ======================================================================== */
  function getGalleryItems() {
    const photos = cfg.memoryPhotos || [];
    const captions = cfg.photoCaptions || [];
    return photos.map((src, i) => {
      const cap = captions[i] || {};
      return {
        src,
        title: cap.title || `Memory #${i + 1}`,
        caption: cap.caption || "A cherished moment together.",
        date: cap.date || ""
      };
    });
  }

  function initGallery() {
    if (!el.galleryGrid) return;
    const items = getGalleryItems();
    el.galleryGrid.innerHTML = "";

    items.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "memory-card";
      card.setAttribute("aria-label", `View memory: ${item.title}`);

      card.innerHTML = `
        <div class="memory-thumb-wrap">
          <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.title)}" loading="lazy" />
          <span class="memory-zoom-pill">View Photo</span>
        </div>
        <div class="memory-body">
          ${item.date ? `<span class="memory-date">${escapeHTML(item.date)}</span>` : ""}
          <h3 class="memory-title">${escapeHTML(item.title)}</h3>
          <p class="memory-caption">${escapeHTML(item.caption)}</p>
        </div>
      `;

      card.addEventListener("click", () => openLightbox(idx));
      el.galleryGrid.appendChild(card);
    });
  }

  function openLightbox(index) {
    const items = getGalleryItems();
    if (items.length === 0) return;

    state.lightboxIndex = (index + items.length) % items.length;
    state.lightboxOpen = true;

    const item = items[state.lightboxIndex];
    el.lightboxImg.src = item.src;
    el.lightboxImg.alt = item.title;
    el.lightboxTitle.textContent = item.title;
    el.lightboxDesc.textContent = item.caption;
    el.lightboxDate.textContent = item.date;
    el.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${items.length}`;

    el.lightbox.classList.remove("hidden");
    el.lightboxClose.focus();
  }

  function closeLightbox() {
    state.lightboxOpen = false;
    el.lightbox.classList.add("hidden");
  }

  function stepLightbox(delta) {
    const items = getGalleryItems();
    if (items.length === 0) return;
    openLightbox(state.lightboxIndex + delta);
  }

  /* ========================================================================
     10. SCENE 4: LOVE LETTER & TYPING ANIMATION
     ======================================================================== */
  function clearLetterTyping() {
    if (state.typingTimer) {
      clearTimeout(state.typingTimer);
      state.typingTimer = null;
    }
  }

  function typeLetterText() {
    clearLetterTyping();
    const fullText = msgs.loveLetter || "";
    el.letterTypedText.textContent = "";
    el.typingCursor.classList.remove("hidden");

    let idx = 0;
    function step() {
      if (idx < fullText.length) {
        el.letterTypedText.textContent += fullText.charAt(idx);
        idx += 1;
        const ch = fullText.charAt(idx - 1);
        const delay = ch === "\n" ? 160 : ch === "." || ch === "," ? 85 : 26;
        state.typingTimer = setTimeout(step, delay);
      } else {
        el.typingCursor.classList.add("hidden");
      }
    }

    state.typingTimer = setTimeout(step, 550);
  }

  function openEnvelope() {
    if (!state.letterOpened) {
      state.letterOpened = true;
      el.envelopeWrapper.classList.add("opened");
      el.openLetterBtn.classList.add("hidden");
      el.replayLetterBtn.classList.remove("hidden");
      el.sealLetterBtn.classList.remove("hidden");
      typeLetterText();
    } else {
      typeLetterText();
    }
  }

  function closeEnvelope() {
    clearLetterTyping();
    state.letterOpened = false;
    el.envelopeWrapper.classList.remove("opened");
    el.letterTypedText.textContent = "";
    el.typingCursor.classList.add("hidden");
    el.openLetterBtn.classList.remove("hidden");
    el.replayLetterBtn.classList.add("hidden");
    el.sealLetterBtn.classList.add("hidden");
  }

  /* ========================================================================
     11. SCENE 5: SPECIAL POEM & FALLING ROSE PETALS
     ======================================================================== */
  function initRosePetals() {
    if (!el.poemPetals) return;
    for (let i = 0; i < 18; i++) {
      const petal = document.createElement("span");
      petal.className = "rose-petal";
      petal.style.left = `${(i * 5.7) % 100}%`;
      petal.style.animationDuration = `${8 + (i % 5) * 2.2}s`;
      petal.style.animationDelay = `${(i % 7) * 1.1}s`;
      petal.style.transform = `scale(${0.7 + (i % 4) * 0.2})`;
      el.poemPetals.appendChild(petal);
    }
  }

  function renderPoem() {
    if (!el.poemContainer) return;
    const stanzas = cfg.poem || [];
    el.poemContainer.innerHTML = "";

    stanzas.forEach((stanza) => {
      const stanzaEl = document.createElement("div");
      stanzaEl.className = "poem-stanza";
      stanza.forEach((line) => {
        const p = document.createElement("p");
        p.className = "poem-line";
        p.textContent = line;
        stanzaEl.appendChild(p);
      });
      el.poemContainer.appendChild(stanzaEl);
    });
  }

  function playPoemAnimation() {
    state.poemTimers.forEach((t) => clearTimeout(t));
    state.poemTimers = [];

    const lines = el.poemContainer.querySelectorAll(".poem-line");
    lines.forEach((line) => line.classList.remove("visible"));

    lines.forEach((line, idx) => {
      const timer = setTimeout(() => {
        line.classList.add("visible");
      }, 280 + idx * 520);
      state.poemTimers.push(timer);
    });
  }

  /* ========================================================================
     12. SCENE 6: 10 REASONS WHY I LOVE YOU
     ======================================================================== */
  function initReasons() {
    if (!el.reasonsGrid) return;
    const reasons = msgs.reasons || [];
    el.reasonsGrid.innerHTML = "";

    reasons.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "reason-card";
      card.setAttribute("aria-pressed", "false");
      card.innerHTML = `
        <div class="reason-card-inner">
          <div class="reason-face reason-front">
            <span class="reason-num">${String(idx + 1).padStart(2, "0")}</span>
            <span class="reason-front-label">Tap to Reveal</span>
            <span class="reason-heart-icon">♥</span>
          </div>
          <div class="reason-face reason-back">
            <span class="reason-text">${escapeHTML(item.text || "")}</span>
            ${item.whisper ? `<span class="reason-whisper">${escapeHTML(item.whisper)}</span>` : ""}
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        const nowFlipped = !card.classList.contains("flipped");
        card.classList.toggle("flipped", nowFlipped);
        card.setAttribute("aria-pressed", String(nowFlipped));
        if (nowFlipped) {
          const rect = card.getBoundingClientRect();
          burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
        }
        updateReasonsCounter();
      });

      el.reasonsGrid.appendChild(card);
    });

    updateReasonsCounter();
  }

  function updateReasonsCounter() {
    const cards = el.reasonsGrid.querySelectorAll(".reason-card");
    const revealed = el.reasonsGrid.querySelectorAll(".reason-card.flipped").length;
    if (el.reasonsCounter) {
      el.reasonsCounter.textContent = `${revealed} / ${cards.length} revealed`;
    }
  }

  function revealAllReasons() {
    const cards = el.reasonsGrid.querySelectorAll(".reason-card");
    cards.forEach((card, idx) => {
      setTimeout(() => {
        if (!card.classList.contains("flipped")) {
          card.classList.add("flipped");
          card.setAttribute("aria-pressed", "true");
          updateReasonsCounter();
        }
      }, idx * 80);
    });
    launchConfetti(60);
  }

  function resetAllReasons() {
    const cards = el.reasonsGrid.querySelectorAll(".reason-card");
    cards.forEach((card) => {
      card.classList.remove("flipped");
      card.setAttribute("aria-pressed", "false");
    });
    updateReasonsCounter();
  }

  /* ========================================================================
     13. SCENE 7: FINAL SECRET SURPRISE & STORY REPLAY
     ======================================================================== */
  function openGiftSurprise() {
    if (state.giftOpened) return;
    state.giftOpened = true;
    el.giftBox.classList.add("opening");

    const rect = el.giftBoxBtn.getBoundingClientRect();
    burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
    launchConfetti(160);

    setTimeout(() => {
      if (window.gsap) {
        window.gsap.to(el.giftStage, {
          scale: 1.15,
          opacity: 0,
          duration: 0.6,
          ease: "power2.in",
          onComplete: showFinalMessageStage
        });
      } else {
        showFinalMessageStage();
      }
    }, 650);
  }

  function showFinalMessageStage() {
    el.giftStage.classList.add("hidden");
    el.finalRevealStage.classList.remove("hidden");
    if (window.gsap) {
      window.gsap.fromTo(
        el.finalRevealStage,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.9, ease: "power3.out" }
      );
    }
    launchConfetti(120);
  }

  function replayEntireStory() {
    // Reset interactive states across scenes
    relightAllCandles();
    closeEnvelope();
    resetAllReasons();

    state.giftOpened = false;
    el.giftBox.classList.remove("opening");
    el.giftStage.classList.remove("hidden");
    el.giftStage.style.opacity = "";
    el.giftStage.style.transform = "";
    el.finalRevealStage.classList.add("hidden");

    goToScene(1);
    animateScene1Intro();
  }

  /* ========================================================================
     14. EVENT LISTENERS & BOOTSTRAP
     ======================================================================== */
  function bindEvents() {
    // Enter Universe
    el.enterUniverseBtn?.addEventListener("click", () => {
      if (!state.userPausedMusic && !state.musicPlaying) {
        startMusic();
      }
      goToScene(2);
    });

    // HUD & Scene Navigation
    el.hudHomeBtn?.addEventListener("click", () => goToScene(1));
    el.prevSceneBtn?.addEventListener("click", () => goToScene(state.currentScene - 1));
    el.nextSceneBtn?.addEventListener("click", () => goToScene(state.currentScene + 1));
    el.progressDots.forEach((dot) => {
      dot.addEventListener("click", () => goToScene(Number(dot.dataset.goto)));
    });

    // Music Controls
    el.musicToggleBtn?.addEventListener("click", toggleMusic);
    el.musicMuteBtn?.addEventListener("click", toggleMute);

    // Scroll to Top
    el.scenes.forEach((sec) => {
      sec.addEventListener("scroll", updateScrollTopVisibility);
    });
    el.scrollTopBtn?.addEventListener("click", () => {
      const activeScene = document.querySelector(".scene.active");
      activeScene?.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Secret Toast Close
    el.secretToastClose?.addEventListener("click", hideSecretToast);

    // Scene 2: Candles & Cake
    el.candles.forEach((candle) => {
      candle.addEventListener("click", () => {
        if (candle.classList.contains("lit")) {
          blowCandle(candle);
          checkAllCandlesOut();
        } else {
          lightCandle(candle);
        }
      });
    });
    el.makeWishBtn?.addEventListener("click", triggerMakeAWish);
    el.relightCandlesBtn?.addEventListener("click", relightAllCandles);

    // Scene 3: Lightbox
    el.lightboxClose?.addEventListener("click", closeLightbox);
    el.lightboxBackdrop?.addEventListener("click", closeLightbox);
    el.lightboxPrev?.addEventListener("click", () => stepLightbox(-1));
    el.lightboxNext?.addEventListener("click", () => stepLightbox(1));

    // Scene 4: Envelope & Letter
    el.openLetterBtn?.addEventListener("click", openEnvelope);
    el.waxSealBtn?.addEventListener("click", openEnvelope);
    el.replayLetterBtn?.addEventListener("click", openEnvelope);
    el.sealLetterBtn?.addEventListener("click", closeEnvelope);

    // Scene 5: Poem
    el.replayPoemBtn?.addEventListener("click", playPoemAnimation);

    // Scene 6: 10 Reasons
    el.revealAllReasonsBtn?.addEventListener("click", revealAllReasons);
    el.resetReasonsBtn?.addEventListener("click", resetAllReasons);

    // Scene 7: Gift Box & Replay
    el.giftBoxBtn?.addEventListener("click", openGiftSurprise);
    el.replayStoryBtn?.addEventListener("click", replayEntireStory);

    // Keyboard Navigation
    document.addEventListener("keydown", (e) => {
      if (state.lightboxOpen) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
        return;
      }

      if (e.key === "Escape") {
        hideSecretToast();
      } else if (e.key === "ArrowRight" && state.currentScene < TOTAL_SCENES) {
        goToScene(state.currentScene + 1);
      } else if (e.key === "ArrowLeft" && state.currentScene > 1) {
        goToScene(state.currentScene - 1);
      }
    });
  }

  function init() {
    hydrateConfig();
    initStarfield();
    initSecretHearts();
    initBalloons();
    initGallery();
    initRosePetals();
    renderPoem();
    initReasons();
    bindEvents();
    updateMusicUI();

    // Hide loader smoothly
    setTimeout(() => {
      el.loader?.classList.add("fade-out");
      animateScene1Intro();
    }, 700);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
