/* ==========================================================================
   Birthday Gift Website — Easy Configuration & Interactive Behavior
   ========================================================================== */

// 1. PERSONALIZE NAMES HERE (edit these two lines anytime)
const SITE_CONFIG = {
  sisterName: "Sister", // e.g. "Ananya"
  yourName: "",         // e.g. "Rahul" (leave empty for "With all my love")
  heroPhoto: "assets/photos/20251220_184932.jpg",
};

// 2. BIRTHDAY WISHES (edit, add, or reorder wishes here)
const WISHES = [
  "Happy Birthday! You make every ordinary day feel special.",
  "Thank you for always being my safe place and my loudest cheerleader.",
  "May this year bring you every bit of happiness you give to others.",
  "You're the best sister anyone could ask for. I'm so lucky to have you.",
  "Here's to more laughs, more adventures and more memories together.",
  "Whatever you dream of this year, I know you'll make it happen.",
  "Stay exactly the way you are, because the world needs more of you.",
  "Love you more than words can say. Happy Birthday!",
];

// 3. MEMORIES GALLERY (add or remove photo paths here; plain strings also work)
const MEMORIES = [
  {
    src: "assets/photos/IMG_20261026_165044.jpg",
    alt: "Two sisters smiling arm in arm outdoors under palm trees",
    shape: "tall",
    position: "center 20%",
  },
  {
    src: "assets/photos/1000074922-01.jpg",
    alt: "Smiling upward under a wide sky with soft clouds",
    shape: "wide",
    position: "center 48%",
  },
  {
    src: "assets/photos/20261108_211920.jpg",
    alt: "Warm candid smile indoors wearing glasses",
    shape: "square",
    position: "center 40%",
  },
  {
    src: "assets/photos/20261024_200008.jpg",
    alt: "Festive evening selfie with bright smiles and tilak",
    shape: "square",
    position: "center 26%",
  },
  {
    src: "assets/photos/IMG20230328002429.jpg",
    alt: "Celebration night smiling together beneath a white umbrella",
    shape: "wide",
    position: "center 32%",
  },
  {
    src: "assets/photos/20261026_170440.jpg",
    alt: "Family trio smiling together in golden afternoon light",
    shape: "tall",
    position: "center 24%",
  },
  {
    src: "assets/photos/20250602_201955.jpg",
    alt: "Sweet close selfie sharing a bright laugh together",
    shape: "tall",
    position: "center 34%",
  },
  {
    src: "assets/photos/IMG20220801180042.jpg",
    alt: "Carefree pose outdoors in a floral dress with mehndi",
    shape: "tall",
    position: "center 24%",
  },
  {
    src: "assets/photos/20261026_170315.jpg",
    alt: "Candid walk together at the fair in warm sunlight",
    shape: "square",
    position: "center 26%",
  },
  {
    src: "assets/photos/IMG_20261026_165540.jpg",
    alt: "Smiling side by side outside in front of home",
    shape: "square",
    position: "center 36%",
  },
];

/* ==========================================================================
   App Initialization
   ========================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.addEventListener("DOMContentLoaded", () => {
  applyPersonalization();
  initHeroSparkles();
  renderWishes();
  renderMemories();
  initRevealOnScroll();
  initLightbox();
  initConfetti();
});

function applyPersonalization() {
  const sister = SITE_CONFIG.sisterName.trim();
  const sender = SITE_CONFIG.yourName.trim();

  const heroPhoto = document.getElementById("heroPhoto");
  if (SITE_CONFIG.heroPhoto && heroPhoto) {
    heroPhoto.src = SITE_CONFIG.heroPhoto;
  }

  const finalHeading = document.getElementById("finalHeading");
  const finalBody = document.getElementById("finalBody");
  const finalSignoff = document.getElementById("finalSignoff");

  if (sister) {
    document.title = `Happy Birthday, ${sister}`;
    if (finalHeading) finalHeading.textContent = `Happy Birthday, ${sister}.`;
    if (finalBody) {
      finalBody.textContent =
        "Here's to you, today and always. Thank you for filling our lives with warmth, laughter, and love.";
    }
  } else {
    document.title = "Happy Birthday";
    if (finalHeading) finalHeading.textContent = "Happy Birthday.";
  }

  if (finalSignoff) {
    finalSignoff.textContent = sender ? `Love, ${sender}` : "With all my love";
  }
}

/* ==========================================================================
   Hero Sparkles (lightweight ambient shimmer)
   ========================================================================== */
function initHeroSparkles() {
  const container = document.getElementById("heroSparkles");
  if (!container || prefersReducedMotion.matches) return;

  const sparkleCount = 16;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < sparkleCount; i += 1) {
    const dot = document.createElement("span");
    dot.className = "sparkle";
    const size = 3 + (i % 4) * 1.5;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.left = `${6 + ((i * 37) % 88)}%`;
    dot.style.top = `${16 + ((i * 29) % 72)}%`;
    dot.style.setProperty("--dur", `${6.5 + (i % 5) * 1.4}s`);
    dot.style.setProperty("--delay", `${(i % 7) * -1.1}s`);
    dot.style.setProperty("--drift", `${((i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 5))}px`);
    dot.style.setProperty("--alpha", `${0.45 + (i % 3) * 0.18}`);
    fragment.appendChild(dot);
  }

  container.appendChild(fragment);
}

