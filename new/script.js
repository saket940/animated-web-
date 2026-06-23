const header = document.querySelector("[data-header]");
const glow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const carousel = document.querySelector("[data-carousel]");

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

if (glow) {
  window.addEventListener(
    "pointermove",
    (event) => {
      glow.style.opacity = "1";
      glow.style.transform = `translate(${event.clientX - 120}px, ${event.clientY - 120}px)`;
    },
    { passive: true },
  );
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 },
);

revealItems.forEach((item) => revealObserver.observe(item));

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const target = Number(entry.target.dataset.count);
      const duration = 950;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        entry.target.textContent = `${Math.round(target * eased)}+`;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      countObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.7 },
);

counters.forEach((counter) => countObserver.observe(counter));

if (carousel) {
  const cards = [...carousel.querySelectorAll(".reel-card")];
  const next = carousel.querySelector("[data-next]");
  const prev = carousel.querySelector("[data-prev]");
  let activeIndex = 0;

  const selectCard = (index) => {
    activeIndex = (index + cards.length) % cards.length;
    cards.forEach((card, cardIndex) => {
      card.classList.toggle("is-selected", cardIndex === activeIndex);
    });
  };

  next.addEventListener("click", () => selectCard(activeIndex + 1));
  prev.addEventListener("click", () => selectCard(activeIndex - 1));

  window.setInterval(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    selectCard(activeIndex + 1);
  }, 3600);
}
