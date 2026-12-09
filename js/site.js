(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const counter = document.getElementById("counter");
  const tabs = [...document.querySelectorAll(".rail a")];
  const sections = tabs
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  const rail = document.querySelector(".rail");
  let currentId = null;

  // Keep the active tab visible in the horizontal mobile rail.
  // Only the rail scrolls sideways; never call scrollIntoView here, because it also
  // scrolls the page and cancels the user's touch/momentum scrolling on mobile.
  const revealTab = (tab) => {
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;
    const r = rail.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    if (t.left >= r.left && t.right <= r.right) return;
    rail.scrollLeft += t.left - r.left - (r.width - t.width) / 2;
  };

  const setCurrent = (id) => {
    if (id === currentId) return;
    const sec = document.getElementById(id);
    if (!sec) return;
    currentId = id;
    if (counter && sec.dataset.title) counter.textContent = sec.dataset.title;
    tabs.forEach((tab) => {
      const on = tab.getAttribute("href") === `#${id}`;
      tab.setAttribute("aria-current", on ? "true" : "false");
      if (on) revealTab(tab);
    });
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setCurrent(hit.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );
    sections.forEach((s) => io.observe(s));

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            reveal.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }

  const faq = document.querySelectorAll(".qa details");
  faq.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      faq.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Pin-out: hovering a pin or a pin row traces the other, and the package readout names it.
  const pinout = document.getElementById("pinout");
  if (pinout) {
    const readout = document.getElementById("pin-readout");
    const idle = readout ? readout.dataset.idle : "";
    const word = document.documentElement.lang === "he" ? "פין" : "Pin";
    const svgPins = [...pinout.querySelectorAll(".pin")];
    const rows = [...pinout.querySelectorAll(".pg-list li")];
    const groups = [...pinout.querySelectorAll(".pg")];
    const clear = () => {
      pinout.classList.remove("has-on");
      [...svgPins, ...rows, ...groups].forEach((el) => el.classList.remove("is-on", "is-g"));
      if (readout) readout.textContent = idle;
    };
    const light = (n) => {
      const pin = pinout.querySelector(`.pin[data-pin="${n}"]`);
      if (!pin) return;
      const g = pin.dataset.g;
      pinout.classList.add("has-on");
      svgPins.forEach((el) => {
        el.classList.toggle("is-on", el.dataset.pin === n);
        el.classList.toggle("is-g", el.dataset.g === g);
      });
      rows.forEach((el) => el.classList.toggle("is-on", el.dataset.pin === n));
      groups.forEach((el) => el.classList.toggle("is-g", el.dataset.g === g));
      if (readout) readout.textContent = `${word} ${n.padStart(2, "0")} · ${pin.dataset.name}`;
    };
    pinout.addEventListener("pointerover", (e) => {
      const hit = e.target.closest("[data-pin]");
      if (hit) light(hit.dataset.pin);
    });
    pinout.addEventListener("pointerleave", clear);
  }

  // Numbers count up the first time they come into view. The final text is in the HTML already.
  const counters = [...document.querySelectorAll("[data-count]")];
  if (!reduced && counters.length && "IntersectionObserver" in window) {
    const run = (el) => {
      const final = el.textContent;
      const m = final.match(/^(~?)(\d[\d,]*)(.*)$/);
      if (!m || /\d/.test(m[3])) return;
      const target = Number(m[2].replace(/,/g, ""));
      if (!(target > 1)) return;
      const commas = m[2].includes(",");
      const t0 = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const v = Math.round(target * (1 - Math.pow(2, -10 * k)));
        el.textContent = k >= 1 ? final : `${m[1]}${commas ? v.toLocaleString("en-US") : v}${m[3]}`;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const co = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { co.unobserve(e.target); run(e.target); } }),
      { threshold: 0.6 }
    );
    counters.forEach((el) => co.observe(el));
  }

  // Scroll progress on the bar, and a slow parallax drift on the photographs.
  const bar = document.querySelector(".bar");
  const plates = [...document.querySelectorAll("[data-parallax], .sec-call")];
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (reduced) return;
    plates.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1 across the viewport
      el.style.setProperty("--py", `${(k * -48).toFixed(1)}px`);
    });
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  onScroll();

  // The hero's light follows the pointer.
  const hero = document.getElementById("hero");
  if (hero && !reduced && matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      hero.style.setProperty("--my", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    });
  }

  const toTop = document.getElementById("to-top");
  if (toTop) {
    const update = () => toTop.classList.toggle("is-on", window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      document.querySelector(".mark")?.focus({ preventScroll: true });
    });
  }
})();
