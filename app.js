const state = {
  topic: "all",
  query: "",
  year: "all",
};

function applyPublicationFilters() {
  const container = document.getElementById("all-publications");
  if (!container) return;

  const cards = container.querySelectorAll(".pub-card");
  const countEl = document.getElementById("pub-count");
  const emptyEl = document.getElementById("pub-empty");
  const q = state.query.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const topics = (card.dataset.topics || "").split(/\s+/).filter(Boolean);
    const year = card.dataset.year || "";
    const searchable = (card.dataset.search || card.textContent || "").toLowerCase();

    const matchesTopic = state.topic === "all" || topics.includes(state.topic);
    const matchesYear = state.year === "all" || year === state.year;
    const matchesQuery = !q || searchable.includes(q);

    const visible = matchesTopic && matchesYear && matchesQuery;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  if (countEl) {
    countEl.textContent = `${visibleCount} ${visibleCount === 1 ? "publication" : "publications"}`;
  }

  if (emptyEl) {
    emptyEl.hidden = visibleCount > 0;
  }
}

function initFilters() {
  const container = document.getElementById("all-publications");
  if (!container) return;

  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.topic = tab.dataset.topic || "all";
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
      applyPublicationFilters();
    });
  });

  const searchInput = document.getElementById("pub-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      applyPublicationFilters();
    });
  }

  const yearSelect = document.getElementById("pub-year");
  if (yearSelect) {
    yearSelect.addEventListener("change", (e) => {
      state.year = e.target.value;
      applyPublicationFilters();
    });
  }

  applyPublicationFilters();
}

function initTldrToggles() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".tldr-toggle");
    if (!btn) return;
    const targetId = btn.getAttribute("aria-controls");
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    btn.classList.toggle("is-open", willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
  });
}

function initBibtexCopy() {
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy-target]");
    if (!btn) return;
    const targetId = btn.getAttribute("data-copy-target");
    const target = targetId ? document.getElementById(targetId) : null;
    if (!target) return;

    const text = target.textContent || "";
    const originalLabel = btn.dataset.originalLabel || btn.textContent;
    btn.dataset.originalLabel = originalLabel;

    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied ✓";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(target);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
      btn.textContent = "Selected";
    }

    window.setTimeout(() => {
      btn.textContent = originalLabel;
    }, 1800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initTldrToggles();
  initBibtexCopy();
});
