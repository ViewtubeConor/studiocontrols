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
  const isTimeAvailable = (dateIso, minutes, now = new Date()) => {
    const today = todayIso();
    if (dateIso > today) return true;
    if (dateIso < today) return false;
    return minutes > now.getHours() * 60 + now.getMinutes();
  };

  const faceText = (iso) => `${utc(iso).getUTCMonth() + 1}/${utc(iso).getUTCDate()}`;
  const dateText = (iso) => `${DOW[utc(iso).getUTCDay()]} ${MON[utc(iso).getUTCMonth()]} ${utc(iso).getUTCDate()}`;
  const clock = (t) => `${Math.floor(t / 60) % 12 || 12}:${pad(t % 60)}`;
  const half = (t) => (t < 720 ? "AM" : "PM");
  const syncAmPmRail = (minutes, targetRail) => targetRail.setValue(half(minutes));
  const wrap = (t) => ((t % 1440) + 1440) % 1440;

  const svg = (p, cls = "sc-icon") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
  const rail = (p, side = "start") => `<span class="sc-rail sc-split-rail" data-rail="${side}" aria-hidden="true">${svg(p)}</span>`;
  const face = () => `<button type="button" class="sc-split-label sc-face pb-face" data-toggle aria-expanded="false"></button>`;
  const CAL = '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>';
  const CLK = '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
  const slash = (iso) => faceText(iso);
  const btn = (attrs, text, on, cls = "") => `<button type="button" class="sc-option ${cls}" ${attrs} aria-pressed="${Boolean(on)}" aria-selected="${Boolean(on)}">${text}</button>`;

  function create({ date, minutes = 18 * 60, open = false } = {}) {
    const s = { date: date || addDays(todayIso(), 1), t: wrap(minutes), open: Boolean(open) };
    s.view = s.date.slice(0, 8) + "01";
    const root = document.createElement("div");
    root.className = "pb";
    root.dataset.vtLibraryComponent = "StudioPublishBar";
    root.innerHTML = `
      <div class="sc-control sc-split-shell sc-split-control pb-bar" data-geometry="shared-split">
        <div class="pb-part">${rail(CAL)}${face()}<span class="sc-word-rail sc-split-rail pb-stack pb-date-stack" data-rail="end"></span></div>
        <div class="pb-part">${rail(CLK, "inner")}${face()}
          <span class="sc-word-rail sc-split-rail pb-stack pb-time-stack" data-rail="inner" data-time-stepper></span>
          <span class="pb-stack" data-half-toggle></span></div>
      </div>
      <div class="sc-menu pb-panel" role="dialog" aria-label="Publish date and time">
        <div class="pb-action-row"><button type="button" class="sc-control sc-button pb-go" data-go>SCHEDULE NOW</button></div>
        <div class="pb-sides"><section class="pb-cal"></section><section class="pb-time">
          <div class="pb-time-group pb-hours"><div class="pb-time-heading" data-pb-heading role="heading" aria-level="3">HOUR</div><div class="pb-time-options" data-hours></div></div>
          <div class="pb-time-group pb-minutes"><div class="pb-time-heading" data-pb-heading role="heading" aria-level="3">MIN</div><div class="pb-time-options" data-mins></div></div>
        </section></div>
      </div>`;
    const q = (sel) => root.querySelector(sel);
    const [dateFace, timeFace] = root.querySelectorAll(".pb-face");
    const ampmRail = globalThis.StudioRailElements.createAmPmToggleRail({
      value: half(s.t),
      side: "end",
      railClass: "sc-ampm-toggle-rail sc-word-rail sc-split-rail pb-stack",
      railLabel: "Select publish time AM or PM"
    });
    q("[data-half-toggle]").replaceWith(ampmRail);
    const emit = (name) => root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: { date: s.date, minutes: s.t } }));

    // Cheap repaint used on every minute tick: never rebuilds the buttons being held.
    const paintTime = () => {
      timeFace.textContent = clock(s.t);
      timeFace.setAttribute("aria-label", `Publish time ${clock(s.t)} ${half(s.t)}`);
      syncAmPmRail(s.t, ampmRail);
      const now = new Date();
      const hourMinutes = Math.floor(s.t / 60) * 60;
      root.querySelectorAll("[data-h]").forEach((b) => {
        const hour = Number(b.dataset.h) % 12 + (s.t >= 720 ? 12 : 0);
        const on = String(hour === Math.floor(s.t / 60));
        const available = isTimeAvailable(s.date, hour * 60 + 55, now);
        b.disabled = !available;
        b.setAttribute("aria-pressed", on);
        b.setAttribute("aria-selected", on);
        b.setAttribute("aria-disabled", String(!available));
      });
      root.querySelectorAll("[data-m]").forEach((b) => {
        const on = String(Number(b.dataset.m) === s.t % 60);
        const available = isTimeAvailable(s.date, hourMinutes + Number(b.dataset.m), now);
        b.disabled = !available;
        b.setAttribute("aria-pressed", on);
        b.setAttribute("aria-selected", on);
        b.setAttribute("aria-disabled", String(!available));
      });
      const selectedAvailable = isTimeAvailable(s.date, s.t, now);
      q("[data-go]").disabled = !selectedAvailable;
      q("[data-go]").textContent = "SCHEDULE NOW";
    };
    const timeAvailabilityTimer = setInterval(paintTime, 30000);
    const paintDate = () => {
      dateFace.textContent = faceText(s.date);
      dateFace.setAttribute("aria-label", "Publish date " + dateText(s.date));
      const today = todayIso(), view = utc(s.view), month = view.getUTCMonth();
      const quick = [["TODAY", today], ["TOMORROW", addDays(today, 1)], ["NEXT DAY", addDays(today, 2)]];
      const quickFace = (name, iso) => `<span class="pb-q-label">${name}</span><span class="pb-q-date">${slash(iso)}</span>`;
      const year = view.getUTCFullYear();
      q(".pb-cal").innerHTML = `<div class="pb-quick">${quick.map(([name, iso]) => btn(`data-date="${iso}" data-quick-date="true" data-key="q${name}" aria-label="${name} ${dateText(iso)}"`, quickFace(name, iso), iso === s.date, "pb-quick-option")).join("")}</div>
        <div class="pb-head"><div data-calendar-controller></div></div>
        <div class="pb-week">${DOW.map((d) => `<span>${d.slice(0, 2)}</span>`).join("")}</div>
        <div class="pb-g7">${monthGrid(year, month).map((iso) => btn(`data-date="${iso}" data-key="d${iso}" aria-label="${dateText(iso)}"${iso < today ? " disabled" : ""}${iso === today ? ' aria-current="date"' : ""}`, utc(iso).getUTCDate(), iso === s.date, utc(iso).getUTCMonth() === month ? "" : "pb-out")).join("")}</div>`;
      const firstMonth = today.slice(0, 8) + "01";
      const calendarMonths = Array.from({ length: 241 }, (_, index) => {
        const iso = addMonths(firstMonth, index);
        const date = utc(iso);
        return { iso, label: `${MON[date.getUTCMonth()]} ${date.getUTCFullYear()}` };
      });
      const monthByLabel = new Map(calendarMonths.map((item) => [item.label, item.iso]));
      const monthOptions = calendarMonths.map((item) => item.label);
      const currentMonth = s.view.slice(0, 8) + "01";
      const monthIndex = calendarMonths.findIndex((item) => item.iso === currentMonth);
      const selectedMonth = monthIndex >= 0 ? calendarMonths[monthIndex].label : calendarMonths[0].label;
      const monthController = globalThis.StudioWordToggles.createWordControl({
        id: "publisher-calendar-month-year",
        label: "Calendar month and year",
        options: monthOptions,
        value: selectedMonth,
        layout: "arrow",
        arrowSide: "double",
        canStep: (direction, nextValue, currentValue) => !(direction < 0 && currentValue === calendarMonths[0].label) && !(direction > 0 && currentValue === calendarMonths[calendarMonths.length - 1].label)
      });
      monthController.dataset.calendarController = "true";
      monthController.addEventListener("wordchange", (event) => {
        const nextMonth = monthByLabel.get(event.detail?.value);
        if (!nextMonth) return;
        s.view = nextMonth;
        paintDate();
        emit("publishchange");
      });
      q("[data-calendar-controller]").replaceWith(monthController);
      const dateStepper = globalThis.StudioChevronButtons.createRail({
        side: "end",
        directions: ["up", "down"],
        labels: { up: "Next day", down: "Previous day" },
        disabled: (direction) => direction === "down" && s.date <= today,
        railLabel: "Change publish date",
        railClass: "sc-word-rail sc-split-rail pb-stack pb-date-stack",
        onStep: (delta) => {
          s.date = addDays(s.date, delta);
          s.view = s.date.slice(0, 8) + "01";
          paintDate();
          paintTime();
          emit("publishchange");
        }
      });
      dateStepper.setAttribute("data-date-stepper", "true");
      q(".pb-date-stack").replaceWith(dateStepper);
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
    const timeStepper = globalThis.StudioChevronButtons.createRail({
      side: "inner",
      directions: ["up", "down"],
      labels: { up: "One minute later", down: "One minute earlier" },
      railLabel: "Adjust publish time",
      railClass: "sc-word-rail sc-split-rail pb-stack pb-time-stack",
      onStep: (delta, event) => {
        // Pointer presses are handled by the shared press-and-hold behavior below.
        if (event.detail === 0) { step(delta); emit("publishchange"); }
      },
      onButton: (button, direction, delta) => {
        button.dataset.step = String(delta);
        button.addEventListener("pointerdown", (event) => {
          if (event.button !== 0) return;
          button.setPointerCapture(event.pointerId);
          button.dataset.pressHolding = "true";
          start(delta);
        });
        ["pointerup", "pointercancel", "lostpointercapture", "blur"].forEach((type) => {
          button.addEventListener(type, () => { delete button.dataset.pressHolding; stop(); });
        });
        button.addEventListener("contextmenu", (event) => event.preventDefault());
      }
    });
    timeStepper.dataset.timeStepper = "true";
    q("[data-time-stepper]").replaceWith(timeStepper);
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
      if (!b || b.disabled || b.dataset.step || b.dataset.chevronButton) return;
      const d = b.dataset;
      if (d.toggle !== undefined) return setOpen(!s.open);
      if (d.go !== undefined) {
        const selected = new Date(`${s.date}T${pad(Math.floor(s.t / 60))}:${pad(s.t % 60)}:00`);
        if (selected <= new Date()) { paintTime(); return; }
        b.textContent = "SCHEDULED";
        setOpen(false);
        emit("publishschedule");
        return;
      }
      if (d.date) { s.date = d.date; s.view = d.date.slice(0, 8) + "01"; }
      else if (d.half) s.t = (s.t % 720) + (d.half === "PM" ? 720 : 0);
      else if (d.h !== undefined) s.t = ((Number(d.h) % 12) + (s.t >= 720 ? 12 : 0)) * 60 + (s.t % 60);
      else if (d.m !== undefined) s.t = s.t - (s.t % 60) + Number(d.m);
      if (d.date) paintDate();
      paintTime();
      if (d.quickDate) setOpen(false);
      if (d.key && !d.quickDate) root.querySelector(`[data-key="${d.key}"]:not(:disabled)`)?.focus({ preventScroll: true });
      emit("publishchange");
    });
    q(".pb-panel").addEventListener("studio-dropdown-dismiss", () => { s.open = false; });
    root.addEventListener("keydown", (e) => { if (e.key === "Escape" && s.open) { setOpen(false); dateFace.focus(); } });

    root.getValue = () => ({ date: s.date, minutes: s.t });
    root.destroy = () => {
      stop();
      clearInterval(timeAvailabilityTimer);
      window.removeEventListener("blur", stop);
      globalThis.StudioDropdownLayer?.detach(q(".pb-panel"));
    };
    paintDate();
    paintTime();
    setOpen(s.open);
    return root;
  }
  window.StudioPublishBar = Object.freeze({ create, dateText, syncAmPmRail });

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
