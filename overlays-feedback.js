(() => {
  "use strict";

  const OVERLAY_TIERS = ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"];
  const TONES = ["info", "success", "warning", "danger"];
  const TEXT_FORMATS = ["one-line", "two-line", "title-subtitle"];
  const textFormatOf = (value) => TEXT_FORMATS.includes(value) ? value : "title-subtitle";
  const globalTextFormat = () => document.querySelector("#text-format")?.value || document.documentElement.dataset.textFormat || "one-line";
  const toneIcon = (tone) => {
    const paths = {
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
      success: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
      warning: '<path d="M10.3 3.9 2.8 17.2A2 2 0 0 0 4.5 20h15a2 2 0 0 0 1.7-2.8L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>',
      danger: '<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86Z"/><path d="m9 9 6 6m0-6-6 6"/>',
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[tone] + '</svg>';
  };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
  const tierOf = (value) => OVERLAY_TIERS.includes(value) ? value : "standard";
  const attr = (name, value) => value == null ? "" : ` ${name}="${esc(value)}"`;
  const make = (tag, className, html = "") => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html) node.innerHTML = html;
    return node;
  };
  const button = (label, className, ariaLabel) => {
    const node = make("button", className, esc(label));
    node.type = "button";
    if (ariaLabel) node.setAttribute("aria-label", ariaLabel);
    return node;
  };

  function createTooltip({ label, side = "top", sizeVariant = "standard", size = sizeVariant, trigger }) {
    const root = make("span", "sc-overlay-tooltip");
    root.dataset.side = side === "bottom" ? "bottom" : "top";
    root.dataset.scOverlaySize = tierOf(size);
    root.dataset.size = tierOf(size);
    const id = `sc-tooltip-${Math.random().toString(36).slice(2)}`;
    if (trigger instanceof Element) {
      trigger.setAttribute("aria-describedby", id);
      root.append(trigger);
    }
    const bubble = make("span", "sc-overlay-tooltip__bubble", esc(label));
    bubble.id = id;
    bubble.setAttribute("role", "tooltip");
    root.append(bubble);
    return root;
  }

  function createPopover({ trigger, content, label = "Popover", align = "start", sizeVariant = "standard", size = sizeVariant, defaultOpen = false, onOpenChange }) {
    const root = make("span", "sc-overlay-popover");
    root.dataset.align = align === "end" ? "end" : "start";
    root.dataset.scOverlaySize = tierOf(size);
    root.dataset.size = tierOf(size);
    const triggerNode = trigger instanceof Element ? trigger : button("OPEN POPOVER", "sc-overlay-trigger");
    const panel = make("div", "sc-overlay-popover__panel");
    panel.hidden = !defaultOpen;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", label);
    if (content instanceof Node) panel.append(content); else panel.textContent = String(content ?? "");
    triggerNode.setAttribute("aria-haspopup", "dialog");
    triggerNode.setAttribute("aria-expanded", String(Boolean(defaultOpen)));
    root.append(triggerNode, panel);
    const setOpen = (open) => {
      panel.hidden = !open;
      triggerNode.setAttribute("aria-expanded", String(open));
      onOpenChange?.(open);
    };
    triggerNode.addEventListener("click", () => setOpen(panel.hidden));
    const outside = (event) => { if (!root.contains(event.target) && !panel.hidden) setOpen(false); };
    const escape = (event) => { if (event.key === "Escape" && !panel.hidden) { setOpen(false); triggerNode.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    root.destroy = () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
    return root;
  }

  function createAlert({ tone = "info", title, message = "", action, onDismiss, sizeVariant = "standard", size = sizeVariant, role, textFormat }) {
    const safeTone = TONES.includes(tone) ? tone : "info";
    const format = textFormatOf(textFormat || globalTextFormat());
    const root = make("div", "sc-split-shell sc-split-control sc-overlay-alert");
    root.dataset.split = "left";
    root.dataset.tone = safeTone;
    root.dataset.scOverlaySize = tierOf(size);
    root.dataset.size = tierOf(size);
    if (onDismiss) root.dataset.endRail = "true";
    root.setAttribute("role", role || (safeTone === "warning" || safeTone === "danger" ? "alert" : "status"));

    const rail = make("span", "sc-rail sc-split-rail sc-overlay-alert__rail", toneIcon(safeTone));
    rail.dataset.rail = "start";
    rail.setAttribute("aria-hidden", "true");

    const copy = make("div", "sc-overlay-alert__copy");
    const text = make("div", "sc-face sc-overlay-alert__text");
    text.dataset.textFormat = format;
    text.dataset.textBase = title || "";
    text.dataset.textSubtitle = message || "";
    const primaryText = title || "";
    text.append(make("span", "sc-text-title", esc(primaryText)));
    if (message && format !== "one-line") text.append(make("span", "sc-text-subtitle", esc(message)));
    copy.append(text);

    if (action?.label) {
      const actionButton = button("", "sc-face sc-overlay-alert__action");
      actionButton.dataset.textFormat = "one-line";
      actionButton.append(make("span", "sc-text-title", esc(action.label)));
      actionButton.addEventListener("click", () => action.onClick?.());
      copy.append(actionButton);
    }

    root.append(rail, copy);
    if (onDismiss) {
      const dismiss = button("", "sc-rail sc-split-rail sc-overlay-alert__dismiss", "Dismiss");
      dismiss.dataset.rail = "end";
      dismiss.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>';
      dismiss.addEventListener("click", () => onDismiss());
      root.append(dismiss);
    }
    return root;
  }

  function createDialog({ kind = "modal", open = false, title, content = "", actions = [], tone, sizeVariant = "standard", size = sizeVariant, side = "right", closeLabel = "Close", onClose }) {
    const safeKind = kind === "drawer" ? "drawer" : "modal";
    const tier = tierOf(size);
    const actionSize = ["standard", "supreme"].includes(tier) ? "medium" : "compact";
    let opener = null;
    let portal = null;
    let keyHandler = null;
    const focusable = () => [...portal.querySelectorAll("button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex='-1'])")].filter((el) => !el.hidden);
    const close = () => {
      if (!portal) return;
      document.removeEventListener("keydown", keyHandler);
      portal.remove();
      portal = null;
      document.body.style.overflow = "";
      opener?.focus?.();
      onClose?.();
    };
    const show = () => {
      if (portal) return portal;
      opener = document.activeElement;
      portal = make("div", "sc-overlay-portal");
      portal.dataset.kind = safeKind;
      portal.dataset.side = side === "left" ? "left" : "right";
      portal.dataset.scOverlaySize = tier;
      portal.dataset.size = tier;

      // A dialog is a composition of canonical Studio module and split-control
      // primitives. The module owns its perimeter; the header owns one end rail.
      const dialog = make("section", "sc-module sc-overlay-dialog");
      if (tone && TONES.includes(tone)) dialog.dataset.tone = tone;
      dialog.setAttribute("role", tone === "danger" ? "alertdialog" : "dialog");
      dialog.setAttribute("aria-modal", "true");
      const titleId = `sc-dialog-title-${Math.random().toString(36).slice(2)}`;
      dialog.setAttribute("aria-labelledby", titleId);

      const head = make("header", "sc-module-head sc-split-shell sc-split-control sc-overlay-dialog__head");
      head.dataset.split = "none";
      head.dataset.endRail = "true";
      const heading = make("h2", "sc-face sc-overlay-dialog__title", esc(title));
      heading.id = titleId;
      const closeButton = button("", "sc-rail sc-split-rail sc-overlay-dialog__close", closeLabel);
      closeButton.dataset.rail = "end";
      closeButton.setAttribute("aria-label", closeLabel);
      closeButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17"/></svg>';
      closeButton.addEventListener("click", close);
      head.append(heading, closeButton);

      const body = make("div", "sc-module-body sc-overlay-dialog__body");
      if (content instanceof Node) body.append(content); else body.textContent = String(content);
      dialog.append(head, body);
      if (actions.length) {
        const foot = make("footer", "sc-module-foot sc-overlay-dialog__foot");
        actions.forEach((item) => {
          const actionButton = globalThis.StudioButton?.create
            ? globalThis.StudioButton.create({
                label: item.label,
                size: item.size || actionSize,
                className: "sc-overlay-dialog__action",
                ariaLabel: item.label
              })
            : button(item.label, "sc-control sc-split-shell sc-split-control sc-button sc-studio-button sc-overlay-dialog__action", item.label);
          if (item.variant) actionButton.dataset.variant = item.variant;
          actionButton.addEventListener("click", () => { item.onClick?.(); if (item.close !== false) close(); });
          foot.append(actionButton);
        });
        dialog.append(foot);
      }
      portal.append(dialog);
      portal.addEventListener("pointerdown", (event) => { if (event.target === portal) close(); });
      keyHandler = (event) => {
        if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(); return; }
        if (event.key !== "Tab" || !portal) return;
        const items = focusable();
        if (!items.length) { event.preventDefault(); dialog.tabIndex = -1; dialog.focus(); return; }
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && (document.activeElement === first || !portal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !portal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      };
      document.addEventListener("keydown", keyHandler);
      document.body.append(portal);
      document.body.style.overflow = "hidden";
      (dialog.querySelector("[data-autofocus], button, input, select, textarea, [href], [tabindex]:not([tabindex='-1'])") || dialog).focus();
      return portal;
    };
    if (open) show();
    return { open: show, close, get element() { return portal; }, get isOpen() { return Boolean(portal); } };
  }

  function createToastManager({ max = 5, durationMs = 5000 } = {}) {
    let items = [];
    let listeners = new Set();
    const timers = new Map();
    const notify = () => listeners.forEach((listener) => listener(items.slice()));
    const dismiss = (id) => {
      const timer = timers.get(id);
      if (timer) clearTimeout(timer);
      timers.delete(id);
      const next = items.filter((item) => item.id !== id);
      if (next.length !== items.length) { items = next; notify(); }
    };
    const push = (toast) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      items = [...items, { ...toast, id }].slice(-Math.max(1, max));
      const activeIds = new Set(items.map((item) => item.id));
      for (const [timerId, timer] of timers) if (!activeIds.has(timerId)) { clearTimeout(timer); timers.delete(timerId); }
      const duration = toast.durationMs ?? durationMs;
      if (duration > 0) timers.set(id, setTimeout(() => dismiss(id), duration));
      notify();
      return id;
    };
    const subscribe = (listener) => { listeners.add(listener); listener(items.slice()); return () => listeners.delete(listener); };
    const destroy = () => { timers.forEach(clearTimeout); timers.clear(); listeners.clear(); };
    return { push, dismiss, subscribe, destroy, get toasts() { return items.slice(); } };
  }

  function mountToastStack(host, manager, { inline = false, sizeVariant = "standard", size = sizeVariant } = {}) {
    host.classList.add("sc-overlay-toasts");
    host.dataset.inline = String(Boolean(inline));
    host.setAttribute("aria-live", "polite");
    host.dataset.scOverlaySize = tierOf(size);
    host.dataset.size = tierOf(size);
    return manager.subscribe((items) => {
      host.replaceChildren();
      items.forEach((item) => {
        const alert = createAlert({
          tone: item.tone || "info", title: item.title, message: item.message, textFormat: globalTextFormat() || item.textFormat || "title-subtitle",
          sizeVariant: tierOf(host.dataset.size || size), role: "status", onDismiss: () => manager.dismiss(item.id),
          action: item.actionLabel ? { label: item.actionLabel, onClick: () => { item.onAction?.(); manager.dismiss(item.id); } } : undefined,
        });
        host.append(alert);
      });
    });
  }

  function initSpecimens() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioOverlays"]')) return;
    const section = make("section", "sc-section sc-tier-scope sc-overlay-family");
    section.dataset.size = document.querySelector("#size-tier")?.value || "standard";
    section.dataset.sizeTierScope = "specimen";
    section.dataset.sizeTierPolicy = "largest";
    section.dataset.primitive = "StudioOverlays";
    section.innerHTML = `
      <div class="sc-section-head"><h2>STUDIO OVERLAYS &amp; FEEDBACK</h2><p>StudioOverlays · Tooltip / Popover / Modal / Drawer / Alert / Toast</p></div>
      <div class="sc-family-versions">EIGHT-SIZE STUDIO TIERS · TONE RAILS · CANONICAL PAIR TOKENS · KEYBOARD + POINTER BEHAVIOR</div>
      <div class="sc-overlay-grid">
        <article class="sc-overlay-card"><h3 class="sc-overlay-caption">TOOLTIP · HOVER OR FOCUS</h3><div class="sc-overlay-stage" data-demo="tooltip"></div></article>
        <article class="sc-overlay-card"><h3 class="sc-overlay-caption">POPOVER · CLICK TO OPEN</h3><div class="sc-overlay-stage" data-demo="popover"></div></article>
        <article class="sc-overlay-card sc-overlay-card--wide"><h3 class="sc-overlay-caption">ALERT · WARNING + DANGER + INFO</h3><div class="sc-overlay-stage" data-demo="alerts"></div></article>
        <article class="sc-overlay-card"><h3 class="sc-overlay-caption">MODAL · DESTRUCTIVE CONFIRM</h3><div class="sc-overlay-stage" data-demo="modal"></div></article>
        <article class="sc-overlay-card"><h3 class="sc-overlay-caption">DRAWER · RIGHT EDGE SHEET</h3><div class="sc-overlay-stage" data-demo="drawer"></div></article>
        <article class="sc-overlay-card sc-overlay-card--wide"><h3 class="sc-overlay-caption">TOAST STACK · PUSH TOASTS</h3><div class="sc-overlay-stage" data-demo="toasts"></div><div data-toast-host></div></article>
      </div>`;
    host.append(section);
    const size = () => tierOf(section.dataset.size || "standard");
    const tooltipTrigger = button("HOVER ME", "sc-overlay-trigger");
    section.querySelector('[data-demo="tooltip"]').append(createTooltip({ label:"TOOLTIP DETAILS", trigger:tooltipTrigger, size:size() }));
    const popTrigger = button("FILTERS", "sc-overlay-trigger sc-overlay-trigger--secondary");
    const popContent = make("div", "sc-overlay-panel-copy");
    popContent.append(make("strong", "", "FILTER CONTENT"), make("p", "", "Choose the filters to apply to this view."));
    section.querySelector('[data-demo="popover"]').append(createPopover({
      trigger:popTrigger, label:"Filters", size:size(), content:popContent,
    }));
    const alertHost = section.querySelector('[data-demo="alerts"]');
    alertHost.style.display = "grid";
    alertHost.style.gap = "8px";
    alertHost.append(
      createAlert({ tone:"warning", title:"API QUOTA 90% USED", message:"Uploads pause at 100%.", action:{ label:"DETAILS", onClick:()=>{} }, size:size() }),
      createAlert({ tone:"danger", title:"CHANNEL AUTH EXPIRED", message:"Reconnect to keep syncing.", onDismiss:()=>{}, size:size() }),
      createAlert({ tone:"info", title:"SCHEDULED", message:"Publishes at 6 PM.", size:size() })
    );
    const modalTrigger = button("OPEN MODAL", "sc-overlay-trigger");
    modalTrigger.addEventListener("click", () => createDialog({
      kind:"modal", title:"DELETE PROJECT?", tone:"danger", size:size(),
      content:"This action permanently removes this project and its associated draft settings. This cannot be undone.",
      actions:[{ label:"CANCEL", variant:"secondary" },{ label:"DELETE", variant:"danger", onClick:()=>{} }],
    }).open());
    section.querySelector('[data-demo="modal"]').append(modalTrigger);
    const drawerTrigger = button("OPEN DRAWER", "sc-overlay-trigger");
    drawerTrigger.addEventListener("click", () => createDialog({
      kind:"drawer", title:"DETAILS", size:size(),
      content:"Right-edge sheet with a scrollable body, accessible close control and focus management.",
      actions:[{ label:"DONE" }],
    }).open());
    section.querySelector('[data-demo="drawer"]').append(drawerTrigger);
    const manager = createToastManager();
    mountToastStack(section.querySelector("[data-toast-host]"), manager, { inline:true, size:size() });
    const push = button("PUSH TOAST", "sc-overlay-trigger sc-overlay-trigger--secondary");
    let toastIndex = 0;
    push.addEventListener("click", () => {
      toastIndex += 1;
      manager.push({ tone:["success","info","warning"][toastIndex % 3], title:"TOAST "+toastIndex, message:"Studio feedback delivered." });
    });
    section.querySelector('[data-demo="toasts"]').append(push);
  }

  window.StudioOverlays = {
    OVERLAY_TIERS: Object.freeze(OVERLAY_TIERS.slice()),
    StudioTooltip: createTooltip,
    StudioPopover: createPopover,
    StudioModal: (options) => createDialog({ ...options, kind:"modal" }),
    StudioDrawer: (options) => createDialog({ ...options, kind:"drawer" }),
    StudioAlert: createAlert,
    StudioToastStack: mountToastStack,
    createTooltip, createPopover, createAlert,
    createModal: (options) => createDialog({ ...options, kind:"modal" }),
    createDrawer: (options) => createDialog({ ...options, kind:"drawer" }),
    createToastManager, mountToastStack,
    useStudioToasts: createToastManager,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initSpecimens, { once:true });
  else initSpecimens();
})();
