(() => {
  "use strict";
  /* StudioPublishBar: content-sized date and time sections. Time side: clock | H:MM | minute steppers (press and hold) | AM/PM.
     Composes library primitives only: split shell, split rails, side-actions, dropdown menu, options, button.
     Styles live in publish-bar.css; geometry and type come from tokens.css. */

  const MON = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const DOW = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const pad = (n) => String(n).padStart(2, "0");

  // Date arithmetic runs in UTC on "YYYY-MM-DD" strings so daylight-saving changes never shift a day.
  const utc = (iso) => new Date(iso + "T00:00:00Z");
  const toIso = (date) => date.toISOString().slice(0, 10);
  const addDays = (iso, count) => { const d = utc(iso); d.setUTCDate(d.getUTCDate() + count); return toIso(d); };
  const addMonths = (iso, count) => {
    const d = utc(iso), day = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() + count);
    d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
    return toIso(d);
  };
  const monthGrid = (year, month) => {
    const first = new Date(Date.UTC(year, month, 1));
    const start = addDays(toIso(first), -first.getUTCDay());
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  };
  const todayIso = () => { const n = new Date(); return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`; };

  const faceText = (iso) => `${utc(iso).getUTCMonth() + 1}/${utc(iso).getUTCDate()}`;
  const dateText = (iso) => `${DOW[utc(iso).getUTCDay()]} ${MON[utc(iso).getUTCMonth()]} ${utc(iso).getUTCDate()}`;
  const clock = (t) => `${Math.floor(t / 60) % 12 || 12}:${pad(t % 60)}`;
  const half = (t) => (t < 720 ? "AM" : "PM");
  const wrap = (t) => ((t % 1440) + 1440) % 1440;

  const svg = (p, cls = "sc-icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
  const rail = (p, side = "start") => `<span class="sc-rail sc-split-rail" data-rail="${side}" aria-hidden="true">${svg(p)}</span>`;
  const face = () => `<button type="button" class="sc-split-label sc-face pb-face" data-toggle aria-expanded="false"></button>`;
  const CAL = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>';
  const CLK = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  const UP = '<path d="m18 15-6-6-6 6"/>';
  const DOWN = '<path d="m6 9 6 6 6-6"/>';
  const LEFT = '<path d="m15 18-6-6 6-6"/>';
  const slash = (iso) => faceText(iso);
  const btn = (attrs, text, on, cls = "") => `<button type="button" class="sc-option ${cls}" ${attrs} aria-pressed="${Boolean(on)}" aria-selected="${Boolean(on)}">${text}</button>`;

  function create({ date, minutes = 18 * 60, open = false } = {}) {
    const s = { date: date || addDays(todayIso(), 1), t: wrap(minutes), open: Boolean(open), picker: null };
    s.view = s.date.slice(0, 8) + "01";
    const root = document.createElement("div");
    root.className = "pb";
    root.dataset.vtLibraryComponent = "StudioPublishBar";
    root.innerHTML = `
      <div class="sc-control sc-split-shell sc-split-control pb-bar" data-geometry="shared-split">
        <div class="pb-part">${rail(CAL)}${face()}</div>
        <div class="pb-part">${rail(CLK, "inner")}${face()}
          <span class="sc-word-rail sc-split-rail pb-stack" data-rail="inner"><button type="button" class="sc-rail-chevron sc-rail-chevron--stacked sc-side-action" data-direction="up" data-step="1" aria-label="One minute later">${globalThis.StudioRailElements.chevronSvg("up", "sc-rail-chevron__glyph", { stacked:true })}</button><button type="button" class="sc-rail-chevron sc-rail-chevron--stacked sc-side-action" data-direction="down" data-step="-1" aria-label="One minute earlier">${globalThis.StudioRailElements.chevronSvg("down", "sc-rail-chevron__glyph", { stacked:true })}</button></span>
          <span class="sc-word-rail sc-split-rail pb-stack" data-rail="end"><button type="button" class="sc-side-action" data-half="AM">AM</button><button type="button" class="sc-side-action" data-half="PM">PM</button></span></div>
      </div>
      <div class="sc-menu pb-panel" role="dialog" aria-label="Publish date and time">
        <div class="pb-sides"><section class="pb-cal"></section><section class="pb-time">
          <div class="pb-time-group pb-hours"><div class="pb-heads" data-pb-label="HOUR"></div><div class="pb-time-options" data-hours></div></div>
          <div class="pb-time-group pb-minutes"><div class="pb-heads" data-pb-label="MIN"></div><div class="pb-time-options" data-mins></div></div>
        </section></div>
        <div class="pb-foot"><span aria-live="polite"></span><button type="button" class="sc-control sc-button pb-go" data-go>SCHEDULE NOW</button></div>
      </div>`;
    const q = (sel) => root.querySelector(sel);
    const [dateFace, timeFace] = root.querySelectorAll(".pb-face");
    root.querySelectorAll("[data-pb-label]").forEach((host) => host.replaceChildren(globalThis.StudioFieldLabels.createFixedLabel(host.dataset.pbLabel)));
    const emit = (name) => root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: { date: s.date, minutes: s.t } }));

    // Cheap repaint used on every minute tick: never rebuilds the buttons being held.
    const paintTime = () => {
      timeFace.textContent = clock(s.t);
      timeFace.setAttribute("aria-label", `Publish time ${clock(s.t)} ${half(s.t)}`);
      root.querySelectorAll("[data-half]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.half === half(s.t))));
      root.querySelectorAll("[data-h]").forEach((b) => { const on = String(Number(b.dataset.h) % 12 === Math.floor(s.t / 60) % 12); b.setAttribute("aria-pressed", on); b.setAttribute("aria-selected", on); });
      root.querySelectorAll("[data-m]").forEach((b) => { const on = String(Number(b.dataset.m) === s.t % 60); b.setAttribute("aria-pressed", on); b.setAttribute("aria-selected", on); });
      const past = new Date(`${s.date}T${pad(Math.floor(s.t / 60))}:${pad(s.t % 60)}:00`) <= new Date();
      q(".pb-foot span").textContent = past ? "THAT TIME HAS PASSED" : "";
      q("[data-go]").disabled = past;
      q("[data-go]").textContent = "SCHEDULE NOW";
    };
    const paintDate = () => {
      dateFace.textContent = faceText(s.date);
      dateFace.setAttribute("aria-label", "Publish date " + dateText(s.date));
      const today = todayIso(), view = utc(s.view), month = view.getUTCMonth();
      const quick = [["TODAY", today], ["TOMORROW", addDays(today, 1)], ["NEXT DAY", addDays(today, 2)]];
      const quickFace = (name, iso) => `<span class="pb-q-label">${name}</span><span class="pb-q-date">${slash(iso)}</span>`;
      const year = view.getUTCFullYear();
      const monthChoices = MON.map((name, index) => {
        const disabled = year === utc(today).getUTCFullYear() && index < utc(today).getUTCMonth();
        return btn(`data-calendar-option="month" data-value="${index}" aria-label="Choose ${name}"${disabled ? " disabled" : ""}`, name, index === month, "pb-picker-option");
      }).join("");
      const firstYear = utc(today).getUTCFullYear();
      const yearChoices = Array.from({ length: 12 }, (_, index) => firstYear + index).map((choice) =>
        btn(`data-calendar-option="year" data-value="${choice}" aria-label="Choose ${choice}"`, choice, choice === year, "pb-picker-option")
      ).join("");
      const pickerChoices = s.picker === "month" ? `<div class="pb-picker-menu pb-month-options" role="group" aria-label="Choose month">${monthChoices}</div>`
        : s.picker === "year" ? `<div class="pb-picker-menu pb-year-options" role="group" aria-label="Choose year">${yearChoices}</div>` : "";
      q(".pb-cal").innerHTML = `<div class="pb-quick">${quick.map(([name, iso]) => btn(`data-date="${iso}" data-key="q${name}" aria-label="${name} ${dateText(iso)}"`, quickFace(name, iso), iso === s.date, "pb-quick-option")).join("")}</div>
        <div class="pb-head">${btn('data-month="-1" data-key="prev" aria-label="Previous month"' + (s.view <= today ? " disabled" : ""), svg(LEFT, "sc-icon"), false, "pb-nav")}
          <div class="pb-calendar-selectors"><span data-picker-mount="month"></span><span data-picker-mount="year"></span></div>
          ${btn('data-month="1" data-key="next" aria-label="Next month"', svg('<path d="m9 18 6-6-6-6"/>', "sc-icon"), false, "pb-nav")}</div>
        ${pickerChoices}
        <div class="pb-week">${DOW.map((d) => `<span>${d.slice(0, 2)}</span>`).join("")}</div>
        <div class="pb-g7">${monthGrid(year, month).map((iso) => btn(`data-date="${iso}" data-key="d${iso}" aria-label="${dateText(iso)}"${iso < today ? " disabled" : ""}${iso === today ? ' aria-current="date"' : ""}`, utc(iso).getUTCDate(), iso === s.date, utc(iso).getUTCMonth() === month ? "" : "pb-out")).join("")}</div>`;
      ["month", "year"].forEach((kind) => {
        const mount = q('[data-picker-mount="' + kind + '"]');
        const expanded = s.picker === kind;
        const disclosure = globalThis.StudioRailElements.createDisclosureButton({
          label: "Choose " + kind,
          expanded,
          className: "sc-option pb-picker-toggle"
        });
        disclosure.dataset.calendarPicker = kind;
        disclosure.setAttribute("aria-haspopup", "true");
        disclosure.setAttribute("aria-expanded", String(expanded));
        const label = document.createElement("span");
        label.className = "pb-picker-label";
        label.textContent = kind === "month" ? MON[month] : String(year);
        disclosure.append(label);
        mount.replaceWith(disclosure);
      });
    };
    q("[data-hours]").innerHTML = Array.from({ length: 12 }, (_, i) => btn(`data-h="${i + 1}"`, i + 1)).join("");
    q("[data-mins]").innerHTML = Array.from({ length: 12 }, (_, i) => btn(`data-m="${i * 5}"`, ":" + pad(i * 5))).join("");

    /* Press and hold: one minute on press, a pause, then repeats that start at the library rate
       (350ms delay, 100ms repeat, as in number-controls.js) and speed up to 25ms. */
    let timer = null;
    const step = (n) => { s.t = wrap(s.t + n); paintTime(); };
    const stop = () => { if (timer === null) return; clearTimeout(timer); timer = null; emit("publishchange"); };
    const start = (n) => {
      stop();
      let delay = 100;
      const repeat = () => { step(n); delay = Math.max(25, delay * 0.9); timer = setTimeout(repeat, delay); };
      step(n);
      timer = setTimeout(repeat, 350);
    };
    root.querySelectorAll("[data-step]").forEach((b) => {
      const n = Number(b.dataset.step);
      b.addEventListener("pointerdown", (e) => { if (e.button !== 0) return; b.setPointerCapture(e.pointerId); b.dataset.pressHolding = "true"; start(n); });
      ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach((type) => b.addEventListener(type, () => { delete b.dataset.pressHolding; stop(); }));
      // Keyboard and assistive-technology activation arrives as a click with no pointer detail.
      b.addEventListener("click", (e) => { if (e.detail === 0) { step(n); emit("publishchange"); } });
      b.addEventListener("contextmenu", (e) => e.preventDefault());
    });
    window.addEventListener("blur", stop);

    const setOpen = (next) => {
      s.open = next;
      const panel = q(".pb-panel");
      const anchor = q(".pb-bar");
      globalThis.StudioDropdownLayer?.attach(anchor, panel);
      panel.dataset.scLayerWidth = "trigger";
      if (next) globalThis.StudioDropdownLayer?.open(panel);
      else globalThis.StudioDropdownLayer?.close(panel);
      root.querySelectorAll("[data-toggle]").forEach((b) => b.setAttribute("aria-expanded", String(next)));
    };
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled || b.dataset.step) return;
      const d = b.dataset;
      if (d.toggle !== undefined) return setOpen(!s.open);
      if (d.calendarPicker) { s.picker = s.picker === d.calendarPicker ? null : d.calendarPicker; paintDate(); return; }
      if (d.calendarOption) {
        const chosen = Number(d.value);
        const current = utc(s.view);
        let nextYear = current.getUTCFullYear(), nextMonth = current.getUTCMonth();
        if (d.calendarOption === "month") nextMonth = chosen;
        if (d.calendarOption === "year") nextYear = chosen;
        const todayDate = utc(todayIso());
        if (nextYear === todayDate.getUTCFullYear() && nextMonth < todayDate.getUTCMonth()) nextMonth = todayDate.getUTCMonth();
        s.view = toIso(new Date(Date.UTC(nextYear, nextMonth, 1)));
        s.picker = null;
        paintDate();
        emit("publishchange");
        return;
      }
      if (d.go !== undefined) {
        const selected = new Date(`${s.date}T${pad(Math.floor(s.t / 60))}:${pad(s.t % 60)}:00`);
        if (selected <= new Date()) { paintTime(); return; }
        b.textContent = "SCHEDULED";
        emit("publishschedule");
        return;
      }
      if (d.date) { s.date = d.date; s.view = d.date.slice(0, 8) + "01"; }
      else if (d.month) s.view = addMonths(s.view, Number(d.month));
      else if (d.half) s.t = (s.t % 720) + (d.half === "PM" ? 720 : 0);
      else if (d.h !== undefined) s.t = ((Number(d.h) % 12) + (s.t >= 720 ? 12 : 0)) * 60 + (s.t % 60);
      else if (d.m !== undefined) s.t = s.t - (s.t % 60) + Number(d.m);
      if (d.date || d.month) paintDate();
      paintTime();
      if (d.key) root.querySelector(`[data-key="${d.key}"]:not(:disabled)`)?.focus({ preventScroll: true });
      if (!d.month) emit("publishchange");
    });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape" && s.open) { setOpen(false); dateFace.focus(); } });

    root.getValue = () => ({ date: s.date, minutes: s.t });
    root.destroy = () => { stop(); window.removeEventListener("blur", stop); };
    paintDate();
    paintTime();
    setOpen(s.open);
    return root;
  }
  window.StudioPublishBar = Object.freeze({ create, dateText });

  if (typeof document === "undefined") return;
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='publish-bar']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope";
  section.dataset.size = document.documentElement.dataset.size || "standard";
  section.dataset.sizeTierScope = "composition";
  section.dataset.sizeTierPolicy = "largest";
  section.dataset.primitiveFamily = "publish-bar";
  section.innerHTML = '<div class="sc-section-head"><h2>PUBLISH BAR</h2><p>StudioPublishBar</p></div><div class="sc-family-versions">DATE · TIME · MINUTE STEPPER · AM/PM</div><div data-publish-bar></div>';
  const bar = create({ open: false });
  section.querySelector("[data-publish-bar]").append(bar);
  host.append(section);
})();
