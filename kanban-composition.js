(() => {
  "use strict";

  const STAGES = Object.freeze([
    Object.freeze({ id:"idea", label:"Ideas", icon:"layers", zone:3 }),
    Object.freeze({ id:"script", label:"Scripting", icon:"file-text", zone:2 }),
    Object.freeze({ id:"storyboard", label:"Storyboard", icon:"layout-dashboard", zone:9 }),
    Object.freeze({ id:"filming", label:"Filming", icon:"video", zone:8 }),
    Object.freeze({ id:"editing", label:"Editing", icon:"image", zone:7 }),
    Object.freeze({ id:"review", label:"Review", icon:"search", zone:10 }),
    Object.freeze({ id:"published", label:"Published", icon:"check", zone:5 })
  ]);

  const DEFAULT_CARDS = Object.freeze([
    Object.freeze({ id:"k1", title:"The Camera Move That Changed Cinema", stage:"idea", format:"Long-form", priority:2, owner:"CB", tags:["History","Hook"], overdue:false }),
    Object.freeze({ id:"k2", title:"Silent Era Special Effects, Explained", stage:"idea", format:"Long-form", priority:1, owner:"CB", tags:["History","VFX"], overdue:false }),
    Object.freeze({ id:"k3", title:"60s Hook: This Shot Broke Editors", stage:"idea", format:"Short", priority:3, owner:"JM", tags:["Shorts"], overdue:false }),
    Object.freeze({ id:"k4", title:"Ep. 12: Technicolor's Secret Process", stage:"script", format:"Long-form", priority:2, owner:"CB", tags:["History","Script"], overdue:false }),
    Object.freeze({ id:"k5", title:"Q&A Live: Editing Your Questions", stage:"script", format:"Live", priority:1, owner:"JM", tags:["Community"], overdue:false }),
    Object.freeze({ id:"k6", title:"How Montage Theory Was Invented", stage:"storyboard", format:"Long-form", priority:3, owner:"CB", tags:["History"], overdue:false }),
    Object.freeze({ id:"k7", title:"The Rise of the Jump Cut", stage:"filming", format:"Long-form", priority:2, owner:"CB", tags:["History","Filming"], overdue:false }),
    Object.freeze({ id:"k8", title:"Shorts Batch: 5 Film Facts", stage:"filming", format:"Short", priority:1, owner:"JM", tags:["Shorts"], overdue:true }),
    Object.freeze({ id:"k9", title:"Ep. 11: Sound Design Before Sound", stage:"editing", format:"Long-form", priority:3, owner:"CB", tags:["History"], overdue:true }),
    Object.freeze({ id:"k10", title:"The First Special Effects Shot Ever", stage:"review", format:"Long-form", priority:2, owner:"CB", tags:["History"], overdue:false }),
    Object.freeze({ id:"k11", title:"Ep. 10: Birth of the Close-Up", stage:"published", format:"Long-form", priority:1, owner:"CB", tags:["History"], overdue:false })
  ]);

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[character]);

  function requireDonors() {
    const missing = [
      ["StudioDividedCellButtons", window.StudioDividedCellButtons?.create && window.StudioDividedCellButtons?.bind],
      ["StudioInitialsRail", window.StudioInitialsRail?.create],
      ["StudioStatGrid", window.StudioStatGrid?.create],
      ["StudioChecklistSizing", window.StudioChecklistSizing?.resolveCompositionTier && window.StudioChecklistSizing?.resolveChildTier],
      ["StudioSpectrumTag", Array.isArray(window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06) && window.StudioSpectrumTag.VT_SPECTRUM_PALETTE_06.length === 12 && typeof window.StudioSpectrumTag?.getAlphabeticalSpectrumColor === "function"],
      ["StudioIcon", window.StudioIcon?.rail]
    ].filter(([, ready]) => !ready).map(([name]) => name);
    if (missing.length) throw new Error("Kanban composition requires canonical donors: " + missing.join(", "));
  }

  function resolveChildTier(originTier, compositionTier) {
    return window.StudioChecklistSizing.resolveChildTier(originTier, compositionTier);
  }

  function cloneCards(cards) {
    if (!Array.isArray(cards)) throw new TypeError("Kanban cards must be an array.");
    return cards.map((card, index) => {
      const stage = STAGES.some(item => item.id === card.stage) ? card.stage : "idea";
      const priority = Math.max(0, Math.min(5, Number(card.priority) || 0));
      const id = String(card.id ?? "card-" + (index + 1));
      const owner = String(card.owner ?? "").trim().replace(/\s+/g, "").toUpperCase();
      if (owner && (Array.from(owner).length > 3)) throw new RangeError("Kanban owner initials must contain one to three characters.");
      return {
        id, title:String(card.title ?? "Untitled").trim() || "Untitled",
        stage, format:String(card.format ?? "Long-form"),
        priority, owner, tags:Array.isArray(card.tags) ? card.tags.map(String) : [],
        overdue:Boolean(card.overdue)
      };
    });
  }

  function statsFor(cards) {
    return [
      { icon:"layers", value:String(cards.length), label:"Total cards", zone:7 },
      { icon:"video", value:String(cards.filter(card => !["idea","published"].includes(card.stage)).length), label:"In production", zone:8 },
      { icon:"alert", value:String(cards.filter(card => card.overdue && card.stage !== "published").length), label:"Overdue", zone:0 },
      { icon:"badge", value:String(cards.filter(card => card.stage === "published").length), label:"Published", zone:5 }
    ];
  }

  function priorityMarkup(card, compositionTier) {
    const miniTier = resolveChildTier("mini",compositionTier);
    return window.StudioDividedCellButtons.create({
      split:"none", cellCount:5, value:card.priority, label:"Priority",
      size:miniTier, sizeTierOrigin:"mini", sizeTierScaling:"preserve-ratio"
    });
  }

  function ownerBadge(card, compositionTier) {
    if (!card.owner) return "";
    const miniTier = resolveChildTier("mini",compositionTier);
    const badge = window.StudioInitialsRail.create({
      initials:card.owner, ownerLabel:"Owner"
    });
    badge.dataset.size = miniTier;
    badge.dataset.sizeTierOrigin = "mini";
    badge.dataset.sizeTierScaling = "preserve-ratio";
    return badge.outerHTML;
  }

  function cardMarkup(card, compositionTier) {
    const miniTier = resolveChildTier("mini",compositionTier);
    const tags = card.tags.map(tag => {
      const hue = window.StudioSpectrumTag.getAlphabeticalSpectrumColor(tag);
      return '<span class="sc-kanban-tag" data-size="' + miniTier + '" data-size-tier-origin="mini" data-size-tier-scaling="preserve-ratio" style="--sc-kanban-tag-color:' + hue + '">' + escapeHTML(tag) + '</span>';
    }).join("");
    return '<article class="sc-kanban-card" data-card-id="' + escapeHTML(card.id) +
      '" data-size="' + compositionTier + '" draggable="true" tabindex="0" role="group" aria-label="' +
      escapeHTML(card.title + ". " + card.format + ". Priority " + card.priority + " of 5.") + '">' +
      '<div class="sc-kanban-card-head"><span class="sc-kanban-format" data-size="' + miniTier + '" data-size-tier-origin="mini" data-size-tier-scaling="preserve-ratio">' + escapeHTML(card.format) +
      '</span><h3 class="sc-kanban-card-title" data-size="' + miniTier + '" data-size-tier-origin="mini" data-size-tier-scaling="preserve-ratio">' + escapeHTML(card.title) + '</h3></div>' +
      '<div class="sc-kanban-priority">' + priorityMarkup(card,compositionTier) + '</div>' +
      '<div class="sc-kanban-card-foot">' + ownerBadge(card,compositionTier) +
      '<div class="sc-kanban-tags">' + tags + '</div>' +
      (card.overdue && card.stage !== "published" ? '<span class="sc-kanban-overdue" data-size="' + miniTier + '" data-size-tier-origin="mini" data-size-tier-scaling="preserve-ratio" style="--sc-kanban-tag-color:' + window.StudioSpectrumTag.VT_SPECTRUM_PALETTE_06[0] + '">OVERDUE</span>' : "") +
      '</div></article>';
  }

  function create({ cards = DEFAULT_CARDS, size = "standard", onCardMove, onPriorityChange } = {}) {
    requireDonors();
    const state = { cards:cloneCards(cards), search:"", dragId:null };
    const composition = document.createElement("section");
    composition.className = "sc-section sc-tier-scope sc-kanban-composition";
    composition.dataset.primitive = "StudioKanbanComposition";
    const selectedTier = window.StudioChecklistSizing.resolveCompositionTier(size);
    composition.dataset.size = selectedTier;
    composition.dataset.sizeTierScope = "composition";
    composition.dataset.sizeTierBase = "standard";
    composition.dataset.sizeTierPolicy = "preserve-ratios";
    composition.dataset.compositionReferenceTier = "standard";
    composition.setAttribute("aria-label","Kanban content pipeline composition");
    composition.innerHTML =
      '<div class="sc-kanban-toolbar"><div><h2 data-size="' + selectedTier + '" data-size-tier-origin="standard" data-size-tier-scaling="follow-base">CONTENT PIPELINE</h2><p data-size="' + resolveChildTier("micro",selectedTier) + '" data-size-tier-origin="micro" data-size-tier-scaling="preserve-ratio">IDEAS TO PUBLISHED · DRAG TO MOVE · PRIORITY CELLS EDIT IN PLACE</p></div>' +
      '<label class="sc-kanban-search-wrap"><span class="sc-kanban-search-label" data-size="' + resolveChildTier("mini",selectedTier) + '" data-size-tier-origin="mini" data-size-tier-scaling="preserve-ratio">SEARCH CARDS</span>' +
      '<input class="sc-input sc-kanban-search" data-size="' + resolveChildTier("compact",selectedTier) + '" data-size-tier-origin="compact" data-size-tier-scaling="preserve-ratio" type="search" placeholder="TITLE, OWNER OR TAG" aria-label="Search Kanban cards"></label></div>' +
      '<div class="sc-kanban-stats"></div>' +
      '<div class="sc-kanban-board" role="region" aria-label="Content pipeline board"></div>';

    const stats = window.StudioStatGrid.create({ stats:statsFor(state.cards), size:composition.dataset.size });
    stats.classList.add("sc-kanban-stats-grid");
    stats.setAttribute("aria-label","Kanban statistics");
    composition.querySelector(".sc-kanban-stats").append(stats);

    const board = composition.querySelector(".sc-kanban-board");
    const palette = window.StudioSpectrumTag.VT_SPECTRUM_PALETTE_06;

    function visibleCards(stageId) {
      const query = state.search.toLowerCase();
      return state.cards.filter(card => card.stage === stageId &&
        (!query || [card.title,card.owner,card.format,...card.tags].join(" ").toLowerCase().includes(query)));
    }

    function renderBoard() {
      const compositionTier = composition.dataset.size || "standard";
      const columnTier = resolveChildTier("compact",compositionTier);
      board.innerHTML = STAGES.map(stage => {
        const cardsInStage = visibleCards(stage.id);
        return '<div class="sc-kanban-column" data-stage="' + stage.id + '">' +
          '<section class="sc-module" data-size="' + columnTier + '" data-size-tier-origin="compact" data-size-tier-scaling="preserve-ratio" style="--sc-kanban-zone-primary:' + palette[stage.zone] + ';--sc-kanban-zone-secondary:' + palette[(stage.zone + 6) % palette.length] + '" aria-label="' + stage.label + '">' +
          '<div class="sc-module-head sc-split-control" data-split="double">' + window.StudioIcon.rail(stage.icon,"start") + '<span class="sc-module-title">' + stage.label + '</span>' +
          '<span class="sc-rail sc-kanban-count" data-rail="end" aria-label="' + cardsInStage.length + ' cards">' + cardsInStage.length + '</span></div>' +
          '<div class="sc-kanban-column-list" data-stage-list="' + stage.id + '">' +
          (cardsInStage.length ? cardsInStage.map(card => cardMarkup(card,compositionTier)).join("") : '<div class="sc-kanban-empty" role="presentation">DROP HERE</div>') +
          '</div></section></div>';
      }).join("");
      window.StudioDividedCellButtons.bind(composition);
    }

    function refreshStats() {
      const replacement = window.StudioStatGrid.create({ stats:statsFor(state.cards), size:composition.dataset.size || "standard" });
      replacement.classList.add("sc-kanban-stats-grid");
      replacement.setAttribute("aria-label","Kanban statistics");
      composition.querySelector(".sc-kanban-stats").replaceChildren(replacement);
    }

    composition.addEventListener("input", event => {
      if (event.target.matches(".sc-kanban-search")) {
        state.search = event.target.value.trim();
        renderBoard();
      }
    });

    composition.addEventListener("studio:change", event => {
      const control = event.target.closest?.("[data-vt-studio-divided-cells]");
      const cardNode = control?.closest("[data-card-id]");
      if (!control || !cardNode) return;
      const card = state.cards.find(item => item.id === cardNode.dataset.cardId);
      if (!card) return;
      card.priority = Number(event.detail?.value) || 0;
      cardNode.setAttribute("aria-label", card.title + ". " + card.format + ". Priority " + card.priority + " of 5.");
      if (typeof onPriorityChange === "function") onPriorityChange({ card:{...card}, value:card.priority });
    });

    composition.addEventListener("dragstart", event => {
      if (event.target.closest?.("button,input,a,[data-vt-studio-divided-cells]")) {
        event.preventDefault();
        return;
      }
      const card = event.target.closest?.("[data-card-id]");
      if (!card) return;
      state.dragId = card.dataset.cardId;
      card.dataset.dragging = "true";
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", state.dragId);
      }
    });

    composition.addEventListener("keydown", event => {
      if (event.target.closest?.("[data-vt-studio-divided-cells],button,input")) return;
      const cardNode = event.target.closest?.("[data-card-id]");
      if (!cardNode || !event.altKey || !["ArrowLeft","ArrowRight"].includes(event.key)) return;
      const card = state.cards.find(item => item.id === cardNode.dataset.cardId);
      if (!card) return;
      const current = STAGES.findIndex(stage => stage.id === card.stage);
      const next = Math.max(0,Math.min(STAGES.length - 1,current + (event.key === "ArrowRight" ? 1 : -1)));
      if (next === current) return;
      event.preventDefault();
      const from = card.stage, to = STAGES[next].id;
      card.stage = to;
      renderBoard();
      refreshStats();
      composition.querySelector('[data-card-id="' + CSS.escape(card.id) + '"]')?.focus();
      if (typeof onCardMove === "function") onCardMove({ card:{...card}, from, to });
    });

    composition.addEventListener("dragend", event => {
      const card = event.target.closest?.("[data-card-id]");
      if (card) delete card.dataset.dragging;
      state.dragId = null;
      composition.querySelectorAll("[data-drop-target]").forEach(node => delete node.dataset.dropTarget);
    });

    composition.addEventListener("dragover", event => {
      const list = event.target.closest?.("[data-stage-list]");
      if (!list || !state.dragId) return;
      event.preventDefault();
      list.closest(".sc-kanban-column")?.setAttribute("data-drop-target","true");
      if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
    });

    composition.addEventListener("dragleave", event => {
      const column = event.target.closest?.(".sc-kanban-column");
      if (column && !column.contains(event.relatedTarget)) column.removeAttribute("data-drop-target");
    });

    composition.addEventListener("drop", event => {
      const list = event.target.closest?.("[data-stage-list]");
      if (!list || !state.dragId) return;
      event.preventDefault();
      const card = state.cards.find(item => item.id === state.dragId);
      if (!card) return;
      const from = card.stage, to = list.dataset.stage;
      card.stage = to;
      state.dragId = null;
      renderBoard();
      refreshStats();
      if (typeof onCardMove === "function" && from !== to) onCardMove({ card:{...card}, from, to });
    });

    renderBoard();
    composition.kanban = Object.freeze({
      getCards:() => state.cards.map(card => ({...card,tags:[...card.tags]})),
      refresh:() => { renderBoard(); refreshStats(); },
      search:value => { state.search=String(value ?? ""); composition.querySelector(".sc-kanban-search").value=state.search; renderBoard(); }
    });
    return composition;
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioKanbanComposition"]')) return null;
    const specimen = create();
    host.append(specimen);
    return specimen;
  }

  window.StudioKanbanComposition = Object.freeze({
    create, mount, stages:STAGES, defaultCards:DEFAULT_CARDS,
    referenceTier:"standard", scalingPolicy:"preserve-ratios"
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once:true });
  else mount();
})();
