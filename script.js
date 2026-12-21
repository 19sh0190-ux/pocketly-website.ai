(() => {
  "use strict";

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Header on scroll ---------- */
  const header = document.getElementById("siteHeader");
  if (header) {
    const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 12);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    const setOpen = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      siteNav.classList.toggle("open", open);
    };

    navToggle.addEventListener("click", () => {
      setOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setOpen(false);
    });
  }

  /* ---------- Developer code tabs ---------- */
  const codeTabs = document.querySelectorAll("[data-code-tab]");
  const codePanels = document.querySelectorAll("[data-code-panel]");

  codeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.codeTab;
      codeTabs.forEach((other) => {
        const active = other === tab;
        other.classList.toggle("active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      codePanels.forEach((panel) => {
        panel.hidden = panel.dataset.codePanel !== target;
      });
    });
    tab.setAttribute("aria-pressed", String(tab.classList.contains("active")));
  });

  /* ---------- Reveal on scroll ---------- */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  const showAll = () => revealItems.forEach((el) => el.classList.add("visible"));

  if (!("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealItems.forEach((el, index) => {
    // Stagger items that enter together within a grid/list.
    el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
    observer.observe(el);
  });

  // Safety net: if something prevents observation (e.g. print), show content.
  window.addEventListener("beforeprint", showAll);
})();