/* ==========================================================================
   Section 2: Wishes Carousel (Mobile) / Grid (Desktop)
   ========================================================================== */
function renderWishes() {
  const track = document.getElementById("wishesTrack");
  const dotsWrap = document.getElementById("wishesDots");
  if (!track || !dotsWrap) return;

  const cardsFrag = document.createDocumentFragment();
  const dotsFrag = document.createDocumentFragment();

  WISHES.forEach((wishText, index) => {
    const card = document.createElement("article");
    card.className = "wish-card";
    card.setAttribute("data-reveal", "");

    const quoteMark = document.createElement("span");
    quoteMark.className = "wish-quote-mark";
    quoteMark.setAttribute("aria-hidden", "true");
    quoteMark.textContent = "\u201C";

    const text = document.createElement("p");
    text.className = "wish-text";
    text.textContent = wishText;

    const footer = document.createElement("div");
    footer.className = "wish-footer";

    const label = document.createElement("span");
    label.textContent = "Birthday Wish";

    const counter = document.createElement("span");
    counter.className = "wish-index";
    counter.textContent = `${index + 1} / ${WISHES.length}`;

    footer.append(label, counter);
    card.append(quoteMark, text, footer);
    cardsFrag.appendChild(card);

    // Pagination dot for mobile carousel
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "wish-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Show wish ${index + 1}`);
    dot.setAttribute("aria-selected", index === 0 ? "true" : "false");
    dot.addEventListener("click", () => scrollToWish(index));
    dotsFrag.appendChild(dot);
  });

  track.appendChild(cardsFrag);
  dotsWrap.appendChild(dotsFrag);

  const dots = Array.from(dotsWrap.querySelectorAll(".wish-dot"));
  let scrollRaf = null;

  function scrollToWish(idx) {
    const targetCard = track.children[idx];
    if (!targetCard) return;
    track.scrollTo({
      left: targetCard.offsetLeft,
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
    updateActiveDot(idx);
  }

  function updateActiveDot(activeIdx) {
    dots.forEach((dot, i) => {
      dot.setAttribute("aria-selected", i === activeIdx ? "true" : "false");
    });
  }

  function getClosestWishIndex() {
    const scrollLeft = track.scrollLeft;
    let closestIdx = 0;
    let minDistance = Infinity;
    Array.from(track.children).forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - scrollLeft);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    });
    return closestIdx;
  }

  track.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        if (window.innerWidth >= 768) return;
        updateActiveDot(getClosestWishIndex());
      });
    },
    { passive: true }
  );

  // Keyboard support when carousel region is focused on mobile
  track.addEventListener("keydown", (event) => {
    if (window.innerWidth >= 768) return;
    const current = getClosestWishIndex();
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToWish(Math.min(WISHES.length - 1, current + 1));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToWish(Math.max(0, current - 1));
    }
  });
}

/* ==========================================================================
   Section 3: Memories Masonry Grid
   ========================================================================== */
const DEFAULT_SHAPES = ["tall", "wide", "square", "square", "wide", "tall", "tall", "tall", "square", "square"];

function normalizeMemories() {
  return MEMORIES.map((entry, idx) => {
    if (typeof entry === "string") {
      return {
        src: entry,
        alt: `Shared birthday memory ${idx + 1}`,
        shape: DEFAULT_SHAPES[idx % DEFAULT_SHAPES.length],
        position: "center 24%",
      };
    }
    return {
      src: entry.src,
      alt: entry.alt || `Shared birthday memory ${idx + 1}`,
      shape: entry.shape || DEFAULT_SHAPES[idx % DEFAULT_SHAPES.length],
      position: entry.position || "center 24%",
    };
  });
}

let normalizedMemories = [];

function renderMemories() {
  const grid = document.getElementById("memoriesGrid");
  if (!grid) return;

  normalizedMemories = normalizeMemories();
  const fragment = document.createDocumentFragment();

  normalizedMemories.forEach((item, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = `memory-tile tile-${item.shape}`;
    tile.setAttribute("data-reveal", "");
    tile.setAttribute("data-memory-index", String(index));
    tile.setAttribute("aria-label", `View memory ${index + 1}: ${item.alt}`);

    const img = document.createElement("img");
    img.className = "memory-img";
    img.src = item.src;
    img.alt = item.alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.style.objectPosition = item.position;

    const sheen = document.createElement("span");
    sheen.className = "memory-sheen";
    sheen.setAttribute("aria-hidden", "true");

    tile.append(img, sheen);
    fragment.appendChild(tile);
  });

  grid.appendChild(fragment);
}

/* ==========================================================================
   Scroll Fade-Up Reveal
   ========================================================================== */
