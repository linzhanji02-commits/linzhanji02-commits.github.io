(function () {
  "use strict";

  const profile =
    window.PROFILE && typeof window.PROFILE === "object" ? window.PROFILE : {};
  const root = document.documentElement;

  function text(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function isPlaceholder(value) {
    const clean = text(value);
    return !clean || (clean.startsWith("[") && clean.endsWith("]"));
  }

  function make(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  /* ── Simple text fields ─────────────────────────────────────────────── */
  document.querySelectorAll("[data-profile]").forEach(function (node) {
    const key = node.getAttribute("data-profile");
    const value = profile[key];
    if (typeof value === "string" && value.trim()) {
      node.textContent = value.trim();
    }
    if (isPlaceholder(node.textContent)) {
      node.classList.add("is-placeholder");
    }
  });

  /* ── Page title ─────────────────────────────────────────────────────── */
  if (!isPlaceholder(profile.name)) {
    const role = text(profile.role);
    document.title =
      profile.name +
      (role && !isPlaceholder(role)
        ? " — " + role
        : " — First Commit");
  }

  /* ── Render the three learning notes ───────────────────────────────── */
  const learningList = document.getElementById("learning-list");
  if (learningList && Array.isArray(profile.learning)) {
    learningList.replaceChildren();
    profile.learning.forEach(function (item, index) {
      if (!item || typeof item !== "object") return;

      const row = make("li", "learning-item reveal");
      row.style.setProperty("--reveal-delay", index * 90 + "ms");

      const number = make(
        "span",
        "learning-number",
        text(item.number) || String(index + 1).padStart(2, "0")
      );
      number.setAttribute("aria-hidden", "true");

      const title = make("h3", "learning-title", text(item.title));
      const note = make("p", "learning-note", text(item.note));

      row.append(number, title, note);
      learningList.append(row);
    });
  }

  /* ── Render the values / notes cards ───────────────────────────────── */
  const principlesGrid = document.getElementById("principles-grid");
  if (principlesGrid && Array.isArray(profile.principles)) {
    principlesGrid.replaceChildren();
    profile.principles.forEach(function (item, index) {
      if (!item || typeof item !== "object") return;

      const card = make("article", "principle reveal");
      card.style.setProperty("--reveal-delay", index * 100 + "ms");
      const star = make("span", "principle-star", "✦");
      star.setAttribute("aria-hidden", "true");
      card.append(
        make(
          "span",
          "principle-number",
          text(item.number) || String(index + 1).padStart(2, "0")
        ),
        star,
        make("h3", "principle-title", text(item.title)),
        make("p", "principle-body", text(item.body))
      );
      principlesGrid.append(card);
    });
  }

  /* ── Render real projects; otherwise leave the honest empty state ──── */
  const projects = Array.isArray(profile.projects)
    ? profile.projects.filter(function (item) {
        return item && typeof item === "object" && text(item.title);
      })
    : [];
  const projectsGrid = document.getElementById("projects-grid");
  const projectEmpty = document.getElementById("project-empty");

  if (projectsGrid && projects.length) {
    if (projectEmpty) projectEmpty.hidden = true;
    projects.forEach(function (item, index) {
      const card = make("article", "project-card reveal");
      card.style.setProperty("--reveal-delay", index * 90 + "ms");

      const top = make("div", "project-card-top");
      const projectArrow = make("span", "project-arrow", "↗");
      projectArrow.setAttribute("aria-hidden", "true");
      top.append(
        make("span", "project-index", "PROJECT / " + String(index + 1).padStart(2, "0")),
        projectArrow
      );
      card.append(top);
      card.append(make("h3", "project-title", text(item.title)));
      card.append(make("p", "project-description", text(item.description)));

      if (Array.isArray(item.tags) && item.tags.length) {
        const tags = make("ul", "project-tags");
        item.tags.forEach(function (tag) {
          if (text(tag)) tags.append(make("li", "", text(tag)));
        });
        card.append(tags);
      }

      const url = text(item.link);
      if (/^https?:\/\//i.test(url)) {
        const link = make("a", "project-link", "View the project ↗");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(link);
      }

      projectsGrid.append(card);
    });
  } else if (projectEmpty) {
    projectEmpty.hidden = false;
  }

  /* ── Activate the public email link only when a real one is supplied ─ */
  const contactButton = document.getElementById("contact-button");
  const publicEmail = text(profile.email);
  const emailLooksReal =
    publicEmail &&
    !isPlaceholder(publicEmail) &&
    !/example\.(com|org|net)$/i.test(publicEmail) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(publicEmail);

  if (contactButton && emailLooksReal) {
    contactButton.href = "mailto:" + publicEmail;
    contactButton.classList.remove("is-disabled");
    contactButton.removeAttribute("aria-disabled");
    contactButton.removeAttribute("title");
  } else if (contactButton) {
    contactButton.href = "#contact";
    contactButton.classList.add("is-disabled");
    contactButton.setAttribute("aria-disabled", "true");
    contactButton.title = "Add a public email in profile.js to activate this link";
  }

  /* ── Draft notice: visible until placeholders have been replaced ──── */
  const draftNote = document.getElementById("draft-note");
  const hasUnfinishedFields = Array.from(
    document.querySelectorAll("[data-profile]")
  ).some(function (node) {
    return node.classList.contains("is-placeholder");
  });

  if (draftNote && (hasUnfinishedFields || (contactButton && !emailLooksReal))) {
    draftNote.hidden = false;
    root.classList.add("is-draft");
  }

  /* ── Footer year ───────────────────────────────────────────────────── */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  /* ── Mobile navigation ─────────────────────────────────────────────── */
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!header || !menuToggle) return;
    header.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });

    if (siteNav) {
      siteNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setMenu(false);
        });
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", function (event) {
      if (!header.contains(event.target)) setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });
  }

  /* ── Header shadow on scroll ───────────────────────────────────────── */
  let ticking = false;
  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    },
    { passive: true }
  );
  updateHeader();

  /* ── Gentle reveal on scroll (content is always visible without JS) ─ */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealNodes = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach(function (node) {
      node.classList.add("is-visible");
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });

    // Items rendered after the initial DOM are observed above only if added
    // before this runs; main.js renders them synchronously earlier in this file.
  }
})();
