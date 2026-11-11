/**
 * FORMWOOD — Custom Interior & Architectural Woodwork Studio
 * Main Application Script (assets/js/main.js)
 * Standalone Vanilla JavaScript — Works under file:// and http(s):// protocols with zero CORS restrictions.
 */

// Embedded Local Vector Icon Library
const FORMWOOD_ICONS = {
  "formwood-mark": '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z" fill="currentColor" fill-opacity="0.12"/><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10.5z"/><path d="M12 21v-6"/><path d="M8.5 21v-3.5a3.5 3.5 0 0 1 7 0V21"/><path d="M6 21v-5.5a6 6 0 0 1 12 0V21"/>',
  "formwood-mark-hexagon": '<polygon points="12 2 21 7.2 21 16.8 12 22 3 16.8 3 7.2" fill="currentColor" fill-opacity="0.12"/><polygon points="12 2 21 7.2 21 16.8 12 22 3 16.8 3 7.2"/><circle cx="12" cy="12" r="2.2" fill="currentColor" fill-opacity="0.4"/><circle cx="12" cy="12" r="5"/><path d="M5.5 12a6.5 6.5 0 0 0 13 0"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/>',
  "formwood-mark-plane": '<path d="M2 19h20l-2.5-6H6.5L2 19z" fill="currentColor" fill-opacity="0.18"/><path d="M2 19h20l-2.5-6H6.5L2 19z"/><line x1="11" y1="6" x2="14.5" y2="13" stroke-width="2.2"/><path d="M5 13c-.5-3.5 1.5-5 3-5s2 2 2 5"/><path d="M13 8c1-4 5.5-4 5.5 0s-3 3-4.5 1.5"/>',
  "formwood-mark-compass": '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.1"/><circle cx="12" cy="12" r="10"/><path d="M12 4L6 20"/><path d="M12 4l6 20"/><path d="M8 15a5.5 5.5 0 0 1 8 0"/><circle cx="12" cy="4" r="1.5" fill="currentColor"/><line x1="9" y1="11" x2="15" y2="11"/>',
  "formwood-mark-monogram": '<path d="M3 4h9v4H6.5v3h5v4H6.5V20H3V4z" fill="currentColor" fill-opacity="0.2"/><path d="M3 4h9v4H6.5v3h5v4H6.5V20H3V4z"/><path d="M12 9l2.5 11 2.5-7 2.5 7L22 9"/><line x1="14.5" y1="20" x2="19.5" y2="20" stroke-width="1.2" stroke-opacity="0.4"/>',
  "formwood-mark-butterfly": '<path d="M12 2v20" stroke-opacity="0.3" stroke-width="1.5"/><polygon points="3 5 11 12 3 19 6 19 12 14 18 19 21 19 13 12 21 5 18 5 12 10 6 5" fill="currentColor" fill-opacity="0.22"/><polygon points="3 5 11 12 3 19 6 19 12 14 18 19 21 19 13 12 21 5 18 5 12 10 6 5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  "arrow-up": '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  "chevron-up": '<path d="m18 15-6-6-6 6"/>',
  "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  "arrow-up-right": '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "check": '<path d="M20 6 9 17l-5-5"/>',
  "check-circle": '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
  "sparkles": '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  "hammer": '<path d="m15 12-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/>',
  "ruler": '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  "shield-check": '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  "layers": '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  "compass": '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  "clock": '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  "award": '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  "wrench": '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  "home": '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  "phone": '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  "mail": '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  "map-pin": '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  "calendar": '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
  "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  "moon": '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  "menu": '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "maximize-2": '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
  "move-horizontal": '<polyline points="18 8 22 12 18 16"/><polyline points="6 8 2 12 6 16"/><line x1="2" x2="22" y1="12" y2="12"/>',
  "star": '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
  "upload": '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
  "instagram": '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  "facebook": '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  "pinterest": '<circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/>',
  "youtube": '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  "eye": '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  "heart-handshake": '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"/>',
  "pen-tool": '<path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'
};

