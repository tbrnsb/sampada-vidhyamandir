/* Sampada Vidhya Mandir — mockup interactions. No dependencies. */
(() => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && menu) {
    const label = toggle.querySelector("[data-menu-label]");
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
      document.body.classList.toggle("menu-open", open);
      if (label) label.textContent = open ? "Close" : "Menu";
    };
    toggle.addEventListener("click", () => {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  document.querySelectorAll("form[data-mock]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const success = form.querySelector(".form-success");
      if (success) success.hidden = false;
      form.querySelectorAll("input, textarea, select, button").forEach((el) => {
        el.disabled = true;
      });
      form.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();

/* Debug helper for section screenshots: ?to=rename */
(() => {
  const to = new URLSearchParams(window.location.search).get("to");
  if (!to) return;
  const target = document.getElementById(to);
  if (target) setTimeout(() => target.scrollIntoView({ block: "start" }), 250);
})();

/* A day at Sampada: rail active state + progress line. */
(() => {
  const layout = document.querySelector(".day-layout");
  const railLinks = [...document.querySelectorAll(".day-rail-list a")];
  const sections = [...document.querySelectorAll(".day-section[data-time]")];
  const progress = document.querySelector(".day-rail-progress");
  if (!layout || !railLinks.length || !sections.length) return;

  const setActive = (id) => {
    railLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((section) => io.observe(section));
  }

  const onScroll = () => {
    if (!progress) return;
    const rect = layout.getBoundingClientRect();
    const total = Math.max(layout.offsetHeight - window.innerHeight, 1);
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    progress.style.setProperty("--day-progress", `${(scrolled / total) * 100}%`);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
})();
