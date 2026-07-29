(() => {
  const tabs = ["home", "privacy", "about"];
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function normalizeTab(raw) {
    const value = (raw || "").replace(/^#/, "").toLowerCase();
    return tabs.includes(value) ? value : "home";
  }

  function setTab(tabName, { updateHash = true } = {}) {
    const tab = normalizeTab(tabName);

    document.querySelectorAll(".tabs [role='tab']").forEach((btn) => {
      const selected = btn.dataset.tab === tab;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
    });

    document.querySelectorAll(".panel").forEach((panel) => {
      const active = panel.id === `panel-${tab}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });

    if (updateHash) {
      const next = `#${tab}`;
      if (location.hash !== next) {
        history.replaceState(null, "", next);
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.addEventListener("click", (event) => {
      const tab = el.dataset.tab;
      if (!tab) return;
      if (el.tagName === "A" || el.tagName === "BUTTON") {
        event.preventDefault();
      }
      setTab(tab);
    });
  });

  window.addEventListener("hashchange", () => {
    setTab(location.hash, { updateHash: false });
  });

  setTab(location.hash || "home", { updateHash: true });
})();
