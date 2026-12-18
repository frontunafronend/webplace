(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rail = document.querySelector(".rail");
  const tabs = [...document.querySelectorAll(".rail a")];
  const sections = tabs.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  let currentId = "cover";

  // Keep the active tab visible in the horizontal mobile nav. Only the nav scrolls sideways;
  // never call scrollIntoView here: it also scrolls the page and cancels touch scrolling on mobile.
  const revealTab = (tab) => {
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;
    const r = rail.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    if (t.left >= r.left && t.right <= r.right) return;
    rail.scrollLeft += t.left - r.left - (r.width - t.width) / 2;
  };

  const setCurrent = (id) => {
    if (id === currentId) return;
    currentId = id;
    tabs.forEach((tab) => {
      const on = tab.getAttribute("href") === `#${id}`;
      if (on) {
        tab.setAttribute("aria-current", "true");
        revealTab(tab);
      } else tab.removeAttribute("aria-current");
    });
  };

  if ("IntersectionObserver" in window) {
    // A thin line 35% down the viewport: whichever section crosses it is the current one.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); }),
      { rootMargin: "-35% 0px -64% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  const toTop = document.getElementById("to-top");
  if (toTop) {
    const update = () => toTop.classList.toggle("is-on", window.scrollY > 700);
    update();
    window.addEventListener("scroll", update, { passive: true });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      document.querySelector(".mark")?.focus({ preventScroll: true });
    });
  }
})();
