const PUBLICATIONS = [
  {
    title: "TimelineBench: Evaluating Video-Editing Agents on Editable Project States",
    authors: ["Cheyon Jin*", "Jungwoo Yang*", "Injin Kong", "Yohan Jo"],
    venue: "ICLR 2027",
    venueType: "conference",
    year: 2027,
    topics: ["agents"],
    selected: false,
    summary:
      "Introduces a benchmark for evaluating interactive video-editing agents directly on editable project states.",
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=5GGLZvMduy" }],
  },
  {
    title:
      "Can MLLMs Reason About Visual Persuasion? Evaluating the Efficacy and Faithfulness of Reasoning",
    authors: ["Naeun Lee", "Hyunjong Kim", "Sunghwan Choi", "Injin Kong", "Yohan Jo"],
    venue: "ICLR 2027",
    venueType: "conference",
    award: "ECCV VisPer Workshop 2026 Oral",
    year: 2027,
    topics: ["agents", "space"],
    selected: false,
    summary:
      "Evaluates whether multimodal large language models reason effectively and faithfully from visual evidence in persuasion tasks.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2605.08965" }],
  },
  {
    title:
      "Unmask the State: When Does State Adaptation Matter for Masked Diffusion Language Models",
    authors: ["Injin Kong", "Sunghwan Choi", "Yohan Jo"],
    venue: "Preprint 2026",
    venueType: "preprint",
    year: 2026,
    topics: ["diffusion"],
    selected: true,
    summary:
      "Organizes masked diffusion inference along five axes and introduces selective state adaptation via lightweight detectors that adapt only when strategy reversals yield high utility gains.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.33355" }],
  },
  {
    title:
      "Where Should Diffusion Enter a Language Model? Geometry-Guided Hidden-State Replacement",
    authors: ["Injin Kong", "Hyoungjoon Lee", "Yohan Jo"],
    venue: "ICML FoGen Workshop 2026",
    venueType: "workshop",
    year: 2026,
    topics: ["space", "diffusion"],
    selected: true,
    summary:
      "Analyzes the geometry of pretrained Transformer hidden-state spaces to determine where continuous diffusion should enter the network and replace prefix computation.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2605.14368" }],
  },
  {
    title:
      "Mechanism Shift During Post-training from Autoregressive to Masked Diffusion Language Models",
    authors: ["Injin Kong*", "Hyoungjoon Lee*", "Yohan Jo"],
    venue: "EMNLP 2026",
    venueType: "conference",
    year: 2026,
    topics: ["space", "diffusion"],
    selected: true,
    summary:
      "Compares internal representations and circuits before and after diffusion post-training, revealing how computation shifts toward earlier layers on globally constrained tasks.",
    links: [
      { label: "ACL Anthology", url: "https://aclanthology.org/2026.emnlp-main.1072/" },
      { label: "arXiv", url: "https://arxiv.org/abs/2601.14758" },
      { label: "GitHub", url: "https://github.com/holi-lab/Mechanism-Shift" },
    ],
  },
  {
    title:
      "Dual Mechanisms of Value Expression: Intrinsic vs. Prompted Values in Large Language Models",
    authors: ["Jongwook Han*", "Jongwon Lim*", "Injin Kong", "Yohan Jo"],
    venue: "ICML 2026",
    venueType: "conference",
    year: 2026,
    topics: ["space"],
    selected: true,
    summary:
      "Investigates internal mechanisms behind value expression in LLMs, showing how similar behavioral outputs can arise from distinct intrinsic and prompt-induced circuits.",
    links: [
      { label: "PMLR", url: "https://proceedings.mlr.press/v306/han26q.html" },
      { label: "arXiv", url: "https://arxiv.org/abs/2509.24319" },
      { label: "GitHub", url: "https://github.com/holi-lab/ValueMechanism" },
    ],
  },
  {
    title: "SelfSearch: Reward-Free Search for Self-Improving Agents",
    authors: ["Jungwoo Yang", "Injin Kong", "Yohan Jo"],
    venue: "Preprint 2026",
    venueType: "preprint",
    year: 2026,
    topics: ["agents"],
    selected: false,
    summary:
      "Proposes a reward-free search procedure where LLM agents improve themselves using records of previous self-modification episodes.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.37968" }],
  },
  {
    title: "Style Extraction on Text Embeddings Using VAE and Parallel Dataset",
    authors: ["Injin Kong", "Shinyee Kang", "Yuna Park", "Sooyong Kim", "Sanghyun Park"],
    venue: "Preprint 2025",
    venueType: "preprint",
    year: 2025,
    topics: ["space"],
    selected: false,
    summary:
      "Proposes a VAE-based method for disentangling and extracting style structure within text embedding spaces using a parallel dataset.",
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2502.08668" }],
  },
];

const state = {
  topic: "all",
  query: "",
  year: "all",
};

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatAuthors(authors) {
  return authors
    .map((name) => {
      const safe = escapeHtml(name);
      return name.startsWith("Injin Kong") ? `<strong>${safe}</strong>` : safe;
    })
    .join(", ");
}

