// Google Analytics 4 interaction events. The gtag snippet in <head> (build.mjs → analyticsHead)
// defines window.gtag and loads gtag.js on the production domain only. Elsewhere GA_DEBUG is set
// and events are only logged to the console, so previews never pollute the reports.
//
// GA4 Enhanced Measurement already records page views, 90% scroll, outbound clicks and file
// downloads. These events add what it cannot know: which CV/contact button was used and where,
// which chapters were read, FAQ interest, language switching and finer scroll depth.
(() => {
  const lang = document.documentElement.lang || "en";

  const track = (name, params = {}) => {
    const p = { site_lang: lang, ...params };
    if (window.GA_DEBUG) console.info("[ga]", name, p);
    if (typeof window.gtag === "function") window.gtag("event", name, p);
  };

  // Where on the page a link sits: the section it is in, or the header / nav / footer.
  const placeOf = (el) => {
    const sec = el.closest("section[id]");
    if (sec) return sec.id;
    if (el.closest(".bar")) return "header";
    if (el.closest(".rail")) return "nav";
    if (el.closest(".foot")) return "footer";
    return "page";
  };

  const NETWORKS = [
    [/linkedin\.com/i, "linkedin"],
    [/github\.com/i, "github"],
    [/frontuna\.com/i, "frontuna"],
  ];

  // ---- clicks (one delegated listener) ----
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      const link_location = placeOf(a);
      const link_text = (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);

      if (/\.pdf($|\?)/i.test(href)) {
        track("cv_download", { file_name: href.split("/").pop(), link_location, link_text });
        return;
      }
      if (href.startsWith("mailto:")) {
        track("contact_email", { method: "email", link_location, link_text });
        return;
      }
      if (href.startsWith("tel:")) {
        track("contact_phone", { method: "phone", link_location });
        return;
      }
      if (a.classList.contains("pill-lang") || a.hasAttribute("hreflang")) {
        track("language_switch", { from_lang: lang, to_lang: a.getAttribute("hreflang") || "" });
        return;
      }
      if (href.startsWith("#")) {
        if (a.closest(".rail")) track("nav_click", { section_id: href.slice(1) });
        else if (a.classList.contains("mark")) track("nav_click", { section_id: "cover", link_location: "logo" });
        return;
      }
      const net = NETWORKS.find(([re]) => re.test(href));
      if (net) {
        track("social_click", { network: net[1], link_url: href, link_location });
        return;
      }
      if (/^https?:/i.test(href) && a.host !== location.host) {
        track("project_link_click", { link_domain: a.hostname.replace(/^www\./, ""), link_url: href, link_location });
      }
    },
    { capture: true }
  );

  // Back-to-top button.
  document.getElementById("to-top")?.addEventListener("click", () => track("back_to_top"));

  // ---- FAQ: which questions get opened (click on the summary, before it toggles) ----
  document.querySelectorAll(".qa details").forEach((d, i) => {
    const summary = d.querySelector("summary");
    if (!summary) return;
    summary.addEventListener("click", () => {
      if (d.open) return; // closing, not opening
      const q = (d.querySelector(".q-t")?.textContent || summary.textContent || "").trim().slice(0, 100);
      track("faq_open", { faq_index: i + 1, faq_question: q });
    });
  });

  // ---- copying the email or phone (people who copy instead of clicking mailto) ----
  document.addEventListener("copy", () => {
    const text = String(window.getSelection() || "");
    if (/@/.test(text)) track("contact_copy", { method: "email" });
    else if (/\+?\d[\d\s-]{7,}/.test(text)) track("contact_copy", { method: "phone" });
  });

  // ---- chapters actually read: fires once per section when it holds the viewport ----
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window && sections.length) {
    const seen = new Set();
    const timers = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = e.target.id;
          if (seen.has(id)) return;
          if (e.isIntersecting) {
            // Count it only after ~1.5 s in view, so fast scroll-throughs do not register as reads.
            if (!timers.has(id))
              timers.set(id, setTimeout(() => {
                seen.add(id);
                io.unobserve(e.target);
                track("section_view", { section_id: id, section_index: sections.indexOf(e.target) + 1 });
              }, 1500));
          } else if (timers.has(id)) {
            clearTimeout(timers.get(id));
            timers.delete(id);
          }
        });
      },
      { rootMargin: "-30% 0px -30% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }

  // ---- scroll depth 25 / 50 / 75 / 100 (Enhanced Measurement only reports 90) ----
  const marks = [25, 50, 75, 100];
  let ticking = false;
  const depth = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    if (max <= 0) return;
    const pct = ((scrollY + 4) / max) * 100;
    while (marks.length && pct >= marks[0]) track("scroll_depth", { percent_scrolled: marks.shift() });
    if (!marks.length) removeEventListener("scroll", onScroll);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(depth); } };
  addEventListener("scroll", onScroll, { passive: true });
})();
