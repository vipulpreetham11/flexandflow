gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.1,
  smoothWheel: true,
  smoothTouch: false,
  wheelMultiplier: 0.9
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const loadingScreen = document.getElementById("loadingScreen");
const loaderLine = document.getElementById("loaderLine");
gsap.to(loaderLine, { width: "100%", duration: 1.7, ease: "power2.out" });

window.addEventListener("load", () => {
  gsap.to(loadingScreen, {
    opacity: 0,
    duration: 0.8,
    delay: 0.2,
    onComplete: () => {
      loadingScreen.style.display = "none";
    }
  });

  if (!reduceMotion) {
    heroIntro();
    sectionAnimations();
  }
});

function heroIntro() {
  const tl = gsap.timeline();
  tl.from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.6, ease: "power3.out" })
    .from(".hero-title", { y: 32, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.2")
    .from(".hero-sub", { y: 20, opacity: 0, duration: 0.7, ease: "power2.out" }, "-=0.55")
    .from(".hero-actions > *", { y: 16, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.45")
    .from(".hero-stats article", { y: 25, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.45");

  gsap.to("#hero", {
    backgroundPosition: "50% 56%",
    ease: "none",
    scrollTrigger: {
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

function sectionAnimations() {
  gsap.utils.toArray(".section-head").forEach((head) => {
    gsap.from(head.children, {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.14,
      scrollTrigger: {
        trigger: head,
        start: "top 80%"
      }
    });
  });

  gsap.utils.toArray(".timeline-item").forEach((item, i) => {
    gsap.from(item, {
      x: 25,
      opacity: 0,
      duration: 0.55,
      delay: i * 0.05,
      scrollTrigger: {
        trigger: item,
        start: "top 90%"
      }
    });
  });

  gsap.from(".schedule-card", {
    y: 32,
    opacity: 0,
    duration: 0.7,
    stagger: 0.14,
    scrollTrigger: {
      trigger: "#scheduleCards",
      start: "top 80%"
    }
  });

  gsap.from(".service-card", {
    y: 26,
    opacity: 0,
    duration: 0.55,
    stagger: 0.08,
    scrollTrigger: {
      trigger: "#services",
      start: "top 78%"
    }
  });

  gsap.from(".feature-card", {
    y: 26,
    opacity: 0,
    duration: 0.6,
    stagger: 0.08,
    scrollTrigger: {
      trigger: "#benefits",
      start: "top 82%"
    }
  });

  gsap.from("#galleryGrid .masonry-item", {
    scale: 0.95,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    scrollTrigger: {
      trigger: "#gallery",
      start: "top 78%"
    }
  });

  gsap.from(".testimonial-card", {
    y: 22,
    opacity: 0,
    duration: 0.55,
    stagger: 0.08,
    scrollTrigger: {
      trigger: "#testimonials",
      start: "top 80%"
    }
  });
}

const counterElements = document.querySelectorAll(".counter");
const animateCounter = (el) => {
  const target = Number(el.dataset.count || 0);
  const counterObj = { val: 0 };
  gsap.to(counterObj, {
    val: target,
    duration: 1.6,
    ease: "power2.out",
    onUpdate: () => {
      el.textContent = Math.floor(counterObj.val);
    }
  });
};

const counterObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.65 });
counterElements.forEach((c) => counterObserver.observe(c));

const mobileBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
mobileBtn.addEventListener("click", () => {
  const open = mobileMenu.style.maxHeight && mobileMenu.style.maxHeight !== "0px";
  mobileMenu.style.maxHeight = open ? "0px" : mobileMenu.scrollHeight + "px";
});

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.style.maxHeight = "0px";
  });
});

const darkToggle = document.getElementById("darkToggle");
const root = document.documentElement;
if (localStorage.getItem("ffs-theme") === "dark") {
  root.classList.add("dark");
}
darkToggle.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("ffs-theme", root.classList.contains("dark") ? "dark" : "light");
});

const nav = document.getElementById("navbar");
let lastY = window.scrollY;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > lastY && y > 160) {
    nav.classList.add("nav-hidden");
  } else {
    nav.classList.remove("nav-hidden");
  }
  lastY = y;
}, { passive: true });

const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  const winH = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = (window.scrollY / winH) * 100;
  progressBar.style.width = Math.min(Math.max(scrolled, 0), 100) + "%";
}, { passive: true });

const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("hidden", window.scrollY < 500);
}, { passive: true });
backTop.addEventListener("click", () => {
  lenis.scrollTo(0, { duration: 1.1 });
});

const magneticItems = document.querySelectorAll(".magnetic");
magneticItems.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(el, { x: x * 0.16, y: y * 0.16, duration: 0.25, ease: "power2.out" });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.3, ease: "power2.out" });
  });
});

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let ringX = mouseX;
let ringY = mouseY;

window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  document.documentElement.style.setProperty("--spotlight-x", `${mouseX}px`);
  document.documentElement.style.setProperty("--spotlight-y", `${mouseY}px`);
});

gsap.ticker.add(() => {
  ringX += (mouseX - ringX) * 0.17;
  ringY += (mouseY - ringY) * 0.17;
  cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
});

document.querySelectorAll("a, button, input, textarea, select").forEach((el) => {
  el.addEventListener("mouseenter", () => cursorRing.classList.add("cursor-hover"));
  el.addEventListener("mouseleave", () => cursorRing.classList.remove("cursor-hover"));
});

const scheduleFilters = document.querySelectorAll(".schedule-filter");
const scheduleCards = document.querySelectorAll(".schedule-card");
scheduleFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    scheduleFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.day;
    scheduleCards.forEach((card) => {
      const match = target === "all" || card.dataset.day.includes(target);
      card.style.display = match ? "block" : "none";
      if (match && !reduceMotion) {
        gsap.fromTo(card, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35 });
      }
    });
  });
});

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll("#galleryGrid .masonry-item");
galleryFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    galleryFilters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    galleryItems.forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.style.display = show ? "block" : "none";
    });
  });
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

const testimonialTrack = document.getElementById("testimonialTrack");
document.getElementById("prevTestimonial").addEventListener("click", () => {
  testimonialTrack.scrollBy({ left: -420, behavior: "smooth" });
});
document.getElementById("nextTestimonial").addEventListener("click", () => {
  testimonialTrack.scrollBy({ left: 420, behavior: "smooth" });
});

setInterval(() => {
  if (document.visibilityState === "visible") {
    testimonialTrack.scrollBy({ left: 420, behavior: "smooth" });
  }
}, 5500);

const sections = ["hero", "about", "schedule", "services", "gallery", "testimonials", "contact"];
const dots = document.querySelectorAll(".nav-dot");

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const section = document.getElementById(dot.dataset.target);
    if (section) {
      lenis.scrollTo(section, { offset: -88, duration: 1.05 });
    }
  });
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      dots.forEach((dot) => {
        dot.classList.toggle("active", dot.dataset.target === id);
      });
      document.querySelectorAll(".nav-link").forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("text-gold", active);
      });
    }
  });
}, { threshold: 0.45 });

sections.forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type='submit']");
  const original = btn.textContent;
  btn.textContent = "Request Sent";
  btn.disabled = true;
  gsap.fromTo(btn, { scale: 0.98 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
    e.target.reset();
  }, 1600);
});
