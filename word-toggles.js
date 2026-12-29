(() => {
  "use strict";
  const DEFAULT_OPTIONS = ["WORDS", "CHARACTERS", "SENTENCES", "PARAGRAPHS"];
  const focusHoldMs = 1500;
  const metrics = {
    titanic:{bar:32,gap:6,pad:24}, macro:{bar:26.4,gap:5,pad:20},
    supreme:{bar:20.73,gap:4,pad:16}, standard:{bar:15.2,gap:3,pad:12},
    medium:{bar:12,gap:2.5,pad:10}, compact:{bar:9.6,gap:2,pad:8},
    mini:{bar:7,gap:1.5,pad:6}, micro:{bar:4,gap:1,pad:4}
  };
  const glyph = (direction) => {
    const paths = {left:"m15 18-6-6 6-6",right:"m9 18 6-6-6-6",up:"m18 15-6-6-6 6",down:"m6 9 6 6 6-6"};
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+paths[direction]+'"/></svg>';
  };
  function focusContract(root) {
    let timer = null;
    const clear = () => { if (timer !== null) window.clearTimeout(timer); timer = null; };
    const start = () => { clear(); root.dataset.vtInteractionFocus = "true"; };
    const end = () => { clear(); timer = window.setTimeout(() => { delete root.dataset.vtInteractionFocus; timer = null; }, focusHoldMs); };
    const pulse = () => { start(); end(); };
    root.addEventListener("pointerdown", start, true);
    root.addEventListener("pointerup", end, true);
    root.addEventListener("pointercancel", end, true);
    root.addEventListener("click", pulse, true);
    root.addEventListener("focusin", start);
    root.addEventListener("focusout", (event) => { if (!root.contains(event.relatedTarget)) end(); });
    root.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") pulse();
    });
    return { pulse, clear };
  }


  // The single word-control source used by Arrow, Side and both halves of Double Side.
  function createWordControl({ id, label, options = DEFAULT_OPTIONS, value, layout = "arrow", arrowSide = "right", disabled = false, reserveLabel, canStep }) {
    let current = options.indexOf(value);
    if (current < 0) current = 0;
    const root = document.createElement("div");
    root.className = "sc-word-control";
    root.dataset.layout = layout;
    root.dataset.arrowSide = arrowSide;
    root.dataset.controlId = id;
    root.dataset.value = options[current] || "";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    if (disabled) root.setAttribute("aria-disabled", "true");
    const face = document.createElement("span");
    face.className = "sc-word-face";
    face.setAttribute("aria-live", "polite");
    face.setAttribute("aria-atomic", "true");
    face.title = options[current] || "";
    const measure = reserveLabel ? document.createElement("span") : null;
    if (measure) { measure.className = "sc-word-measure"; measure.setAttribute("aria-hidden","true"); measure.textContent = reserveLabel; }
    const render = (direction) => {
      const previous = face.textContent;
      face.replaceChildren();
      const currentLabel = document.createElement("span");
      currentLabel.textContent = options[current] || "";
      face.append(currentLabel);
      if (measure) face.append(measure);
      face.title = options[current] || "";
      root.dataset.value = options[current] || "";
      face.dataset.motion = direction > 0 ? "next" : direction < 0 ? "previous" : "rest";
      face.dataset.previousValue = previous;
    };
    const isStepDisabled = (direction) => {
      if (disabled) return true;
      if (!canStep || !options.length) return false;
      const delta = direction === "left" || direction === "up" ? -1 : 1;
      const nextIndex = (current + delta + options.length) % options.length;
      return !canStep(delta, options[nextIndex], options[current], nextIndex, current);
    };
    const syncRailDisabled = () => {
      root.querySelectorAll("[data-direction]").forEach((button) => {
        button.disabled = isStepDisabled(button.dataset.direction);
      });
    };
    const step = (direction) => {
      if (disabled || !options.length) return;
      const nextIndex = (current + direction + options.length) % options.length;
      if (nextIndex === current) return;
      if (canStep && !canStep(direction, options[nextIndex], options[current], nextIndex, current)) return;
      current = nextIndex;
      render(direction);
      syncRailDisabled();
      root.dispatchEvent(new CustomEvent("wordchange", { bubbles:true, detail:{ value:options[current], index:current } }));
    };
    render(0);
    if (layout === "side") {
      const sideRail = window.StudioChevronButtons.createRail({side:arrowSide === "left" ? "start" : "end",directions:["up","down"],onStep:step,disabled:isStepDisabled,labels:{up:"Next option",down:"Previous option"},railLabel:label+" controls"});
      if (arrowSide === "left") root.append(sideRail, face);
      else root.append(face, sideRail);
    } else {
      if (layout === "arrow" && (arrowSide === "left" || arrowSide === "double")) root.append(window.StudioChevronButtons.createRail({side:"start",directions:["left"],onStep:step,disabled:isStepDisabled,labels:{left:"Previous option"},railLabel:label+" controls"}));
      root.append(face);
      if (layout === "arrow" && (arrowSide === "right" || arrowSide === "double")) root.append(window.StudioChevronButtons.createRail({side:"end",directions:["right"],onStep:step,disabled:isStepDisabled,labels:{right:"Next option"},railLabel:label+" controls"}));
    }
    syncRailDisabled();
    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); step(1); }
    });
    focusContract(root);
    root.setValue = (nextValue) => {
      const index = options.indexOf(nextValue);
      if (index < 0) return false;
      current = index; render(0); syncRailDisabled(); return true;
    };
    return root;
  }

  function labeledDoubleSideToggle({
    id, left, right, centerLabel = "SORT BY:", centerSecondaryLabel = ":VIDEOS", disabled = false
  }) {
    const root = document.createElement("div");
    root.className = "sc-double-side-toggle sc-labeled-double-side-toggle";
    root.dataset.controlId = id;
    root.dataset.size = document.documentElement.dataset.size || "standard";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioValueToggle = "double";
    root.dataset.variant = "v1";
    root.dataset.rightAppearance = "primary";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "Labeled double side toggle");
    if (disabled) root.setAttribute("aria-disabled", "true");
    const leftSide = createWordControl({
      id:id+"-left", label:left.label || "Format", options:left.options, value:left.value,
      layout:"side", arrowSide:"left", disabled:disabled || left.disabled
    });
    const rightSide = createWordControl({
      id:id+"-right", label:right.label || "Sort", options:right.options, value:right.value,
      layout:"side", arrowSide:"right", disabled:disabled || right.disabled
    });
    const label = document.createElement("span");
    label.className = "sc-labeled-double-side-toggle__label";
    label.setAttribute("aria-hidden", "true");
    const primaryLine = document.createElement("span");
    primaryLine.className = "sc-labeled-double-side-toggle__label-line";
    primaryLine.textContent = centerLabel;
    label.append(primaryLine);
    if (centerSecondaryLabel) {
      const secondaryLine = document.createElement("span");
      secondaryLine.className = "sc-labeled-double-side-toggle__label-line";
      secondaryLine.textContent = centerSecondaryLabel;
      label.append(secondaryLine);
    }
    const leftWrap = document.createElement("div");
    leftWrap.className = "sc-double-side";
    leftWrap.append(leftSide);
    const rightWrap = document.createElement("div");
    rightWrap.className = "sc-double-side";
    rightWrap.append(rightSide);
    root.append(leftWrap, label, rightWrap);
    focusContract(root);
    return root;
  }

  function doubleSideToggle({ id, left, right, variant = "v1", rightAppearance = "primary", disabled = false }) {
    const root = document.createElement("div");
    root.className = "sc-double-side-toggle";
    root.dataset.variant = variant;
    root.dataset.rightAppearance = rightAppearance;
    root.dataset.controlId = id;
    root.setAttribute("role","group");
    root.setAttribute("aria-label","Double Side Toggle");
    if (disabled) root.setAttribute("aria-disabled","true");
    const leftSide = document.createElement("div");
    leftSide.className = "sc-double-side";
    const rightSide = document.createElement("div");
    rightSide.className = "sc-double-side";
    leftSide.append(createWordControl({ id:id+"-left", label:left.label || "Left value", options:left.options || DEFAULT_OPTIONS, value:left.value, layout:"side", arrowSide:"left", disabled:disabled || left.disabled }));
    rightSide.append(createWordControl({ id:id+"-right", label:right.label || "Right value", options:right.options || DEFAULT_OPTIONS, value:right.value, layout:"side", arrowSide:"right", disabled:disabled || right.disabled }));
    root.append(leftSide);
    if (variant !== "v2") {
      const divider = document.createElement("span");
      divider.className = "sc-double-divider";
      divider.setAttribute("aria-hidden","true");
      root.append(divider);
    }
    root.append(rightSide);
    focusContract(root);
    return root;
  }

  function barToggle({ id, label = "Bar Toggle", value = 50, disabled = false, size = "standard", holdDelayMs = 350, repeatIntervalMs = 100, barCount }) {
    let percent = Math.max(0,Math.min(100,Number(value)||0));
    let count = barCount || 10;
    let activeSize = size;
    let repeatTimer = null;
    let repeatActive = false;
    let tooltipTimer = null;
    let cellAnimationTimer = null;
    let animationGeneration = 0;
    let cells = [];
    const root = document.createElement("div");
    root.className = "sc-bar-toggle";
    root.dataset.controlId = id;
    root.dataset.size = activeSize;
    root.setAttribute("role","group");
    root.setAttribute("aria-label",label);
    let left;
    let right;
    const bars = document.createElement("div");
    bars.className = "sc-bar-track";
    bars.setAttribute("role","group");
    bars.setAttribute("aria-label",label+" level");
    const tooltip = document.createElement("span");
    tooltip.className = "sc-bar-tooltip";
    tooltip.setAttribute("aria-hidden","true");
    const meter = document.createElement("span");
    meter.className = "sc-bar-meter-sr-only";
    meter.setAttribute("role","meter");
    meter.setAttribute("aria-label",label+" level");
    meter.setAttribute("aria-valuemin","0");
    meter.setAttribute("aria-valuemax","100");
    const filledCount = () => Math.max(0,Math.min(count,Math.round(percent/100*count)));
    const clearCellAnimation = () => {
      animationGeneration++;
      if(cellAnimationTimer!==null) window.clearTimeout(cellAnimationTimer);
      cellAnimationTimer=null;
      delete bars.dataset.animating;
      cells.forEach((cell)=>cell.style.removeProperty("--sc-bar-cell-delay"));
    };
    const selectCell = (index) => {
      if(disabled || index<0 || index>=count) return;
      const previousFilled=filledCount();
      const nextPercent=(index+1)/count*100;
      if(Math.abs(nextPercent-percent)<.0001) return;
      percent=nextPercent;
      paint(previousFilled,true);
      flashTooltip();
      root.dispatchEvent(new CustomEvent("barchange",{bubbles:true,detail:{value:percent,index}}));
    };
    const createCells = () => {
      cells=[];
      bars.replaceChildren();
      for(let index=0;index<count;index++){
        const cell=document.createElement("button");
        cell.type="button";
        cell.className="sc-bar-cell";
        cell.dataset.index=String(index);
        cell.disabled=disabled;
        cell.addEventListener("click",()=>selectCell(index));
        cell.addEventListener("keydown",(event)=>{
          let next=index;
          if(event.key==="ArrowRight"||event.key==="ArrowUp") next=Math.min(count-1,index+1);
          else if(event.key==="ArrowLeft"||event.key==="ArrowDown") next=Math.max(0,index-1);
          else if(event.key==="Home") next=0;
          else if(event.key==="End") next=count-1;
          else return;
          event.preventDefault();
          if(next!==index){selectCell(next);cells[next]?.focus();}
        });
        cells.push(cell);
        bars.append(cell);
      }
    };
    const paint = (previousFilled=null,animate=false) => {
      if(cells.length!==count) createCells();
      if(animate) clearCellAnimation();
      const filled=filledCount();
      const reducedMotion=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cells.forEach((cell,index)=>{
        cell.dataset.active=String(index<filled);
        cell.setAttribute("aria-pressed",String(index<filled));
        cell.setAttribute("aria-label","Set "+label+" to "+Math.round((index+1)/count*100)+" percent");
        cell.tabIndex=index===Math.max(0,filled-1)?0:-1;
        const changed=previousFilled!==null && index>=Math.min(previousFilled,filled) && index<Math.max(previousFilled,filled);
        if(animate && !reducedMotion && changed){
          const order=filled>previousFilled ? index-previousFilled : previousFilled-1-index;
          cell.style.setProperty("--sc-bar-cell-delay",(order*55)+"ms");
        } else cell.style.removeProperty("--sc-bar-cell-delay");
      });
      if(filled>0){
        tooltip.textContent=Math.round(percent)+"%";
        tooltip.classList.remove("is-empty");
        cells[filled-1].append(tooltip);
      } else {
        tooltip.textContent=Math.round(percent)+"%";
        tooltip.classList.add("is-empty");
        bars.append(tooltip);
      }
      bars.setAttribute("aria-label",label+" level "+Math.round(percent)+" percent");
      meter.setAttribute("aria-valuenow",String(Math.round(percent)));
      bars.dataset.barCount=String(count);
      root.dataset.value=String(Math.round(percent));
      if(left) left.disabled=disabled || percent<=0;
      if(right) right.disabled=disabled || percent>=100;
      if(animate && !reducedMotion && previousFilled!==null && previousFilled!==filled){
        bars.dataset.animating="true";
        const generation=animationGeneration;
        const duration=Math.abs(filled-previousFilled)*55+130;
        cellAnimationTimer=window.setTimeout(()=>{
          if(generation!==animationGeneration) return;
          delete bars.dataset.animating;
          cells.forEach((cell)=>cell.style.removeProperty("--sc-bar-cell-delay"));
          cellAnimationTimer=null;
        },duration);
      } else if(!animate) {
        clearCellAnimation();
      }
    };
    const flashTooltip = () => {
      bars.dataset.adjusting="true";
      if(tooltipTimer!==null) window.clearTimeout(tooltipTimer);
      tooltipTimer=window.setTimeout(()=>{delete bars.dataset.adjusting;tooltipTimer=null;},1400);
      focus.pulse();
    };
    const stepSize = () => 100/count;
    const step = (direction) => {
      if(disabled) return;
      const previousFilled=filledCount();
      const at=Math.round(percent/stepSize())*stepSize();
      const nextPercent=Math.max(0,Math.min(100,at+direction*stepSize()));
      if(nextPercent===percent) return;
      percent=nextPercent;
      paint(previousFilled,true);
      flashTooltip();
      root.dispatchEvent(new CustomEvent("barchange",{bubbles:true,detail:{value:percent}}));
    };
    const leftRail=window.StudioChevronButtons.createRail({side:"start",directions:["left"],onStep:step,disabled,railLabel:label+" controls"});
    const rightRail=window.StudioChevronButtons.createRail({side:"end",directions:["right"],onStep:step,disabled,railLabel:label+" controls"});
    left=leftRail.querySelector("button");
    right=rightRail.querySelector("button");
    const stopRepeat=()=>{repeatActive=false;delete left.dataset.pressHolding;delete right.dataset.pressHolding;if(repeatTimer!==null)window.clearTimeout(repeatTimer);repeatTimer=null;};
    const startRepeat=(direction,button)=>{stopRepeat();button.dataset.pressHolding="true";step(direction);repeatActive=true;repeatTimer=window.setTimeout(function repeat(){if(!repeatActive)return;step(direction);repeatTimer=window.setTimeout(repeat,repeatIntervalMs);},holdDelayMs);};
    left.addEventListener("pointerdown",()=>startRepeat(-1,left));
    right.addEventListener("pointerdown",()=>startRepeat(1,right));
    [left,right].forEach((button)=>["pointerup","pointerleave","pointercancel","lostpointercapture"].forEach((type)=>button.addEventListener(type,stopRepeat)));
    left.addEventListener("keydown",(event)=>{if(event.key===" "||event.key==="Enter"){event.preventDefault();step(-1);}});
    right.addEventListener("keydown",(event)=>{if(event.key===" "||event.key==="Enter"){event.preventDefault();step(1);}});
    const focus=focusContract(root);
    root.append(leftRail,bars,rightRail,meter);
    const measure=()=>{
      if(barCount) return;
      const metric=metrics[activeSize]||metrics.standard;
      const computed=window.getComputedStyle(bars);
      const padding=(parseFloat(computed.paddingLeft)||0)+(parseFloat(computed.paddingRight)||0);
      const inner=Math.max(0,bars.clientWidth-padding);
      const gap=parseFloat(computed.columnGap||computed.gap)||metric.gap;
      const nextCount=Math.max(1,Math.min(40,Math.floor((inner+gap)/(metric.bar+gap))||1));
      if(nextCount!==count){clearCellAnimation();count=nextCount;paint();}
    };
    paint();
    const sizeSelector=document.querySelector("#size-tier");
    if(sizeSelector) sizeSelector.addEventListener("change",()=>{activeSize=sizeSelector.value;root.dataset.size=activeSize;measure();});
    if(typeof ResizeObserver!=="undefined"){
      const observer=new ResizeObserver(measure);
      observer.observe(root);
      observer.observe(bars);
      root._observer=observer;
    }
    root.setValue=(next)=>{percent=Math.max(0,Math.min(100,Number(next)||0));paint();};
    root.destroy=()=>{stopRepeat();clearCellAnimation();if(tooltipTimer!==null)window.clearTimeout(tooltipTimer);if(root._observer)root._observer.disconnect();focus.clear();};
    return root;
  }

  window.StudioWordToggles = Object.freeze({ createWordControl, doubleSideToggle, labeledDoubleSideToggle, barToggle });
  const host=document.querySelector("#direct-primitives");
  if(!host || document.querySelector("[data-primitive-family='word-toggles']")) return;
  const section=document.createElement("section");
  section.className="sc-section sc-toggle-family";
  section.dataset.primitiveFamily="word-toggles";
  section.innerHTML='<div class="sc-section-head"><h2>06 / Word and value toggles</h2><p>VIEWTUBE VALUE-TOGGLE FAMILY</p></div><p class="sc-toggle-intro">Arrow, Side and Double Side Toggles share one word-control source. Bar Toggle uses the same Studio rails, focus contract and adaptive value-meter behavior.</p><div class="sc-toggle-grid" data-toggle-grid></div>';
  const grid=section.querySelector("[data-toggle-grid]");
  const add=(label,control,wide=false)=>{
    const heading=document.createElement("h3");
    heading.className="sc-toggle-label";
    heading.textContent=label;
    if(wide) control.dataset.toggleWide="true";
    grid.append(heading,control);
  };
  add("Left Side Toggle",createWordControl({id:"left-side-toggle",label:"Choose value",layout:"side",arrowSide:"left"}));
  add("Right Side Toggle",createWordControl({id:"right-side-toggle",label:"Choose value",layout:"side",arrowSide:"right"}));
  add("Arrow Toggle",createWordControl({id:"arrow-toggle",label:"Choose value",layout:"arrow",arrowSide:"double"}));
  add("Double Side Toggle",doubleSideToggle({id:"double-side-toggle",left:{value:"WORDS"},right:{value:"CHARACTERS"}}));
  add("Labeled Double Side Toggle",labeledDoubleSideToggle({
    id:"labeled-double-side-toggle",
    centerLabel:"SORT BY:",
    centerSecondaryLabel:":VIDEOS",
    left:{label:"Video format",options:["ALL VIDEOS","SHORTS ONLY","LONG FORM ONLY"],value:"ALL VIDEOS"},
    right:{label:"Sort videos",options:["DATE","VIEWS","LENGTH","TITLE"],value:"DATE"}
  }),true);
  const note=document.createElement("p");note.className="sc-toggle-footnote";
  note.textContent="Each control inherits the global five-tier sizing and active palette pair. Double Side Toggle and Labeled Double Side Toggle expose independent left and right values.";
  section.append(note);host.append(section);

  // Bar Toggle is a numeric level control, so keep it in its own specimen
  // section for the Numbers group rather than nesting it with word controls.
  const barSection=document.createElement("section");
  barSection.className="sc-section sc-toggle-family sc-bar-toggle-family";
  barSection.dataset.primitiveFamily="bar-toggle";
  barSection.innerHTML='<div class="sc-section-head"><h2>08 / Bar Toggle</h2><p>NUMERIC BAR-LEVEL CONTROL</p></div><p class="sc-toggle-intro">A bounded 0–100 bar value control with shared Studio rails, global sizing, paired colors and press-and-hold adjustment.</p><div class="sc-toggle-grid" data-bar-toggle-grid></div>';
  const barGrid=barSection.querySelector("[data-bar-toggle-grid]");
  const barHeading=document.createElement("h3");
  barHeading.className="sc-toggle-label";
  barHeading.textContent="Bar Toggle";
  const barControl=barToggle({id:"bar-toggle",value:62});
  barControl.dataset.toggleWide="true";
  barGrid.append(barHeading,barControl);
  host.append(barSection);
})();