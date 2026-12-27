(() => {
  "use strict";
  const PATHS = Object.freeze({
    left:"m15 18-6-6 6-6", right:"m9 18 6-6-6-6",
    up:"m18 15-6-6-6 6", down:"m6 9 6 6 6-6"
  });
  const DELTAS = Object.freeze({ left:-1, down:-1, right:1, up:1 });
  const DEFAULT_LABELS = Object.freeze({
    left:"Previous", down:"Decrease", right:"Next", up:"Increase"
  });
  function createRail({
    side="start", directions=["up","down"], onStep=()=>{}, disabled=false,
    buttonClass, labels={}, onButton, railClass="sc-word-rail sc-split-rail",
    railLabel="Chevron controls", size, sliderRail=false
  }={}) {
    const orientation = directions.length === 1
      ? "single"
      : directions.length > 1 && directions.every(direction => direction==="left" || direction==="right")
        ? "horizontal" : "vertical";
    const rail=document.createElement("span");
    rail.className="sc-chevron-button-rail "+railClass;
    rail.dataset.rail=side;
    rail.dataset.orientation=orientation;
    if(size) rail.dataset.size=size;
    if(sliderRail) rail.dataset.sliderRail=side;
    rail.setAttribute("role","group");
    rail.setAttribute("aria-label",railLabel);
    directions.forEach(direction=>{
      if(!PATHS[direction]) throw new TypeError("Unsupported chevron direction: "+direction);
      const delta=DELTAS[direction];
      const button=document.createElement("button");
      button.type="button";
      button.className=buttonClass || (orientation==="vertical" || orientation==="single" ? "sc-side-action" : "sc-value-arrow");
      button.dataset.direction=direction;
      button.dataset.chevronButton="true";
      button.setAttribute("aria-label",labels[direction] || (DEFAULT_LABELS[direction]+" value"));
      button.disabled=typeof disabled==="function"?Boolean(disabled(direction,delta)):Boolean(disabled);
      button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+PATHS[direction]+'"/></svg>';
      button.addEventListener("click",event=>{
        button.dataset.chevronPop="true";
        if(button._chevronPopTimer!==undefined) window.clearTimeout(button._chevronPopTimer);
        button._chevronPopTimer=window.setTimeout(()=>{
          delete button.dataset.chevronPop;
          button._chevronPopTimer=undefined;
        },260);
        onStep(delta,event,button,direction);
      });
      onButton?.(button,direction,delta);
      rail.append(button);
    });
    return rail;
  }
  window.StudioChevronButtons=Object.freeze({createRail});
})();