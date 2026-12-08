/* =========================================================
   script.js: vanilla JavaScript, no dependencies
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Theme toggle (remembers choice when storage is allowed) ---------- */
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme");
  const icon = themeBtn.querySelector("i");
  const applyTheme = (mode) => {
    root.setAttribute("data-theme", mode);
    icon.className = mode === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  };
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked: ignore */ }
  applyTheme(saved || "light");
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
  });

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); })
  );

  /* ---------- Typing animation in hero ---------- */
  const phrases = [
    "Assistant Professor",
    "Consultant Neuro-Physiotherapist",
    "PNF Master Trainer",
    "Researcher & Author"
  ];
  const typedEl = document.getElementById("typed");
  let p = 0, c = 0, deleting = false;
  const type = () => {
    const word = phrases[p];
    typedEl.textContent = word.slice(0, c);
    if (!deleting && c < word.length) { c++; return setTimeout(type, 70); }
    if (!deleting) { deleting = true; return setTimeout(type, 1600); }
    if (deleting && c > 0) { c--; return setTimeout(type, 35); }
    deleting = false; p = (p + 1) % phrases.length;
    setTimeout(type, 300);
  };
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) type();
  else typedEl.textContent = phrases[0];

  /* ---------- Scroll reveal + animated counters ---------- */
  const animateCount = (el) => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    };
    requestAnimationFrame(step);
  };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      entry.target.querySelectorAll(".count").forEach((el) => {
        if (!el.dataset.done) { el.dataset.done = "1"; animateCount(el); }
      });
      if (entry.target.classList.contains("count")) animateCount(entry.target);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Active menu highlighting ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".menu a");
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Scroll progress, back-to-top ---------- */
  const progress = document.getElementById("progress");
  const toTop = document.getElementById("toTop");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    toTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Contact form (opens the visitor's email app; no backend needed) ---------- */
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const subject = encodeURIComponent("Website enquiry from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
    window.location.href = `mailto:pathansimrah15@gmail.com?subject=${subject}&body=${body}`;
    document.getElementById("formNote").textContent = "Your email app should open with this message. Replace this form with a service such as Formspree if you prefer.";
  });
});
