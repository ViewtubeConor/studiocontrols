(() => {
  "use strict";
  const choices = ["WORDS", "CHARACTERS", "SENTENCES", "PARAGRAPHS"];
  const chevron = (direction) => '<svg class="sc-word-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6") + '"/></svg>';

  // Shared state, cycling, keyboard, focus and event contract for all word-toggle layouts.
  function createWordControl({ id, label, layout, value = choices[0], options = choices }) {
    let index = Math.max(0, options.indexOf(value));
    const root = document.createElement("div");
    root.className = "sc-word-control";
    root.dataset.layout = layout;
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    const previous = document.createElement("button");
    previous.type = "button";
    previous.className = "sc-word-arrow";
    previous.setAttribute("aria-label", "Previous " + label);
    previous.innerHTML = chevron("left");
    const face = document.createElement("span");
    face.className = "sc-word-face";
    face.setAttribute("aria-live", "polite");
    const next = document.createElement("button");
    next.type = "button";
    next.className = "sc-word-arrow";
    next.setAttribute("aria-label", "Next " + label);
    next.innerHTML = chevron("right");
    const sync = (delta) => {
      const prior = options[index];
      index = (index + delta + options.length) % options.length;
      face.dataset.previousValue = prior;
      face.textContent = options[index];
      face.dataset.motion = delta > 0 ? "next" : "previous";
      root.dataset.value = options[index];
      root.dispatchEvent(new CustomEvent("wordchange", { bubbles: true, detail: { value: options[index], index } }));
    };
    previous.addEventListener("click", () => sync(-1));
    next.addEventListener("click", () => sync(1));
    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); sync(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); sync(1); }
    });
    root.addEventListener("focusin", () => { root.dataset.focusMode = "true"; });
    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) root.dataset.focusMode = "false";
    });
    if (layout === "left") root.append(previous, face);
    else if (layout === "right") root.append(face, next);
    else root.append(previous, face, next);
    face.textContent = options[index];
    root.dataset.value = options[index];
    root._setValue = (nextValue) => {
      const nextIndex = options.indexOf(nextValue);
      if (nextIndex < 0) return false;
      index = nextIndex;
      face.textContent = options[index];
      root.dataset.value = options[index];
      return true;
    };
    return root;
  }

  function barToggle(id, label) {
    let value = 3;
    const min = 0, max = 5;
    const root = document.createElement("div");
    root.className = "sc-bar-toggle";
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    const decrement = document.createElement("button");
    decrement.type = "button";
    decrement.className = "sc-word-arrow";
    decrement.setAttribute("aria-label", "Decrease " + label);
    decrement.innerHTML = chevron("left");
    const track = document.createElement("div");
    track.className = "sc-bar-track";
    track.setAttribute("role", "meter");
    track.setAttribute("aria-label", label);
    track.setAttribute("aria-valuemin", String(min));
    track.setAttribute("aria-valuemax", String(max));
    const fill = document.createElement("span");
    fill.className = "sc-bar-fill";
    track.append(fill);
    const output = document.createElement("output");
    output.className = "sc-bar-value";
    const increment = document.createElement("button");
    increment.type = "button";
    increment.className = "sc-word-arrow";
    increment.setAttribute("aria-label", "Increase " + label);
    increment.innerHTML = chevron("right");
    const update = (delta) => {
      value = Math.max(min, Math.min(max, value + delta));
      fill.style.width = (value / max * 100) + "%";
      track.setAttribute("aria-valuenow", String(value));
      output.value = String(value);
      output.textContent = String(value);
      root.dataset.value = String(value);
      root.dispatchEvent(new CustomEvent("barchange", { bubbles: true, detail: { value } }));
    };
    decrement.addEventListener("click", () => update(-1));
    increment.addEventListener("click", () => update(1));
    [decrement, increment].forEach((button) => {
      button.addEventListener("pointerdown", () => {
        button._repeat = window.setInterval(() => update(button === increment ? 1 : -1), 160);
      });
      ["pointerup", "pointerleave", "pointercancel"].forEach((type) => button.addEventListener(type, () => {
        if (button._repeat) window.clearInterval(button._repeat);
        button._repeat = null;
      }));
    });
    root.addEventListener("focusin", () => { root.dataset.focusMode = "true"; });
    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) root.dataset.focusMode = "false";
    });
    root.append(decrement, track, output, increment);
    update(0);
    return root;
  }

  const host = document.querySelector("#direct-primitives");
  if (!host || document.querySelector("[data-primitive-family='word-toggles']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-toggle-family";
  section.dataset.primitiveFamily = "word-toggles";
  section.innerHTML = '<div class="sc-section-head"><h2>06 / Word and value toggles</h2><p>SHARED WORD CONTROL SOURCE</p></div><p class="sc-toggle-intro">One word-control function powers all four layouts. Bar Toggle retains its numeric value model while sharing the same Studio rail, focus and motion contract.</p><div class="sc-toggle-grid" data-toggle-grid></div>';
  const grid = section.querySelector("[data-toggle-grid]");
  [["Left Side Toggle", "left", "left-side"], ["Right Side Toggle", "right", "right-side"], ["Arrow Toggle", "arrow", "arrow"], ["Double Side Toggle", "double", "double-side"]].forEach(([label, layout, id]) => {
    const card = document.createElement("article");
    card.className = "sc-toggle-card";
    const heading = document.createElement("h3");
    heading.textContent = label;
    card.append(heading, createWordControl({ id, label, layout }));
    grid.append(card);
  });
  const barCard = document.createElement("article");
  barCard.className = "sc-toggle-card sc-toggle-card-bar";
  const barHeading = document.createElement("h3");
  barHeading.textContent = "Bar Toggle";
  const bar = barToggle("bar-toggle", "Bar value");
  bar.title = "Hold either arrow to repeat the value change";
  barCard.append(barHeading, bar);
  grid.append(barCard);
  const note = document.createElement("p");
  note.className = "sc-toggle-footnote";
  note.textContent = "All specimens inherit the global five size tiers and active primary / secondary palette pair.";
  section.append(note);
  host.append(section);
})();