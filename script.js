/* =========================================
   BLACK PANDAS — INTERACTIONS
========================================= */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const finePointer = window.matchMedia(
  "(pointer: fine)"
).matches;


/* =========================================
   PRELOADER
========================================= */

const preloader = document.querySelector("#preloader");
const loadNumber = document.querySelector("#load-number");
const loadBar = document.querySelector(".loader-track i");

let progress = 0;

function finishLoading() {
  preloader.classList.add("done");
  document.body.classList.add("loaded");
  startReveals();
}

if (reducedMotion) {
  finishLoading();
} else {
  const loading = setInterval(() => {

    progress += Math.floor(Math.random() * 9) + 3;
    progress = Math.min(progress, 100);

    loadNumber.textContent = String(progress).padStart(2, "0");
    loadBar.style.width = `${progress}%`;

    if (progress >= 100) {
      clearInterval(loading);

      setTimeout(finishLoading, 350);
    }

  }, 45);
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

});

nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

  });

});


/* =========================================
   SCROLL PROGRESS
========================================= */

const progressBar = document.querySelector(".scroll-progress");

function updateProgress() {

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const amount = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressBar.style.width = `${amount}%`;

}

window.addEventListener(
  "scroll",
  updateProgress,
  { passive: true }
);

updateProgress();


/* =========================================
   SCROLL REVEALS
========================================= */

const revealItems = document.querySelectorAll(".reveal");

function startReveals() {

  if (reducedMotion) {
    revealItems.forEach(item => {
      item.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {

      entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const siblings = [
          ...entry.target.parentElement.querySelectorAll(
            ":scope > .reveal"
          )
        ];

        const index = siblings.indexOf(entry.target);

        entry.target.style.transitionDelay =
          `${Math.max(index, 0) * 75}ms`;

        entry.target.classList.add("visible");

        obs.unobserve(entry.target);

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -45px 0px"
    }
  );

  revealItems.forEach(item => observer.observe(item));

}


/* =========================================
   CUSTOM CURSOR
========================================= */

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (finePointer && !reducedMotion) {

  let mouseX = 0;
  let mouseY = 0;

  let ringX = 0;
  let ringY = 0;

  window.addEventListener("pointermove", event => {

    mouseX = event.clientX;
    mouseY = event.clientY;

    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;

  });

  function animateCursor() {

    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateCursor);

  }

  animateCursor();

  document.querySelectorAll(
    "a, button, .world-card"
  ).forEach(element => {

    element.addEventListener("mouseenter", () => {
      cursorRing.classList.add("hovering");
    });

    element.addEventListener("mouseleave", () => {
      cursorRing.classList.remove("hovering");
    });

  });

}


/* =========================================
   HERO 3D TILT
========================================= */

const heroArt = document.querySelector(".hero-art");
const artCore = document.querySelector("#art-core");

if (finePointer && !reducedMotion) {

  heroArt.addEventListener("pointermove", event => {

    const rect = heroArt.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    artCore.style.transform = `
      rotateY(${x * 20}deg)
      rotateX(${-y * 20}deg)
      translateZ(12px)
    `;

  });

  heroArt.addEventListener("pointerleave", () => {

    artCore.style.transform =
      "rotateY(0deg) rotateX(0deg) translateZ(0)";

  });

}


/* =========================================
   MAGNETIC BUTTONS
========================================= */

if (finePointer && !reducedMotion) {

  document.querySelectorAll(".magnetic").forEach(button => {

    button.addEventListener("pointermove", event => {

      const rect = button.getBoundingClientRect();

      const x =
        event.clientX - rect.left - rect.width / 2;

      const y =
        event.clientY - rect.top - rect.height / 2;

      button.style.transform = `
        translate(${x * 0.12}px, ${y * 0.16}px)
      `;

    });

    button.addEventListener("pointerleave", () => {

      button.style.transform = "";

    });

  });

}


/* =========================================
   CARD POINTER TRACKING
========================================= */

document.querySelectorAll(".world-card").forEach(card => {

  card.addEventListener("pointermove", event => {

    if (!finePointer) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);

  });

});


/* =========================================
   SMOOTH ANCHOR SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", event => {

    const target = document.querySelector(
      anchor.getAttribute("href")
    );

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth"
    });

  });

});


/* =========================================
   PAUSE MARQUEE WHEN TAB IS HIDDEN
========================================= */

document.addEventListener("visibilitychange", () => {

  document.querySelectorAll(".marquee-track").forEach(track => {

    track.style.animationPlayState =
      document.hidden ? "paused" : "running";

  });

});