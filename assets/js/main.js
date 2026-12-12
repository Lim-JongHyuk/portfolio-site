/* Shared interactions. Plain JavaScript, no framework, bundler, or network fetch. */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const themeButtons = [...document.querySelectorAll("[data-theme-toggle]")];
  const moonIcon = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="19.5" fill="none" stroke="#C8C8C8"/><path d="M20.6 14.7c-3.4.8-5.5 4.2-4.7 7.6.8 3.4 4.2 5.5 7.6 4.7-2.4-1.1-4-3.5-4-6.2s1.6-5.1 4-6.2c-1-.2-2-.2-2.9.1Z" fill="#202020"/></svg>`;
  const sunIcon = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="19.5" fill="none" stroke="#C8C8C8"/><circle cx="20" cy="20" r="4.4" fill="none" stroke="#202020" stroke-width="1.3"/><path d="M20 11.7v2.4M20 25.9v2.4M28.3 20h-2.4M14.1 20h-2.4M25.87 14.13l-1.7 1.7M15.83 24.17l-1.7 1.7M25.87 25.87l-1.7-1.7M15.83 15.83l-1.7-1.7" fill="none" stroke="#202020" stroke-width="1.3" stroke-linecap="round"/></svg>`;
  const updateThemeButtons = () => {
    const dark = document.documentElement.classList.contains("dark");
    themeButtons.forEach(button => {
      button.innerHTML = dark ? sunIcon : moonIcon;
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("aria-pressed", String(dark));
    });
  };
  themeButtons.forEach(button => button.addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* Theme still works without storage. */ }
    updateThemeButtons();
  }));
  updateThemeButtons();
  window.addEventListener("storage", event => {
    if (event.key !== "theme") return;
    document.documentElement.classList.toggle("dark", event.newValue === "dark");
    updateThemeButtons();
  });

  const menu = document.querySelector("#site-menu");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  if (menu && menuToggle) {
    const restoreMenu = () => {
      document.body.style.overflow = "";
      menuToggle.setAttribute("aria-expanded", "false");
    };
    menuToggle.addEventListener("click", () => {
      if (menu.open) return menu.close();
      menu.showModal();
      document.body.style.overflow = "hidden";
      menuToggle.setAttribute("aria-expanded", "true");
    });
    menu.querySelector("[data-menu-close]").addEventListener("click", () => menu.close());
    menu.addEventListener("close", restoreMenu);
    menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => menu.close()));
    window.matchMedia("(min-width: 1024px)").addEventListener("change", event => {
      if (event.matches && menu.open) menu.close();
    });
  }

  document.querySelectorAll("[data-accordion]").forEach(button => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    panel.hidden = true;
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      panel.hidden = !panel.hidden;
      button.setAttribute("aria-expanded", String(!panel.hidden));
    });
  });

  const filters = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-project-card]")];
  const filterStatus = document.querySelector("[data-filter-status]");
  const selected = { category: "All", industry: "All" };
  const updateFilters = () => {
    let count = 0;
    cards.forEach(card => {
      card.hidden = !Object.entries(selected).every(([key, value]) => value === "All" || card.dataset[key] === value);
      if (!card.hidden) count++;
    });
    filters.forEach(button => button.setAttribute("aria-pressed", String(selected[button.dataset.filter] === button.dataset.value)));
    if (filterStatus) filterStatus.textContent = count ? `${count}개의 프로젝트` : "선택한 조건에 맞는 프로젝트가 없습니다. 다른 조건을 선택해 주세요.";
  };
  if (filters.length) {
    const params = new URLSearchParams(window.location.search);
    for (const key of Object.keys(selected)) {
      const value = params.get(key);
      if (filters.some(button => button.dataset.filter === key && button.dataset.value === value)) selected[key] = value;
    }
    updateFilters();
    filters.forEach(button => button.addEventListener("click", () => {
      selected[button.dataset.filter] = button.dataset.value;
      updateFilters();
      const url = new URL(window.location.href);
      for (const [key, value] of Object.entries(selected)) {
        if (value === "All") url.searchParams.delete(key);
        else url.searchParams.set(key, value);
      }
      try { history.replaceState(null, "", url); } catch { /* Local-file browsers may restrict history. */ }
    }));
  }

  const headline = document.querySelector("[data-typewriter-text]");
  if (headline) {
    const full = headline.textContent;
    let length = 0;
    let deleting = false;
    let timer;
    const tick = () => {
      if (reducedMotion.matches) { headline.textContent = full; return; }
      if (document.hidden) { timer = setTimeout(tick, 500); return; }
      length += deleting ? -1 : 1;
      headline.textContent = full.slice(0, length);
      let delay = deleting ? 22 : 40;
      if (length === full.length) { deleting = true; delay = 2200; }
      if (length === 0) { deleting = false; delay = 600; }
      timer = setTimeout(tick, delay);
    };
    const restart = () => {
      clearTimeout(timer);
      headline.textContent = full;
      if (!reducedMotion.matches) { length = 0; deleting = false; timer = setTimeout(tick, 600); }
    };
    reducedMotion.addEventListener("change", restart);
    restart();
  }

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.04 });
    document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
  }

  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) contactForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const fields = new FormData(contactForm);
    const subject = `포트폴리오 문의 — ${String(fields.get("name")).trim()}`;
    const body = `이름: ${fields.get("name")}\n이메일: ${fields.get("email")}\n\n${fields.get("message")}`;
    window.location.href = `mailto:whd1232132@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    contactForm.querySelector("[data-form-status]").textContent = "이메일 앱에서 내용을 확인하고 전송해 주세요. 앱이 열리지 않으면 whd1232132@gmail.com으로 직접 보내주세요.";
  });
})();
