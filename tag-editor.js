/**
 * Studio tag editor. Mounts a StudioContainer (.sc-text-box.sc-container) holding a wrapping list of tags.
 * The active tag is a fit-to-content split-right text input whose + section adds the tag; several tags share a line. Adding a tag keeps the
 * same <input> as the badge label: its box fades away while the closeable badge pill and close
 * circle fade in, so the text does not move. Geometry comes from the global size-tier tokens.
 */
(() => {
  if (typeof document === "undefined") return;
  const MAX_LENGTH = 14;
  const X_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>';
  const PLUS_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>';

  const measure = (text, input) => {
    const cs = getComputedStyle(input);
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre;font-family:${cs.fontFamily};font-size:${cs.fontSize};font-weight:${cs.fontWeight};letter-spacing:${cs.letterSpacing};text-transform:uppercase`;
    probe.textContent = text;
    document.body.appendChild(probe);
    const width = probe.getBoundingClientRect().width;
    probe.remove();
    return width;
  };

  const mountTagEditor = (host = document.querySelector("#direct-primitives")) => {
    if (!host || host.querySelector('[data-primitive="StudioTagEditor"]')) return null;
    const section = document.createElement("section");
    section.className = "sc-section sc-te-family";
    section.dataset.primitive = "StudioTagEditor";
    section.innerHTML = `
      <div class="sc-section-head">
        <h2>Tag editor</h2>
        <p>StudioContainer · split-right text input · closeable badges</p>
      </div>
      <div class="sc-family-versions">TYPE A TAG · THE + SECTION OR ENTER ADDS IT · THE TEXT STAYS WHERE IT IS · TAP THE CIRCLE TO REMOVE</div>
      <div class="sc-text-box sc-container sc-te-root" data-vt-studio-control="true" data-vt-library-component="StudioContainer" data-size="standard" role="region" aria-label="Tag editor">
        <div class="sc-te-head">TAGS</div>
        <div class="sc-te-list" data-te-list></div>
      </div>`;
    const root = section.querySelector(".sc-te-root");
    const list = section.querySelector("[data-te-list]");

    const emit = () => {
      const tags = [...list.querySelectorAll('.sc-te-item[data-state="tag"] .sc-te-input')].map((i) => i.value);
      root.dispatchEvent(new CustomEvent("sc-tags-change", { bubbles: true, detail: { tags } }));
    };

    /* pill = text start (exact x of the text) + text width + .3 rail gap + .8 rail circle + .1 rail inset */
    const layoutTag = (item) => {
      const input = item.querySelector(".sc-te-input");
      const shell = item.querySelector(".sc-te-shell");
      const cs = getComputedStyle(input);
      const textStart = input.getBoundingClientRect().left - item.getBoundingClientRect().left + parseFloat(cs.paddingLeft);
      const rail = item.offsetHeight - 2 * parseFloat(getComputedStyle(shell).borderLeftWidth);
      const width = Math.min(textStart + measure(input.value, input) + rail * 1.2, list.clientWidth);
      item.style.setProperty("--sc-te-pill-w", `${width}px`);
      return width;
    };
    /* fit-to-content: wide as the characters (or the TAGS placeholder); after typing then clearing, a square (2:1 overall) */
    const sizeField = (item) => {
      const input = item.querySelector(".sc-te-input");
      const field = item.querySelector(".sc-te-field");
      const shell = item.querySelector(".sc-te-shell");
      const plus = item.querySelector(".sc-te-plus");
      const cs = getComputedStyle(input);
      const stroke = parseFloat(getComputedStyle(shell).borderLeftWidth);
      const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      const square = item.offsetHeight - stroke;
      const touched = item.dataset.touched === "1";
      let width;
      if (!input.value) width = touched ? square : Math.max(square, measure(input.placeholder, input) + pad);
      else width = Math.max(square, measure(input.value, input) + pad);
      width = Math.min(width, Math.max(square, list.clientWidth - 2 * stroke - plus.offsetWidth));
      item.toggleAttribute("data-collapsed", !input.value && touched);
      field.style.width = `${width}px`;
      input.style.width = `${width}px`;
    };
    const relayout = () => {
      list.querySelectorAll('.sc-te-item[data-state="tag"]').forEach((item) => { item.style.width = `${layoutTag(item)}px`; });
      list.querySelectorAll('.sc-te-item[data-state="input"]').forEach(sizeField);
    };

    const makeRow = () => {
      const row = document.createElement("div");
      row.className = "sc-te-row is-new";
      row.innerHTML = `<div class="sc-te-item" data-state="input"><span class="sc-te-pill"></span><div class="sc-te-shell"><div class="sc-te-field"><input class="sc-te-input" type="text" maxlength="${MAX_LENGTH}" placeholder="TAGS" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="New tag"></div><button class="sc-te-plus" type="button" aria-label="Add tag" aria-disabled="true">${PLUS_ICON}</button></div><button class="sc-te-x" type="button" tabindex="-1">${X_ICON}</button></div>`;
      const input = row.querySelector(".sc-te-input");
      const plus = row.querySelector(".sc-te-plus");
      const sync = () => {
        const ready = Boolean(input.value.trim());
        plus.setAttribute("aria-disabled", String(!ready));
        plus.toggleAttribute("data-ready", ready);
      };
      const item = row.querySelector(".sc-te-item");
      input.addEventListener("input", () => { input.value = input.value.toUpperCase(); item.dataset.touched = "1"; sync(); sizeField(item); });
      input.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); commit(row); } });
      plus.addEventListener("pointerdown", (event) => event.preventDefault());
      plus.addEventListener("click", () => commit(row));
      row.querySelector(".sc-te-x").addEventListener("click", () => removeTag(row));
      row._sync = sync;
      return row;
    };

    const addRow = (focus) => {
      const row = makeRow();
      list.appendChild(row);
      sizeField(row.querySelector(".sc-te-item"));
      requestAnimationFrame(() => row.classList.remove("is-new"));
      if (focus) row.querySelector(".sc-te-input").focus();
      return row;
    };

    const commit = (row) => {
      const item = row.querySelector(".sc-te-item");
      const input = row.querySelector(".sc-te-input");
      const plus = row.querySelector(".sc-te-plus");
      const value = input.value.trim().toUpperCase();
      if (!value || item.dataset.state === "tag") return;
      const duplicate = [...list.querySelectorAll('.sc-te-item[data-state="tag"] .sc-te-input')].some((i) => i.value === value);
      if (duplicate) { input.value = ""; item.dataset.touched = "1"; row._sync(); sizeField(item); input.focus(); return; }
      input.value = value;
      plus.classList.add("is-pop");
      plus.addEventListener("animationend", () => plus.classList.remove("is-pop"), { once: true });
      plus.removeAttribute("data-ready");
      plus.setAttribute("aria-disabled", "true");
      const pillWidth = layoutTag(item);
      item.style.width = `${item.getBoundingClientRect().width}px`;   /* auto cannot animate: pin the current width first */
      item.offsetWidth;
      addRow(true);
      input.readOnly = true;
      input.tabIndex = -1;
      input.setAttribute("aria-hidden", "true");
      plus.tabIndex = -1;
      item.setAttribute("role", "group");
      item.setAttribute("aria-label", `Tag ${value}`);
      const close = row.querySelector(".sc-te-x");
      close.tabIndex = 0;
      close.setAttribute("aria-label", `Remove ${value}`);
      item.dataset.state = "tag";
      item.style.width = `${pillWidth}px`;   /* the item narrows to the badge so the next tag can share the line */
      emit();
    };

    const removeTag = (row) => {
      const item = row.querySelector(".sc-te-item");
      const close = row.querySelector(".sc-te-x");
      if (item.dataset.swapping || item.hasAttribute("data-fading")) return;
      item.dataset.swapping = "1";
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fade = () => {
        item.setAttribute("data-fading", "");
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          row.style.width = `${row.offsetWidth}px`;
          row.offsetWidth;
          row.classList.add("is-collapsing");
          row.style.width = "0px";
          row.style.marginRight = "-8px";
          setTimeout(() => { row.remove(); emit(); }, 260);
        };
        item.addEventListener("transitionend", (event) => { if (event.target === item && event.propertyName === "opacity") finish(); });
        setTimeout(finish, reduce ? 10 : 1300);
      };
      if (reduce) { fade(); return; }
      close.setAttribute("data-swapping", "");
      close.addEventListener("animationend", fade, { once: true });
    };

    host.append(section);
    addRow(false);
    document.fonts?.ready?.then(relayout);
    new MutationObserver(() => requestAnimationFrame(relayout)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-size"] });
    addEventListener("resize", relayout);
    return section;
  };

  globalThis.StudioTagEditor = Object.freeze({ MAX_LENGTH, mountTagEditor });
  const mount = () => mountTagEditor();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
