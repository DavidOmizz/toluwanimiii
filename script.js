/* ============================================================
   TOLUWANIMI'S 23RD BIRTHDAY — SCRIPT.JS
   All editable content lives at the top of this file. ✏️
   ============================================================ */

/* -----------------------------------------------------------
   🔐 1. SECRET PASSWORD
   Change this to whatever secret word/phrase you like.
   Matching is case-insensitive and ignores extra spaces.
----------------------------------------------------------- */
const SECRET_PASSWORD = "23blessed";

/* -----------------------------------------------------------
   📸 2. GALLERY PHOTOS
   Replace `src` with real photos (a /images/yourphoto.jpg path
   works great once you add your own files next to index.html).
----------------------------------------------------------- */
const galleryPhotos = [
  { src: "images/1.jpg", caption: "One smile. Countless reasons to be grateful." },
  { src: "images/2.jpg", caption: "I hope you never stop smiling." },
  { src: "images/ww.jpg", caption: "God's masterpiece." },
  { src: "images/w4.jpg", caption: "The world is brighter because you're in it." },
  { src: "images/w5.jpg", caption: "Grace upon grace, year after year." },
  { src: "images/w7.jpg", caption: "Joy looks good on you." },
  { src: "images/ww1.jpg", caption: "Every year, a little more radiant." },
  { src: "images/n1.jpg", caption: "Loved beyond measure." },
  { src: "images/s2.jpeg", caption: "Amazing person." },
  { src: "images/s1.jpeg", caption: "Beautiful soul." },
  { src: "images/s3.jpeg", caption: "Loved beyond measure." },
];

/* -----------------------------------------------------------
   💌 3. THE 23 REASONS
   Edit freely — exactly 23 strings power the flip-card grid.
----------------------------------------------------------- */
const reasons = [
  "Because your laugh makes any room feel like home.",
  "Because you love God with your whole heart, quietly and faithfully.",
  "Because you show up for the people you love, again and again.",
  "Because your kindness is never performative — it just is who you are.",
  "Because you carry grace even on your hardest days.",
  "Because your prayers have covered more people than you know.",
  "Because you make ordinary days feel a little brighter.",
  "Because your faith has been an anchor for others too.",
  "Because you're growing into exactly who God made you to be.",
  "Because your friendship is a gift I don't take for granted.",
  "Because your smile is honestly disarming.",
  "Because you notice the small things that matter.",
  "Because you forgive easily and love generously.",
  "Because your voice — in laughter or in song — is a comfort.",
  "Because you chase purpose, not just plans.",
  "Because you make people feel seen.",
  "Because your heart is soft in a world that asks for hardness.",
  "Because you trust God even when the picture isn't clear.",
  "Because your joy is contagious, even from a distance.",
  "Because you're becoming more beautiful, inside and out, every year.",
  "Because you inspire the people around you to be better.",
  "Because you carry your dreams with quiet confidence.",
  "Because simply — you are you, and that is more than enough reason.",
];

/* ============================================================
   STATE
============================================================ */
let currentSlide = 0;
let counterAnimated = false;
let confettiFired = false;