function renderIcons(root = document) {
  const placeholders = root.querySelectorAll("[data-icon]");
  placeholders.forEach((el) => {
    const iconName = el.getAttribute("data-icon");
    const svgBody = FORMWOOD_ICONS[iconName];
    if (!svgBody) return;
    const isDirectional = iconName === "arrow-right" || iconName === "chevron-right" || iconName === "chevron-left";
    const cls = isDirectional ? ' class="icon-directional"' : "";
    el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls}>${svgBody}</svg>`;
  });
}

if (typeof window !== "undefined") {
  window.FORMWOOD_ICONS = FORMWOOD_ICONS;
  window.WOODORA_ICONS = FORMWOOD_ICONS;
  window.renderIcons = renderIcons;
}

/* --------------------------------------------------------------------------
   1. SAFE STORAGE UTILITIES
   -------------------------------------------------------------------------- */
function getStoredValue(key, fallback = null) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (_err) {
    return fallback;
  }
}

function setStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (_err) {
    // Ignore storage quota or private browsing restrictions
  }
}

/* --------------------------------------------------------------------------
   2. THEME (DARK / LIGHT) & RTL DIRECTION MANAGEMENT
   -------------------------------------------------------------------------- */
function initThemeAndDirection() {
  const htmlEl = document.documentElement;
  const themeBtns = document.querySelectorAll(".theme-toggle, #theme-toggle");
  const rtlBtns = document.querySelectorAll(".rtl-toggle, #rtl-toggle");

  // Determine initial theme
  const savedTheme = getStoredValue("formwood_theme") || getStoredValue("woodora_theme");
  const systemPrefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const currentTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
  applyTheme(currentTheme);

  // Determine initial direction
  const savedDir = getStoredValue("formwood_dir") || getStoredValue("woodora_dir", "ltr");
  applyDirection(savedDir);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      setStoredValue("formwood_theme", nextTheme);
    });
  });

  rtlBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextDir = htmlEl.getAttribute("dir") === "rtl" ? "ltr" : "rtl";
      applyDirection(nextDir);
      setStoredValue("formwood_dir", nextDir);
      window.dispatchEvent(new CustomEvent("formwood:dirchange", { detail: { dir: nextDir } }));
    });
  });

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    const iconName = theme === "dark" ? "sun" : "moon";
    themeBtns.forEach((btn) => {
      btn.setAttribute("data-icon", iconName);
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      renderIcons(btn.parentElement || document);
    });
  }

  function applyDirection(dir) {
    htmlEl.setAttribute("dir", dir);
    rtlBtns.forEach((btn) => {
      btn.textContent = dir === "rtl" ? "LTR" : "RTL";
      btn.setAttribute("aria-pressed", dir === "rtl" ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        dir === "rtl" ? "Switch to Left-to-Right layout" : "Switch to Right-to-Left layout"
      );
    });
  }
}

/* --------------------------------------------------------------------------
   3. STICKY HEADER, DROPDOWN & MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileBackdrop = document.getElementById("mobile-drawer-backdrop");
  const dropdownItems = document.querySelectorAll(".has-dropdown");

  // Sticky scroll state
  const handleScroll = () => {
    if (!header) return;
    if (window.scrollY > 36) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Mobile Menu Toggle
  if (mobileToggle && mobileDrawer) {
    const toggleDrawer = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", isOpen);
      if (mobileBackdrop) {
        mobileBackdrop.classList.toggle("open", isOpen);
      }
      if (header) {
        header.classList.toggle("drawer-open", isOpen);
      }
      document.body.classList.toggle("drawer-open", isOpen);
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      mobileToggle.setAttribute("data-icon", isOpen ? "x" : "menu");
      renderIcons(mobileToggle.parentElement || document);
      document.body.style.overflow = isOpen ? "hidden" : "";
    };

    mobileToggle.addEventListener("click", () => toggleDrawer());

    if (mobileBackdrop) {
      mobileBackdrop.addEventListener("click", () => toggleDrawer(true));
    }

    // Mobile Dropdown Accordion Toggle
    const mobileDropdownToggles = mobileDrawer.querySelectorAll(".mobile-dropdown-toggle");
    mobileDropdownToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const parent = toggle.closest(".has-dropdown") || toggle.parentElement;
        const isExpanded = toggle.getAttribute("aria-expanded") === "true";
        const nextState = !isExpanded;
        toggle.setAttribute("aria-expanded", nextState ? "true" : "false");
        if (parent) {
          parent.classList.toggle("open", nextState);
        }
        const submenu = parent ? parent.querySelector(".mobile-submenu") : toggle.nextElementSibling;
        if (submenu) {
          submenu.classList.toggle("open", nextState);
        }
      });
    });

    // Close drawer when navigating via links (excluding dropdown toggle buttons)
    mobileDrawer.querySelectorAll("a:not(.mobile-dropdown-toggle)").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(true));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("open")) {
        toggleDrawer(true);
        mobileToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && mobileDrawer.classList.contains("open")) {
        toggleDrawer(true);
      }
    }, { passive: true });
  }

  // Accessible Keyboard Dropdown Support
  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    item.addEventListener("mouseenter", () => {
      trigger.setAttribute("aria-expanded", "true");
    });
    item.addEventListener("mouseleave", () => {
      trigger.setAttribute("aria-expanded", "false");
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        item.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
        trigger.focus();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL & IMAGE SKELETON LOADERS
   -------------------------------------------------------------------------- */
function initScrollRevealAndImages() {
  // Mark media frames as loaded once images complete
  const mediaImages = document.querySelectorAll(".media-frame img");
  mediaImages.forEach((img) => {
    const frame = img.closest(".media-frame");
    if (!frame) return;
    if (img.complete) {
      frame.classList.add("loaded");
    } else {
      img.addEventListener("load", () => frame.classList.add("loaded"), { once: true });
      img.addEventListener("error", () => frame.classList.add("loaded"), { once: true });
    }
  });

  // IntersectionObserver for .reveal elements
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. SUBTLE 3D CARD TILT EFFECT (Disabled on Touch & Reduced Motion)
   -------------------------------------------------------------------------- */
function initTiltCards() {
  const cards = document.querySelectorAll(".tilt-card");
  if (!cards.length) return;

  const isTouch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isTouch || prefersReducedMotion) return;

  cards.forEach((card) => {
    let glare = card.querySelector(".tilt-card-glare");
    if (!glare) {
      glare = document.createElement("div");
      glare.className = "tilt-card-glare";
      glare.setAttribute("aria-hidden", "true");
      card.appendChild(glare);
    }

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5.5;
      const rotateY = ((x - centerX) / centerX) * 5.5;

      card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px)`;
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      glare.style.background = `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255, 248, 235, 0.22), transparent 65%)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/* --------------------------------------------------------------------------
   6. HOME 1 — INTERACTIVE EXPANDING SERVICE ACCORDION
   -------------------------------------------------------------------------- */
function initServiceAccordion() {
  const accordion = document.querySelector(".service-accordion");
  if (!accordion) return;

  const panels = accordion.querySelectorAll(".service-panel");
  panels.forEach((panel) => {
    const activate = () => {
      panels.forEach((p) => p.classList.remove("active"));
      panel.classList.add("active");
    };
    panel.addEventListener("mouseenter", activate);
    panel.addEventListener("click", activate);
    panel.addEventListener("focusin", activate);
  });
}

/* --------------------------------------------------------------------------
   7. HOME 2 — INTERACTIVE TABBED SPACE INSPIRATION
   -------------------------------------------------------------------------- */
function initSpaceTabs() {
  const tabList = document.querySelector(".space-tabs-nav");
  if (!tabList) return;

  const tabs = Array.from(tabList.querySelectorAll(".space-tab-btn"));
  const panels = Array.from(document.querySelectorAll(".space-tab-panel"));

  function activateTab(selectedTab, shouldFocus = false) {
    const targetId = selectedTab.getAttribute("aria-controls");
    tabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    panels.forEach((panel) => {
      const isMatch = panel.id === targetId;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });

    if (shouldFocus) selectedTab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab, false));
    tab.addEventListener("keydown", (e) => {
      let nextIndex = null;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") nextIndex = 0;
      if (e.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. HOME 2 — BEFORE & AFTER DRAG & SWIPE SLIDERS
   -------------------------------------------------------------------------- */
function initBeforeAfterSliders() {
  const sliders = document.querySelectorAll(".ba-slider");
  if (!sliders.length) return;

  sliders.forEach((slider) => {
    const range = slider.querySelector(".ba-range-input");
    let isDragging = false;

    const setPosition = (percent) => {
      const clamped = Math.max(5, Math.min(95, Math.round(percent * 10) / 10));
      slider.style.setProperty("--ba-pos", `${clamped}%`);
      if (range) {
        range.value = clamped;
        range.setAttribute("aria-valuenow", Math.round(clamped));
      }
      slider.setAttribute("aria-valuenow", Math.round(clamped));
    };

    const updateFromClientX = (clientX) => {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      const x = clientX - rect.left;
      const percent = (x / rect.width) * 100;
      setPosition(percent);
    };

    // 1. POINTER EVENTS (Desktop Mouse & Modern Stylus/Touch)
    slider.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      isDragging = true;
      slider.classList.add("is-dragging");
      try {
        slider.setPointerCapture(e.pointerId);
      } catch (_) {}
      updateFromClientX(e.clientX);
      e.preventDefault();
    });

    slider.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
      e.preventDefault();
    });

    const stopPointerDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      slider.classList.remove("is-dragging");
      try {
        if (e && e.pointerId) slider.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };

    slider.addEventListener("pointerup", stopPointerDrag);
    slider.addEventListener("pointercancel", stopPointerDrag);

    // 2. TOUCH EVENTS (Dedicated mobile & tablet swipe support)
    slider.addEventListener("touchstart", (e) => {
      if (!e.touches || !e.touches[0]) return;
      isDragging = true;
      slider.classList.add("is-dragging");
      updateFromClientX(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener("touchmove", (e) => {
      if (!isDragging || !e.touches || !e.touches[0]) return;
      updateFromClientX(e.touches[0].clientX);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    slider.addEventListener("touchend", () => {
      isDragging = false;
      slider.classList.remove("is-dragging");
    }, { passive: true });

    slider.addEventListener("touchcancel", () => {
      isDragging = false;
      slider.classList.remove("is-dragging");
    }, { passive: true });

    // 3. MOUSE EVENTS FALLBACK (Global mouse tracking)
    slider.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      isDragging = true;
      slider.classList.add("is-dragging");
      updateFromClientX(e.clientX);
      const onWindowMove = (we) => {
        if (!isDragging) return;
        updateFromClientX(we.clientX);
      };
      const onWindowUp = () => {
        isDragging = false;
        slider.classList.remove("is-dragging");
        window.removeEventListener("mousemove", onWindowMove);
        window.removeEventListener("mouseup", onWindowUp);
      };
      window.addEventListener("mousemove", onWindowMove);
      window.addEventListener("mouseup", onWindowUp);
    });

    // 4. KEYBOARD ACCESSIBILITY
    slider.setAttribute("tabindex", "0");
    slider.setAttribute("role", "slider");
    slider.setAttribute("aria-valuemin", "0");
    slider.setAttribute("aria-valuemax", "100");
    slider.setAttribute("aria-valuenow", "50");

    slider.addEventListener("keydown", (e) => {
      const current = parseFloat(slider.style.getPropertyValue("--ba-pos")) || 50;
      let next = current;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        next = Math.max(5, current - 5);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        next = Math.min(95, current + 5);
      } else if (e.key === "Home") {
        next = 5;
      } else if (e.key === "End") {
        next = 95;
      } else {
        return;
      }
      e.preventDefault();
      setPosition(next);
    });

    // 5. ENFORCE INITIAL 50% ALIGNMENT
    setPosition(50);
    if (range) {
      range.value = 50;
      range.addEventListener("input", () => {
        setPosition(parseFloat(range.value) || 50);
      });
      range.addEventListener("change", () => {
        setPosition(parseFloat(range.value) || 50);
      });
    }
  });
}

/* --------------------------------------------------------------------------
   9. HOME 2 — TESTIMONIALS CAROUSEL SLIDER
   -------------------------------------------------------------------------- */
function initTestimonialSlider() {
  const wrap = document.querySelector(".testimonial-slider-wrap");
  if (!wrap) return;

  const track = wrap.querySelector(".testimonial-track");
  const slides = Array.from(wrap.querySelectorAll(".testimonial-slide"));
  const prevBtn = wrap.querySelector(".slider-prev");
  const nextBtn = wrap.querySelector(".slider-next");
  const dots = Array.from(wrap.querySelectorAll(".slider-dot"));

  if (!track || !slides.length) return;
  let currentIndex = 0;

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const isRtl = document.documentElement.getAttribute("dir") === "rtl";
    const offset = isRtl ? currentIndex * 100 : -currentIndex * 100;
    track.style.transform = `translateX(${offset}%)`;

    slides.forEach((slide, idx) => {
      slide.setAttribute("aria-hidden", idx === currentIndex ? "false" : "true");
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
      dot.setAttribute("aria-selected", idx === currentIndex ? "true" : "false");
    });
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => goToSlide(idx));
  });

  // Touch swipe support
  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  track.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) goToSlide(currentIndex + 1);
        else goToSlide(currentIndex - 1);
      }
    },
    { passive: true }
  );

  window.addEventListener("formwood:dirchange", () => goToSlide(currentIndex));
  window.addEventListener("woodora:dirchange", () => goToSlide(currentIndex));
  goToSlide(0);
}

/* --------------------------------------------------------------------------
   10. GALLERY PAGE — CATEGORY FILTERS & FULL-SCREEN LIGHTBOX
   -------------------------------------------------------------------------- */
function initGalleryAndLightbox() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("gallery-lightbox");

  if (!galleryItems.length) return;

  // Filtering logic
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filterValue = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });

      galleryItems.forEach((item) => {
        const categories = (item.getAttribute("data-category") || "").split(" ");
        const matches = filterValue === "all" || categories.includes(filterValue);
        item.classList.toggle("hidden", !matches);
        if (matches) {
          item.classList.add("revealed");
        }
      });
    });
  });

  // Lightbox logic
  if (!lightbox) return;
  const lbImg = document.getElementById("lightbox-image");
  const lbTitle = document.getElementById("lightbox-title");
  const lbMeta = document.getElementById("lightbox-meta");
  const lbDesc = document.getElementById("lightbox-desc");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");

  let activeItems = galleryItems;
  let activeIndex = 0;
  let lastFocusedEl = null;

  function getVisibleItems() {
    return galleryItems.filter((item) => !item.classList.contains("hidden"));
  }

  function openLightbox(item) {
    lastFocusedEl = document.activeElement;
    activeItems = getVisibleItems();
    activeIndex = Math.max(0, activeItems.indexOf(item));
    updateLightboxSlide();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  function updateLightboxSlide() {
    const item = activeItems[activeIndex];
    if (!item) return;
    const imgEl = item.querySelector("img");
    const title = item.getAttribute("data-title") || "";
    const meta = item.getAttribute("data-room") || "";
    const desc = item.getAttribute("data-description") || "";

    if (lbImg && imgEl) {
      lbImg.src = imgEl.currentSrc || imgEl.src;
      lbImg.alt = imgEl.alt || title;
    }
    if (lbTitle) lbTitle.textContent = title;
    if (lbMeta) lbMeta.textContent = meta;
    if (lbDesc) lbDesc.textContent = desc;

    const lbCounter = document.getElementById("lightbox-counter");
    if (lbCounter) {
      lbCounter.textContent = `${activeIndex + 1} / ${activeItems.length}`;
    }
  }

  function stepLightbox(delta) {
    if (!activeItems.length) return;
    activeIndex = (activeIndex + delta + activeItems.length) % activeItems.length;
    updateLightboxSlide();
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (
      e.target === lightbox ||
      e.target.classList.contains("lightbox-stage") ||
      e.target.classList.contains("lightbox-modal")
    ) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Swipe inside lightbox
  let lbTouchX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      lbTouchX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].screenX - lbTouchX;
      if (Math.abs(dx) > 45) {
        if (dx < 0) stepLightbox(1);
        else stepLightbox(-1);
      }
    },
    { passive: true }
  );
}

/* --------------------------------------------------------------------------
   11. CONTACT PAGE — FAQ ACCORDION
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const contentId = trigger.getAttribute("aria-controls");
      const contentEl = contentId ? document.getElementById(contentId) : null;

      trigger.setAttribute("aria-expanded", isExpanded ? "false" : "true");
      if (contentEl) {
        contentEl.hidden = isExpanded;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   12. SITE VISIT BOOKING FORM VALIDATION & FILE PREVIEW
   -------------------------------------------------------------------------- */
function initForms() {
  // Reference Image Upload Preview
  const fileInput = document.getElementById("reference-upload");
  const previewList = document.getElementById("upload-preview-list");
  const dropzone = document.getElementById("upload-dropzone");

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => fileInput.click());
    dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.click();
      }
    });

    fileInput.addEventListener("change", () => {
      if (!previewList) return;
      previewList.innerHTML = "";
      const files = Array.from(fileInput.files || []).slice(0, 4);
      files.forEach((file) => {
        if (!file.type.startsWith("image/")) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const thumb = document.createElement("div");
          thumb.className = "upload-preview-thumb";
          const img = document.createElement("img");
          img.src = ev.target.result;
          img.alt = `Uploaded reference preview: ${file.name}`;
          thumb.appendChild(img);
          previewList.appendChild(thumb);
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // Site Visit Booking Form Validation
  const visitForm = document.getElementById("site-visit-form");
  if (visitForm) {
    // Set minimum date to today
    const dateField = visitForm.querySelector("#preferred-date");
    if (dateField) {
      const today = new Date().toISOString().split("T")[0];
      dateField.setAttribute("min", today);
    }

    visitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const requiredFields = visitForm.querySelectorAll("[required]");
      requiredFields.forEach((field) => {
        const errorEl = visitForm.querySelector(`[data-error-for="${field.id}"]`);
        let fieldValid = field.value.trim() !== "";

        if (fieldValid && field.type === "email") {
          fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        }
        if (fieldValid && field.type === "tel") {
          fieldValid = /^[+\d\s\-()]{7,20}$/.test(field.value.trim());
        }

        field.classList.toggle("invalid", !fieldValid);
        field.setAttribute("aria-invalid", !fieldValid ? "true" : "false");
        if (errorEl) {
          errorEl.classList.toggle("visible", !fieldValid);
        }
        if (!fieldValid) isValid = false;
      });

      const statusBanner = document.getElementById("form-status-banner");
      if (isValid && statusBanner) {
        statusBanner.className = "form-status-banner success";
        statusBanner.textContent =
          "Thank you! Your site visit request has been received. Our Senior Woodwork Consultant will contact you within 4 business hours to confirm your appointment.";
        visitForm.reset();
        if (previewList) previewList.innerHTML = "";
        statusBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // Footer Newsletter Forms
  const newsletterForms = document.querySelectorAll(".newsletter-mini-form");
  newsletterForms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const msg = form.querySelector(".newsletter-feedback");
      if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        if (msg) {
          msg.textContent = "Subscribed to Formwood Design Journal.";
          msg.style.color = "#C29B6B";
        }
        input.value = "";
      } else if (msg) {
        msg.textContent = "Please enter a valid email address.";
        msg.style.color = "#E58B7B";
      }
    });
  });
}

/* --------------------------------------------------------------------------
   13. LEGAL POLICY MODAL (Privacy Policy & Terms)
   -------------------------------------------------------------------------- */
function initPolicyModal() {
  const triggers = document.querySelectorAll("[data-policy-trigger]");
  const modal = document.getElementById("policy-modal");
  if (!triggers.length || !modal) return;

  const titleEl = document.getElementById("policy-modal-title");
  const bodyEl = document.getElementById("policy-modal-body");
  const closeBtn = modal.querySelector("[data-policy-close]");

  const POLICIES = {
    privacy: {
      title: "Privacy Policy — Formwood Studio",
      html: `<p>At <strong>Formwood – Custom Interior &amp; Architectural Woodwork Studio</strong>, we respect your privacy and safeguard all personal details shared during site visit bookings and design consultations.</p>
      <p><strong>Information We Collect:</strong> Name, phone number, email address, property location, architectural floor plans, and reference photographs submitted voluntarily through our consultation forms.</p>
      <p><strong>How We Use Your Data:</strong> Exclusively to schedule on-site measurements, prepare custom woodwork quotations, and communicate project milestones. We never sell or lease client data to third-party marketers.</p>`
    },
    terms: {
      title: "Terms & Conditions — Formwood Studio",
      html: `<p>All custom woodwork designs, 3D shop drawings, and material specifications prepared by <strong>Formwood Studio</strong> remain the intellectual property of the studio until project commissioning.</p>
      <p><strong>Warranty &amp; Craftsmanship Guarantee:</strong> Our custom wardrobes, modular kitchens, doors, and architectural millwork carry a 10-year structural warranty on marine-grade calibrated plywood and seasoned solid timber, alongside manufacturer warranties on architectural hardware.</p>
      <p><strong>Site Visit Bookings:</strong> Initial site consultations and primary measurements within our service metropolitan regions are complimentary.</p>`
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const key = btn.getAttribute("data-policy-trigger");
      const data = POLICIES[key] || POLICIES.privacy;
      if (titleEl) titleEl.textContent = data.title;
      if (bodyEl) bodyEl.innerHTML = data.html;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    });
  });

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

/* --------------------------------------------------------------------------
   14. COMING SOON COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initCountdown() {
  const countdownEl = document.getElementById("launch-countdown");
  if (!countdownEl) return;

  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  // Target date: 24 days from current visit
  const targetTime = Date.now() + 24 * 24 * 60 * 60 * 1000 + 14 * 3600 * 1000;

  function tick() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(d).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(h).padStart(2, "0");
    if (minsEl) minsEl.textContent = String(m).padStart(2, "0");
    if (secsEl) secsEl.textContent = String(s).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

/* --------------------------------------------------------------------------
   15. SCROLL TO TOP (BACK TO TOP) BUTTON
   -------------------------------------------------------------------------- */
function initScrollToTop() {
  let btn = document.getElementById("scroll-to-top");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "scroll-to-top";
    btn.className = "scroll-to-top";
    btn.setAttribute("aria-label", "Scroll to top of page");
    btn.setAttribute("title", "Scroll to top");
    btn.innerHTML = '<span data-icon="arrow-up"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg></span>';
    document.body.appendChild(btn);
  }
  // Ensure icon is rendered
  renderIcons(btn);

  const toggleVisibility = () => {
    if (window.scrollY > 320) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* --------------------------------------------------------------------------
   INITIALIZE ALL MODULES ON DOM READY
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderIcons();
  initThemeAndDirection();
  initNavigation();
  initScrollRevealAndImages();
  initTiltCards();
  initServiceAccordion();
  initSpaceTabs();
  initBeforeAfterSliders();
  initTestimonialSlider();
  initGalleryAndLightbox();
  initFaqAccordion();
  initForms();
  initPolicyModal();
  initCountdown();
  initScrollToTop();
});