function renderPubCard(pub, idPrefix, index) {
  const primaryLink = pub.links[0]?.url;
  const titleHtml = primaryLink
    ? `<a href="${escapeHtml(primaryLink)}" target="_blank" rel="noreferrer">${escapeHtml(pub.title)}</a>`
    : escapeHtml(pub.title);

  const badgeClass =
    pub.venueType === "conference"
      ? "venue-conference"
      : pub.venueType === "workshop"
        ? "venue-workshop"
        : "venue-preprint";

  const awardHtml = pub.award
    ? `<span class="pub-award">${escapeHtml(pub.award)}</span>`
    : "";

  const tldrId = `tldr-${idPrefix}-${index}`;
  const linkBtns = pub.links
    .map(
      (l) =>
        `<a class="pub-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noreferrer">${escapeHtml(l.label)}</a>`
    )
    .join("");

  const tldrBtn = pub.summary
    ? `<button type="button" class="pub-btn tldr-toggle" aria-expanded="false" aria-controls="${tldrId}">TL;DR <span class="tldr-caret" aria-hidden="true">▾</span></button>`
    : "";

  const tldrBox = pub.summary
    ? `<div id="${tldrId}" class="pub-tldr" hidden><span class="tldr-label">TL;DR</span> ${escapeHtml(pub.summary)}</div>`
    : "";

  return `
    <article class="pub-card">
      <div class="pub-top">
        <span class="venue-badge ${badgeClass}">${escapeHtml(pub.venue)}</span>
        ${awardHtml}
      </div>
      <h3 class="pub-title">${titleHtml}</h3>
      <p class="pub-authors">${formatAuthors(pub.authors)}</p>
      <div class="pub-links">${linkBtns}${tldrBtn}</div>
      ${tldrBox}
    </article>
  `;
}

function renderSelectedPublications() {
  const container = document.getElementById("selected-publications");
  if (!container) return;
  const selected = PUBLICATIONS.filter((p) => p.selected);
  container.innerHTML = selected.map((pub, i) => renderPubCard(pub, "sel", i)).join("");
}

function renderAllPublications() {
  const container = document.getElementById("all-publications");
  const countEl = document.getElementById("pub-count");
  if (!container) return;

  const q = state.query.trim().toLowerCase();
  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesTopic = state.topic === "all" || pub.topics.includes(state.topic);
    const matchesYear = state.year === "all" || String(pub.year) === state.year;
    const matchesQuery =
      !q ||
      pub.title.toLowerCase().includes(q) ||
      pub.authors.some((a) => a.toLowerCase().includes(q)) ||
      pub.venue.toLowerCase().includes(q) ||
      (pub.award && pub.award.toLowerCase().includes(q)) ||
      pub.summary.toLowerCase().includes(q);
    return matchesTopic && matchesYear && matchesQuery;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "publication" : "publications"}`;
  }

  if (filtered.length === 0) {
    container.innerHTML =
      '<div class="empty-state">No publications match the current filter.</div>';
    return;
  }

  container.innerHTML = filtered.map((pub, i) => renderPubCard(pub, "all", i)).join("");
}

function parseRoute() {
  const hash = (window.location.hash || "#/").replace(/^#\/?/, "").toLowerCase();
  if (hash === "research" || hash === "papers") return "research";
  if (hash === "news") return "news";
  if (hash === "cv") return "cv";
  return "home";
}

function applyRoute(route) {
  const views = document.querySelectorAll(".page-view");
  views.forEach((el) => {
    const isMatch = el.dataset.view === route;
    el.hidden = !isMatch;
    el.classList.toggle("is-active", isMatch);
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    const isMatch = link.dataset.route === route;
    link.classList.toggle("is-active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const titles = {
    home: "Injin Kong",
    research: "Injin Kong — Research",
    news: "Injin Kong — News",
    cv: "Injin Kong — CV",
  };
  document.title = titles[route] || "Injin Kong";
  window.scrollTo({ top: 0, behavior: "instant" });
}

function initFilters() {
  const tabs = document.querySelectorAll(".filter-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.topic = tab.dataset.topic || "all";
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-pressed", String(active));
      });
      renderAllPublications();
    });
  });

  const searchInput = document.getElementById("pub-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderAllPublications();
    });
  }

  const yearSelect = document.getElementById("pub-year");
  if (yearSelect) {
    yearSelect.addEventListener("change", (e) => {
      state.year = e.target.value;
      renderAllPublications();
    });
  }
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

document.addEventListener("DOMContentLoaded", () => {
  renderSelectedPublications();
  renderAllPublications();
  initFilters();
  initTldrToggles();

  if (!window.location.hash) {
    history.replaceState(null, "", "#/");
  }
  applyRoute(parseRoute());

  window.addEventListener("hashchange", () => {
    applyRoute(parseRoute());
  });
});