/* ============================================================
   INIT ON LOAD
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  safeRun(buildFloatingBackground);
  safeRun(buildGallery);
  safeRun(buildReasonCards);
  safeRun(setupPasswordForm);
  safeRun(setupNav);
  safeRun(setupMusicToggle);
  safeRun(setupBackToTop);
  safeRun(setupScrollProgress);
  safeRun(setupLightbox);
  safeRun(setupSliderControls);
  safeRun(setupCounterObserver);
  safeRun(setupConfettiObserver);

  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 60 });
  }
});

// Runs a setup function without letting one failure stop the others —
// e.g. a typo in `galleryPhotos` won't also break the nav or the slider buttons.
function safeRun(fn) {
  try {
    fn();
  } catch (err) {
    console.error(`[birthday site] "${fn.name}" failed to run:`, err);
  }
}

/* ============================================================
   FLOATING HEARTS + SPARKLES BACKGROUND
============================================================ */
function buildFloatingBackground() {
  const layer = document.getElementById("floatingLayer");
  const total = 18;
  for (let i = 0; i < total; i++) {
    const el = document.createElement("i");
    const isSparkle = i % 2 === 0;
    el.className = `floating-item fa-solid ${isSparkle ? "fa-star sparkle" : "fa-heart"}`;
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${10 + Math.random() * 16}px`;
    el.style.animationDuration = `${14 + Math.random() * 12}s`;
    el.style.animationDelay = `${Math.random() * 10}s`;
    layer.appendChild(el);
  }
}

/* ============================================================
   PASSWORD SCREEN
============================================================ */
function setupPasswordForm() {
  const form = document.getElementById("passwordForm");
  const input = document.getElementById("passwordInput");
  const errorMsg = document.getElementById("errorMsg");
  const card = document.getElementById("passwordCard");
  const passwordScreen = document.getElementById("passwordScreen");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = input.value.trim().toLowerCase();

    if (value === SECRET_PASSWORD.trim().toLowerCase()) {
      errorMsg.classList.remove("visible");
      card.classList.remove("shake");
      card.classList.add("success");
      setTimeout(() => {
        passwordScreen.classList.add("hidden");
        showLoadingScreen();
      }, 500);
    } else {
      errorMsg.classList.add("visible");
      card.classList.remove("shake");
      // Force reflow so the animation can replay on repeated wrong attempts
      void card.offsetWidth;
      card.classList.add("shake");
    }
  });
}

/* ============================================================
   LOADING SCREEN
============================================================ */
function showLoadingScreen() {
  const loadingScreen = document.getElementById("loadingScreen");
  loadingScreen.classList.remove("hidden");

  setTimeout(() => {
    loadingScreen.classList.add("hidden");
    revealMainSite();
  }, 3000);
}

function revealMainSite() {
  const mainSite = document.getElementById("mainSite");
  mainSite.classList.add("visible");
  document.body.style.overflow = "auto";
  startTypewriter();
}

/* ============================================================
   TYPEWRITER — hero name
============================================================ */
function startTypewriter() {
  const el = document.getElementById("typewriter");
  const text = "Toluwanimi ❤️";
  let i = 0;
  el.textContent = "";

  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, 90);
    }
  }
  type();
}

/* ============================================================
   23 YEARS COUNTER (animated count-up, triggered on scroll)
============================================================ */
function setupCounterObserver() {
  const numberEl = document.getElementById("counterNumber");
  const target = document.querySelector(".counter-wrap");
  if (!target) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !counterAnimated) {
          counterAnimated = true;
          animateCount(numberEl, 23, 1800);
        }
      });
    },
    { threshold: 0.5 }
  );
  observer.observe(target);
}

function animateCount(el, target, duration) {
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ============================================================
   GALLERY SLIDER + LIGHTBOX
============================================================ */
function buildGallery() {
  const track = document.getElementById("galleryTrack");
  const dotsWrap = document.getElementById("sliderDots");
  track.innerHTML = "";
  dotsWrap.innerHTML = "";

  galleryPhotos.forEach((photo, index) => {
    if (!photo || !photo.src) {
      console.warn(`[birthday site] galleryPhotos[${index}] is missing a "src" — skipping.`, photo);
      return;
    }
    const caption = photo.caption || "";

    const slide = document.createElement("div");
    slide.className = `gallery-slide${index === 0 ? " active" : ""}`;
    slide.dataset.slideIndex = String(index);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = caption || "Photo of Toluwanimi";
    img.dataset.index = String(index);
    img.loading = "lazy";
    slide.appendChild(img);

    if (caption) {
      const p = document.createElement("p");
      p.className = "gallery-caption";
      p.textContent = caption;
      slide.appendChild(p);
    }

    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = `dot${index === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Go to photo ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    dotsWrap.appendChild(dot);
  });

  updateSlidePosition();
}

function updateSlidePosition() {
  document.querySelectorAll(".gallery-slide").forEach((slide) => {
    const isActive = Number(slide.dataset.slideIndex) === currentSlide;
    slide.classList.toggle("active", isActive);
  });
  document.querySelectorAll(".slider-dots .dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function goToSlide(index) {
  currentSlide = (index + galleryPhotos.length) % galleryPhotos.length;
  updateSlidePosition();
}

function setupSliderControls() {
  document.getElementById("sliderPrev").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("sliderNext").addEventListener("click", () => goToSlide(currentSlide + 1));
}

function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");

  document.getElementById("galleryTrack").addEventListener("click", (e) => {
    if (e.target.tagName === "IMG") {
      const index = Number(e.target.dataset.index);
      img.src = galleryPhotos[index].src;
      img.alt = galleryPhotos[index].caption;
      caption.textContent = galleryPhotos[index].caption;
      lightbox.classList.add("open");
    }
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* ============================================================
   23 REASONS — FLIP CARDS
============================================================ */
function buildReasonCards() {
  const grid = document.getElementById("reasonsGrid");

  reasons.forEach((reason, index) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", String((index % 6) * 60));
    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <span class="num">#${index + 1}</span>
          <span class="tap-hint">Tap to reveal</span>
        </div>
        <div class="flip-card-back">${reason}</div>
      </div>
    `;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
    grid.appendChild(card);
  });
}

/* ============================================================
   NAVIGATION (mobile toggle + close on link click)
============================================================ */
function setupNav() {
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
}

/* ============================================================
   BACKGROUND MUSIC TOGGLE
   👉 TO REPLACE THE SONG: edit the <source> src inside index.html (#bgMusic)
============================================================ */
function setupMusicToggle() {
  const btn = document.getElementById("musicBtn");
  const audio = document.getElementById("bgMusic");

  btn.addEventListener("click", () => {
    if (audio.paused) {
      audio.volume = 0.4;
      audio.play().catch(() => {
        /* Autoplay restrictions — user gesture already given via click, safe to ignore */
      });
      btn.classList.add("playing");
      btn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
    } else {
      audio.pause();
      btn.classList.remove("playing");
      btn.innerHTML = '<i class="fa-solid fa-music"></i>';
    }
  });
}

/* ============================================================
   BACK TO TOP BUTTON
============================================================ */
function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 600);
  });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   SCROLL PROGRESS BAR
============================================================ */
function setupScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  });
}

/* ============================================================
   CONFETTI — fires once when the finale section enters view
============================================================ */
function setupConfettiObserver() {
  const finale = document.getElementById("finale");
  if (!finale) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !confettiFired && window.confetti) {
          confettiFired = true;
          fireConfetti();
        }
      });
    },
    { threshold: 0.4 }
  );
  observer.observe(finale);
}

function fireConfetti() {
  const duration = 2500;
  const end = Date.now() + duration;
  const colors = ["#d98c9a", "#cda368", "#f5d3d8", "#e6cfa0", "#b8677a"];

  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1 },
      colors,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.6 },
    colors,
  });
}