function initRevealOnScroll() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Full-Screen Lightbox (Click, Swipe, Prev/Next, Escape)
   ========================================================================== */
function initLightbox() {
  const grid = document.getElementById("memoriesGrid");
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightboxImg");
  const altEl = document.getElementById("lightboxAlt");
  const counterEl = document.getElementById("lightboxCounter");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!grid || !lightbox || !imgEl || !closeBtn || !prevBtn || !nextBtn) return;

  let currentIndex = 0;
  let lastTrigger = null;
  let touchStartX = 0;
  let touchStartY = 0;

  function showSlide(index) {
    if (!normalizedMemories.length) return;
    currentIndex = (index + normalizedMemories.length) % normalizedMemories.length;
    const item = normalizedMemories[currentIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    if (altEl) altEl.textContent = item.alt;
    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} of ${normalizedMemories.length}`;
    }

    // Preload adjacent images for smoother swiping
    [-1, 1].forEach((offset) => {
      const adj =
        normalizedMemories[(currentIndex + offset + normalizedMemories.length) % normalizedMemories.length];
      if (adj) {
        const pre = new Image();
        pre.src = adj.src;
      }
    });
  }

  function openLightbox(index, triggerEl) {
    lastTrigger = triggerEl || document.activeElement;
    showSlide(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    imgEl.src = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  grid.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-memory-index]");
    if (!tile) return;
    const idx = Number(tile.getAttribute("data-memory-index"));
    openLightbox(idx, tile);
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-lightbox-close")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(currentIndex + 1);
    }
  });

  // Touch swipe navigation inside lightbox
  lightbox.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;

      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      } else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
        closeLightbox();
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   Section 4: Celebrate Confetti Burst (Multi-Wave Stars, Ribbons & Cannons)
   ========================================================================== */
function initConfetti() {
  const btn = document.getElementById("celebrateBtn");
  const canvas = document.getElementById("confettiCanvas");
  if (!btn || !canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const colors = ["#e8b86b", "#f4ce8c", "#fbf6f0", "#d98a7c", "#f0a96b", "#ffffff"];
  const shapes = ["rect", "star", "circle", "ribbon"];
  const cheerMessages = ["Happy Birthday!", "Make a wish!", "Cheers to you!"];
  let particles = [];
  let rafId = null;
  let celebrateCount = 0;
  let labelTimer = null;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });

  function spawnWave(originX, originY, baseAngle, spread, count, minSpeed, maxSpeed) {
    for (let i = 0; i < count; i += 1) {
      const angle = baseAngle + (Math.random() - 0.5) * spread;
      const speed = minSpeed + Math.random() * (maxSpeed - minSpeed);
      const shape = shapes[i % shapes.length];
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        w: shape === "ribbon" ? 4 + Math.random() * 3 : 6 + Math.random() * 6,
        h: shape === "ribbon" ? 13 + Math.random() * 8 : 4 + Math.random() * 5,
        r: 3 + Math.random() * 3.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.24,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.08 + Math.random() * 0.06,
        shape,
        color: colors[i % colors.length],
        alpha: 1,
        gravity: 0.2 + Math.random() * 0.09,
        drag: 0.985,
      });
    }
  }

  function drawStar(cx, cy, spikes, outerR, innerR) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i += 1) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fill();
  }

  function launchBurst(originX, originY) {
    celebrateCount += 1;
    const msg = cheerMessages[(celebrateCount - 1) % cheerMessages.length];
    btn.textContent = msg;
    clearTimeout(labelTimer);
    labelTimer = setTimeout(() => {
      btn.textContent = "Celebrate";
    }, 2200);

    if (prefersReducedMotion.matches) {
      return;
    }

    // Center burst from the Celebrate button
    spawnWave(originX, originY, -Math.PI / 2, Math.PI * 0.95, 85, 5, 14.5);

    // Staggered side-cannon bursts from left and right edges
    setTimeout(() => {
      const h = window.innerHeight;
      const w = window.innerWidth;
      spawnWave(16, h * 0.78, -Math.PI / 3, Math.PI * 0.45, 42, 7, 15.5);
      spawnWave(w - 16, h * 0.78, (-2 * Math.PI) / 3, Math.PI * 0.45, 42, 7, 15.5);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, 180);

    // Soft top-center gold sparkle shower
    setTimeout(() => {
      spawnWave(window.innerWidth * 0.5, window.innerHeight * 0.25, Math.PI / 2, Math.PI * 1.4, 36, 2, 7.5);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, 360);

    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles = particles.filter((p) => p.alpha > 0.03 && p.y < window.innerHeight + 48);

    for (const p of particles) {
      p.swayPhase += p.swaySpeed;
      p.vx = p.vx * p.drag + Math.sin(p.swayPhase) * 0.06;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      if (p.y > window.innerHeight * 0.72) {
        p.alpha -= 0.018;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;

      if (p.shape === "star") {
        drawStar(0, 0, 5, p.r * 1.25, p.r * 0.52);
      } else if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  btn.addEventListener("click", () => {
    const rect = btn.getBoundingClientRect();
    launchBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });
}
