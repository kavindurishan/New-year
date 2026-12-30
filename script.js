/* ============================================================
   Crimson & White Romance — Interactive Engine
   ============================================================ */

(() => {
  const cfg = window.SITE_CONFIG || SITE_CONFIG;

  // -------------------- DOM REFERENCES --------------------
  const welcomeView = document.getElementById("welcome-view");
  const revealView = document.getElementById("reveal-view");

  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const backToCoverBtn = document.getElementById("back-to-cover-btn");
  const welcomeChipsEl = document.getElementById("wc-chips");
  const acceptBouquetBtn = document.getElementById("accept-bouquet-btn");
  const bouquetAccepted = document.getElementById("bouquet-accepted");
  const bouquetFullscreen = document.getElementById("bouquet-fullscreen");
  const bouquetFsImg = document.getElementById("bouquet-fs-img");
  const bouquetFsClose = document.getElementById("bouquet-fs-close");
  const envelopeCard = document.getElementById("envelope-card");
  const letterPaper = document.getElementById("letter-paper");
  const heartFireworkBtn = document.getElementById("heart-firework-btn");
  const promisesGrid = document.getElementById("promises-grid");
  const photoGallery = document.getElementById("photo-gallery");
  const gallerySection = document.getElementById("gallery-section");
  const toastEl = document.getElementById("toast");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  // -------------------- STATE --------------------
  let isCelebrationMode = false;
  let autoFireworkTimer = null;
  let toastTimeout = null;
  let galleryItems = [];
  let currentLightboxIndex = 0;

  // -------------------- PHOTO HELPER WITH FALLBACK --------------------
  function bindImageWithFallback(imgEl, containerEl, src, altText) {
    imgEl.alt = altText;
    imgEl.onerror = () => {
      containerEl.innerHTML = `
        <div class="photo-placeholder">
          <div class="photo-placeholder-icon" aria-hidden="true">♥</div>
          <div class="photo-placeholder-hint">Add photo:<br>${escapeHtml(src)}</div>
        </div>
      `;
    };
    imgEl.src = src;
  }

  function showLightboxAt(index) {
    if (!galleryItems.length) return;
    currentLightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentLightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || "Our Memory";
    lightboxCaption.textContent = item.caption || "";
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${galleryItems.length}`;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });

  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(currentLightboxIndex - 1);
  });

  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    showLightboxAt(currentLightboxIndex + 1);
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  let touchStartX = 0;
  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  lightbox.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) {
      showLightboxAt(currentLightboxIndex + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bouquetFullscreen && !bouquetFullscreen.hidden) {
      bouquetFullscreen.hidden = true;
      return;
    }
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxAt(currentLightboxIndex - 1);
    if (e.key === "ArrowRight") showLightboxAt(currentLightboxIndex + 1);
  });

  // -------------------- HYDRATE TEXT & PHOTOS FROM CONFIG --------------------
  function hydrateContent() {
    document.title = `Happy New Year 2027, ${cfg.gfName} ❤️`;

    document.getElementById("wc-badge").textContent = cfg.welcome.badge;
    document.getElementById("wc-headline").textContent = cfg.welcome.headline;
    document.getElementById("wc-name").textContent = cfg.gfName;
    document.getElementById("wc-subtitle").textContent = cfg.welcome.subtitle;
    document.getElementById("wc-btn-text").textContent = cfg.welcome.buttonText;

    welcomeChipsEl.innerHTML = "";
    (cfg.welcome.highlights || []).forEach((chip) => {
      const span = document.createElement("span");
      span.className = "welcome-chip";
      span.innerHTML = `<span aria-hidden="true">${escapeHtml(chip.icon)}</span><span>${escapeHtml(chip.label)}</span>`;
      welcomeChipsEl.appendChild(span);
    });

    document.getElementById("rev-badge").textContent = cfg.reveal.badge;
    document.getElementById("rev-title").textContent = cfg.reveal.title;
    document.getElementById("rev-year").textContent = cfg.reveal.year;
    document.getElementById("rev-subtitle").textContent = cfg.reveal.subtitle;
    document.getElementById("rev-name").textContent = cfg.gfName;
    document.getElementById("rev-envelope-prompt").textContent = cfg.reveal.envelopePrompt;

    // Couple Duo Portraits (both Countdown & Reveal)
    const photos = cfg.photos || {};
    const herPhoto = photos.herPhoto || "images/her.jpg";
    const yourPhoto = photos.yourPhoto || "images/me.jpg";
    const herCaption = photos.herCaption || cfg.gfName;
    const yourCaption = photos.yourCaption || cfg.yourName;

    document.getElementById("cd-her-caption").textContent = herCaption;
    document.getElementById("cd-your-caption").textContent = yourCaption;
    document.getElementById("rev-her-caption").textContent = herCaption;
    document.getElementById("rev-your-caption").textContent = yourCaption;

    bindImageWithFallback(
      document.getElementById("cd-her-img"),
      document.getElementById("cd-her-frame"),
      herPhoto,
      herCaption
    );
    bindImageWithFallback(
      document.getElementById("cd-your-img"),
      document.getElementById("cd-your-frame"),
      yourPhoto,
      yourCaption
    );
    bindImageWithFallback(
      document.getElementById("rev-her-img"),
      document.getElementById("rev-her-frame"),
      herPhoto,
      herCaption
    );
    bindImageWithFallback(
      document.getElementById("rev-your-img"),
      document.getElementById("rev-your-frame"),
      yourPhoto,
      yourCaption
    );

    // Polaroid Photo Gallery
    if (photos.gallery && photos.gallery.length > 0) {
      galleryItems = photos.gallery;
      document.getElementById("gallery-eyebrow").textContent =
        photos.galleryEyebrow || "Our Memories";
      document.getElementById("gallery-heading").textContent =
        photos.galleryHeading || "Our Favorite Moments";
      photoGallery.innerHTML = "";

      photos.gallery.forEach((item, index) => {
        const card = document.createElement("figure");
        card.className = "polaroid-card";

        const tape = document.createElement("div");
        tape.className = "polaroid-tape";
        tape.setAttribute("aria-hidden", "true");

        const wrap = document.createElement("div");
        wrap.className = "polaroid-img-wrap";

        const img = document.createElement("img");
        img.loading = "lazy";
        let loaded = false;
        img.onload = () => {
          loaded = true;
        };
        wrap.appendChild(img);
        bindImageWithFallback(img, wrap, item.src, item.caption || "Our Memory");

        const meta = document.createElement("figcaption");
        meta.className = "polaroid-meta";
        meta.innerHTML = `
          <span class="polaroid-caption">${escapeHtml(item.caption || "")}</span>
          ${item.date ? `<span class="polaroid-date">${escapeHtml(item.date)}</span>` : ""}
        `;

        card.appendChild(tape);
        card.appendChild(wrap);
        card.appendChild(meta);

        card.addEventListener("click", (e) => {
          e.stopPropagation();
          if (loaded) {
            showLightboxAt(index);
          } else {
            const rect = card.getBoundingClientRect();
            createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24, true);
            showToast(`Drop your photo at ${item.src} ❤️`);
          }
        });

        photoGallery.appendChild(card);
      });
    } else if (gallerySection) {
      gallerySection.hidden = true;
    }

    // Rose Bouquet Gift
    if (cfg.bouquet) {
      document.getElementById("bq-eyebrow").textContent = cfg.bouquet.eyebrow;
      document.getElementById("bq-heading").textContent = cfg.bouquet.heading;
      document.getElementById("bq-img").src = cfg.bouquet.image;
      if (bouquetFsImg) bouquetFsImg.src = cfg.bouquet.image;
      document.getElementById("bq-subtitle").textContent = cfg.bouquet.subtitle;
      document.getElementById("bq-btn-text").textContent = cfg.bouquet.buttonText;
      document.getElementById("bq-acc-title").textContent = cfg.bouquet.acceptedTitle;
      document.getElementById("bq-acc-msg").textContent = cfg.bouquet.acceptedMessage;
    }

    // Love Letter
    document.getElementById("letter-greeting").textContent = cfg.reveal.letterGreeting;
    const letterBody = document.getElementById("letter-body");
    letterBody.innerHTML = "";
    cfg.reveal.letterParagraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      letterBody.appendChild(p);
    });
    document.getElementById("letter-signoff").textContent = cfg.reveal.letterSignOff;
    document.getElementById("letter-signature").textContent = cfg.yourName;

    // Render Promises
    promisesGrid.innerHTML = "";
    cfg.promises.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "promise-card";
      card.innerHTML = `
        <div class="promise-closed">
          <div class="promise-star" aria-hidden="true">♥</div>
          <div class="promise-label">${escapeHtml(item.label)}</div>
          <div class="promise-tap">Tap to reveal</div>
        </div>
        <div class="promise-content">
          <div class="promise-title">${escapeHtml(item.title)}</div>
          <p class="promise-text">${escapeHtml(item.text)}</p>
        </div>
      `;
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!card.classList.contains("opened")) {
          card.classList.add("opened");
          const rect = card.getBoundingClientRect();
          createBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, false);
        }
      });
      promisesGrid.appendChild(card);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2800);
  }

  // -------------------- MODE SWITCHING --------------------
  function enterCelebrationMode() {
    if (isCelebrationMode) return;
    isCelebrationMode = true;

    welcomeView.hidden = true;
    welcomeView.classList.remove("active");
    revealView.hidden = false;
    revealView.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    launchVolley();
    startAutoFireworks();
  }

  function resetRevealState() {
    // Reset rose bouquet gift
    if (acceptBouquetBtn && bouquetAccepted) {
      acceptBouquetBtn.style.display = "";
      bouquetAccepted.hidden = true;
    }
    if (bouquetFullscreen) {
      bouquetFullscreen.hidden = true;
    }

    // Re-seal the love letter card
    envelopeCard.style.display = "";
    envelopeCard.setAttribute("aria-expanded", "false");
    letterPaper.hidden = true;

    // Close all revealed promise cards
    promisesGrid.querySelectorAll(".promise-card.opened").forEach((card) => {
      card.classList.remove("opened");
    });

    // Close photo lightbox if open
    closeLightbox();
  }

  function enterWelcomeMode() {
    isCelebrationMode = false;
    revealView.hidden = true;
    revealView.classList.remove("active");
    welcomeView.hidden = false;
    welcomeView.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });

    resetRevealState();
    stopAutoFireworks();
  }

  // -------------------- UI INTERACTIONS --------------------
  openSurpriseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const rect = openSurpriseBtn.getBoundingClientRect();
    createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    enterCelebrationMode();
  });

  backToCoverBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    enterWelcomeMode();
  });

  if (acceptBouquetBtn) {
    acceptBouquetBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = acceptBouquetBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      createHeartBurst(cx, cy - 60);
      setTimeout(() => createBurst(cx - 80, cy - 110, 36, false), 180);
      setTimeout(() => createBurst(cx + 80, cy - 110, 36, false), 320);

      acceptBouquetBtn.style.display = "none";
      bouquetAccepted.hidden = false;

      if (bouquetFullscreen) {
        bouquetFullscreen.hidden = false;
      }
    });
  }

  if (bouquetFullscreen) {
    bouquetFullscreen.addEventListener("click", (e) => {
      e.stopPropagation();
      bouquetFullscreen.hidden = true;
      showToast("Roses for my Baba! 🌹❤️");
    });
  }

  if (bouquetFsClose) {
    bouquetFsClose.addEventListener("click", (e) => {
      e.stopPropagation();
      bouquetFullscreen.hidden = true;
      showToast("Roses for my Baba! 🌹❤️");
    });
  }

  envelopeCard.addEventListener("click", (e) => {
    e.stopPropagation();
    const rect = envelopeCard.getBoundingClientRect();
    createHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    envelopeCard.setAttribute("aria-expanded", "true");
    envelopeCard.style.display = "none";
    letterPaper.hidden = false;
  });

  heartFireworkBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const cx = window.innerWidth * (0.28 + Math.random() * 0.44);
    const cy = window.innerHeight * (0.22 + Math.random() * 0.25);
    createHeartBurst(cx, cy);
    setTimeout(() => {
      createBurst(window.innerWidth * (0.2 + Math.random() * 0.6), window.innerHeight * 0.3, 45, false);
    }, 240);
  });

  // ============================================================
  // ❤️ FLOATING HEARTS, ROSE PETALS & RED/WHITE FIREWORKS ❤️
  // ============================================================

  const canvas = document.getElementById("sky-canvas");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;

  const floaters = [];
  const rockets = [];
  const particles = [];

  const PALETTE = [
    "#c81d38", // crimson red
    "#e63950", // vibrant ruby
    "#ff6b81", // soft coral rose
    "#9b1328", // deep wine red
    "#ff9eb1", // blush pink
    "#ffffff", // pure white sparkle
  ];

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initFloaters();
  }

  function initFloaters() {
    floaters.length = 0;
    const count = Math.min(Math.floor((width * height) / 28000), 36);
    for (let i = 0; i < count; i++) {
      floaters.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 8,
        vy: -(0.22 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.35,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.01 + Math.random() * 0.015,
        alpha: 0.14 + Math.random() * 0.22,
        isHeart: Math.random() < 0.65,
        color: Math.random() < 0.7 ? "#e63950" : "#c81d38",
      });
    }
  }

  function drawHeartShape(x, y, size) {
    ctx.beginPath();
    const topCurveHeight = size * 0.3;
    ctx.moveTo(x, y + topCurveHeight);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x - size / 2, y + (size + topCurveHeight) / 2, x, y + (size + topCurveHeight) / 1.25, x, y + size);
    ctx.bezierCurveTo(x, y + (size + topCurveHeight) / 1.25, x + size / 2, y + (size + topCurveHeight) / 2, x + size / 2, y + topCurveHeight);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
    ctx.closePath();
    ctx.fill();
  }

  function launchRocket(targetX, targetY) {
    const startX = targetX + (Math.random() - 0.5) * 90;
    rockets.push({
      x: startX,
      y: height + 10,
      tx: targetX,
      ty: targetY,
      vx: (targetX - startX) / 28,
      vy: (targetY - (height + 10)) / 28,
      color: PALETTE[Math.floor(Math.random() * 4)],
      trail: [],
      isHeart: Math.random() < 0.35,
    });
  }

  function createBurst(x, y, count = 48, soft = false) {
    const baseColor = PALETTE[Math.floor(Math.random() * 4)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = (soft ? 1.2 : 2.1) + Math.random() * (soft ? 2.4 : 4.0);
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.014,
        radius: 1.6 + Math.random() * 2.1,
        color: Math.random() < 0.65 ? baseColor : PALETTE[Math.floor(Math.random() * PALETTE.length)],
        gravity: soft ? 0.035 : 0.055,
        drag: 0.972,
        isHeart: Math.random() < 0.28,
      });
    }
  }

  function createHeartBurst(cx, cy) {
    const points = 56;
    const scale = Math.min(width, height) < 500 ? 0.22 : 0.3;
    for (let i = 0; i < points; i++) {
      const t = (Math.PI * 2 * i) / points;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      particles.push({
        x: cx,
        y: cy,
        vx: hx * scale + (Math.random() - 0.5) * 0.25,
        vy: hy * scale + (Math.random() - 0.5) * 0.25,
        alpha: 1,
        decay: 0.011 + Math.random() * 0.008,
        radius: 2.0 + Math.random() * 1.5,
        color: i % 4 === 0 ? "#ffffff" : i % 2 === 0 ? "#e63950" : "#c81d38",
        gravity: 0.026,
        drag: 0.964,
        isHeart: i % 3 === 0,
      });
    }
  }

  function launchVolley() {
    const spots = [0.22, 0.5, 0.78, 0.35, 0.65];
    spots.forEach((ratio, idx) => {
      setTimeout(() => {
        launchRocket(width * ratio, height * (0.18 + Math.random() * 0.24));
      }, idx * 320);
    });
    setTimeout(() => {
      createHeartBurst(width * 0.5, height * 0.26);
    }, 1150);
  }

  function startAutoFireworks() {
    stopAutoFireworks();
    autoFireworkTimer = setInterval(() => {
      if (document.hidden) return;
      const tx = width * (0.15 + Math.random() * 0.7);
      const ty = height * (0.14 + Math.random() * 0.32);
      launchRocket(tx, ty);
    }, 1900);
  }

  function stopAutoFireworks() {
    if (autoFireworkTimer) {
      clearInterval(autoFireworkTimer);
      autoFireworkTimer = null;
    }
  }

  // Tap anywhere for red & white heart bursts!
  document.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, .letter-paper, .polaroid-card, .lightbox")) return;
    if (isCelebrationMode) {
      if (Math.random() < 0.35) {
        createHeartBurst(e.clientX, e.clientY);
      } else {
        createBurst(e.clientX, e.clientY, 44, false);
      }
    } else {
      createBurst(e.clientX, e.clientY, 20, true);
    }
  });

  // Main Animation Loop (clean transparent canvas over Red & White background)
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw gently floating translucent hearts & rose petals
    for (let i = 0; i < floaters.length; i++) {
      const f = floaters[i];
      f.swayPhase += f.swaySpeed;
      f.x += f.vx + Math.sin(f.swayPhase) * 0.28;
      f.y += f.vy;

      if (f.y < -20) {
        f.y = height + 20;
        f.x = Math.random() * width;
      }
      if (f.x < -20) f.x = width + 20;
      if (f.x > width + 20) f.x = -20;

      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.color;
      if (f.isHeart) {
        drawHeartShape(f.x, f.y, f.size);
      } else {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Update & draw rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 8) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;

      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        const ratio = t / r.trail.length;
        ctx.globalAlpha = ratio * 0.65;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.2 * ratio, 0, Math.PI * 2);
        ctx.fillStyle = r.color;
        ctx.fill();
      }

      if (r.y <= r.ty) {
        if (r.isHeart) {
          createHeartBurst(r.x, r.y);
        } else {
          createBurst(r.x, r.y, 50, false);
        }
        rockets.splice(i, 1);
      }
    }

    // Update & draw firework particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      if (p.isHeart) {
        drawHeartShape(p.x, p.y, p.radius * 3.2);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        if (p.color === "#ffffff") {
          ctx.strokeStyle = "rgba(200, 29, 56, 0.35)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  // -------------------- INIT --------------------
  hydrateContent();
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  requestAnimationFrame(animate);
})();
