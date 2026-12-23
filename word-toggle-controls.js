(() => {
  "use strict";
  const tiers = ["supreme", "standard", "compact", "mini", "micro"];
  const skins = ["solid", "color-swap", "white-indicator", "black-indicator"];
  const verticalVariants = ["primary-secondary", "black-fill", "primary-white-handle", "white-fill"];
  const labels = { solid:"V1 · PRIMARY / SECONDARY", "color-swap":"V2 · PRIMARY ↔ SECONDARY", "white-indicator":"V3 · WHITE INDICATOR", "black-indicator":"V4 · BLACK INDICATOR" };
  const variantLabels = { "primary-secondary":"PRIMARY / SECONDARY", "black-fill":"BLACK FILL", "primary-white-handle":"PRIMARY + WHITE HANDLE", "white-fill":"WHITE FILL" };
  const wordsFor = (skinIndex) => skinIndex === 0 ? ["WRITE","CREATE"] : ["OFF","ON"];

  function installMotion(root, handle, overlay, getBounds, value, variant, vertical) {
    let current = Boolean(value);
    let frame = 0;
    let busy = false;
    let step = 0;
    const reduced = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const settle = () => {
      const b = getBounds(current ? 1 : 0);
      if (b) {
        if (vertical) { handle.style.top = b.start + "px"; handle.style.height = b.size + "px"; }
        else { handle.style.left = b.start + "px"; handle.style.width = b.size + "px"; }
      }
      root.dataset.value = String(current);
      overlay.style.display = "none";
      overlay.style.clipPath = "";
      overlay.style.opacity = "";
      handle.style.background = "";
    };
    const color = (state) => {
      if (vertical) {
        if (variant === "primary-white-handle") return state ? "#fff" : "#000";
        if (variant === "black-fill" || variant === "white-fill") return "#000";
        return state ? "var(--sc-secondary)" : "var(--sc-primary)";
      }
      if (variant === "black-indicator") return "#000";
      if (variant === "white-indicator") return "#fff";
      if (variant === "color-swap" && state) return "var(--sc-primary)";
      return "var(--sc-secondary)";
    };
    const activate = (next) => {
      if (busy || next === current || root.getAttribute("aria-disabled") === "true") return;
      const from = getBounds(current ? 1 : 0), to = getBounds(next ? 1 : 0);
      current = next;
      root.dataset.value = String(next);
      root.setAttribute(vertical ? "aria-checked" : "aria-pressed", String(next));
      root.querySelectorAll("[data-word-option]").forEach(option => {
        if (!vertical) option.setAttribute("aria-pressed", String(option.dataset.wordOption === (next ? "1" : "0")));
        option.dataset.active = String(option.dataset.wordOption === (next ? "1" : "0"));
      });
      root.dispatchEvent(new CustomEvent("change", { bubbles:true, detail:{ value:next } }));
      if (!from || !to || reduced()) { settle(); return; }
      busy = true;
      step++;
      const velvet = step % 2 === 0;
      const duration = velvet ? 1500 : 1350;
      const reachEnd = velvet ? .58 : .70;
      const releaseStart = velvet ? .72 : .84;
      const start = performance.now();
      const low = Math.min(from.start, to.start);
      const high = Math.max(from.start + from.size, to.start + to.size);
      const extent = high - low;
      const fromColor = color(!next), toColor = color(next);
      handle.style.background = fromColor;
      overlay.style.background = toColor;
      overlay.style.display = "block";
      overlay.style.opacity = velvet ? "1" : "0";
      const clamp = n => Math.max(0, Math.min(1, n));
      const smooth = n => { const t=clamp(n); return t*t*(3-2*t); };
      const easeOut = n => 1-Math.pow(1-clamp(n),3);
      const easeInOut = n => { const t=clamp(n); return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; };
      const tick = now => {
        const t=clamp((now-start)/duration);
        const reach=(velvet?easeOut:smooth)(t/reachEnd);
        const release=(velvet?smooth:easeInOut)((t-releaseStart)/(1-releaseStart));
        const pos=t<releaseStart?from.start+(low-from.start)*reach+(t>=reachEnd?0:0):low+(to.start-low)*release;
        const size=t<releaseStart?from.size+(extent-from.size)*reach:extent+(to.size-extent)*release;
        if(vertical){handle.style.top=pos+"px";handle.style.height=size+"px";} else {handle.style.left=pos+"px";handle.style.width=size+"px";}
        if(velvet) {
          const wipe=smooth((t-.45)/.55);
          overlay.style.clipPath=vertical
            ? (next ? "inset("+((1-wipe)*100)+"% 0 0 0)" : "inset(0 0 "+((1-wipe)*100)+"% 0)")
            : (next ? "inset(0 0 0 "+((1-wipe)*100)+"%)" : "inset(0 "+((1-wipe)*100)+"% 0 0)");
        } else overlay.style.opacity=String(smooth((t-.35)/.65));
        if(t<1) frame=requestAnimationFrame(tick);
        else { busy=false; settle(); }
      };
      frame=requestAnimationFrame(tick);
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { if(!busy) settle(); }) : null;
    observer?.observe(root);
    root.addEventListener("keydown", event => {
      if(event.key===" " || event.key==="Enter") { event.preventDefault(); activate(!current); }
      if(event.key==="ArrowLeft" || event.key==="ArrowUp") { event.preventDefault(); activate(false); }
      if(event.key==="ArrowRight" || event.key==="ArrowDown") { event.preventDefault(); activate(true); }
    });
    root.addEventListener("click", event => {
      if(event.target.closest("[data-word-option]")) activate(event.target.closest("[data-word-option]").dataset.wordOption==="1");
      else if(vertical) activate(!current);
    });
    settle();
    return { setValue(next) { if(typeof next==="boolean") { current=next; settle(); } }, destroy() { cancelAnimationFrame(frame); observer?.disconnect(); } };
  }

  function horizontal({ id, size, skin, words, value=false }) {
    const root=document.createElement("div");
    root.className="sc-word-toggle";
    root.dataset.primitive="StudioWordToggle";
    root.dataset.size=size;
    root.dataset.skin=skin;
    root.dataset.value=String(value);
    root.setAttribute("role","group");
    root.setAttribute("aria-label",id);
    const handle=document.createElement("span"); handle.className="sc-word-toggle__handle"; handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span"); overlay.className="sc-word-toggle__overlay"; overlay.setAttribute("aria-hidden","true");
    const options=words.map((word,index)=>{
      const button=document.createElement("button"); button.type="button"; button.className="sc-word-toggle__word"; button.dataset.wordOption=String(index);
      button.textContent=word; button.setAttribute("aria-pressed",String(Boolean(value)===(index===1))); button.dataset.active=String(Boolean(value)===(index===1));
      return button;
    });
    root.append(handle,overlay,...options);
    const getBounds=index=>{
      const target=options[index], r=root.getBoundingClientRect(), t=target.getBoundingClientRect();
      const inset=size==="supreme"?5.5:size==="compact"?2:size==="mini"?1.5:size==="micro"?1:2.75;
      return {start:t.left-r.left-root.clientLeft+(t.width-Math.max(t.width-inset*2,Number(size)*.272727))/2,size:Math.max(t.width-inset*2,Number(size)*.272727)};
    };
    const api=installMotion(root,handle,overlay,getBounds,value,skin,false);
    root.setValue=api.setValue; root.destroy=api.destroy;
    return root;
  }

  function vertical({ id, size, variant, words=["WRITE","CREATE"], value=false }) {
    const root=document.createElement("button"); root.type="button";
    root.className="sc-vertical-word-toggle";
    root.dataset.primitive="StudioVerticalWordToggle"; root.dataset.size=size; root.dataset.variant=variant; root.dataset.value=String(value);
    root.setAttribute("role","switch"); root.setAttribute("aria-checked",String(value)); root.setAttribute("aria-label",id);
    const handle=document.createElement("span"); handle.className="sc-vertical-word-toggle__handle"; handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span"); overlay.className="sc-vertical-word-toggle__overlay"; overlay.setAttribute("aria-hidden","true");
    const options=words.map((word,index)=>{const span=document.createElement("span");span.className="sc-vertical-word-toggle__word";span.dataset.wordOption=String(index);span.dataset.active=String(Boolean(value)===(index===1));span.textContent=word;return span;});
    root.append(handle,overlay,...options);
    const getBounds=index=>{const r=root.getBoundingClientRect(),t=options[index].getBoundingClientRect();return {start:t.top-r.top-root.clientTop,size:t.height};};
    const api=installMotion(root,handle,overlay,getBounds,value,variant,true);
    root.setValue=api.setValue; root.destroy=api.destroy;
    return root;
  }

  window.StudioWordToggle=horizontal;
  window.StudioVerticalWordToggle=vertical;
  const host=document.querySelector("#direct-primitives");
  if(!host || host.querySelector("[data-primitive-family='canonical-word-toggles']")) return;
  const section=document.createElement("section");
  section.className="sc-section sc-word-toggle-library";
  section.dataset.primitiveFamily="canonical-word-toggles";
  section.innerHTML='<div class="sc-section-head"><h2>07 / Canonical word toggles</h2><p>VIEWTUBE CPL · SOURCE-LED PORT</p></div><p class="sc-word-toggle-intro">Independent horizontal and vertical word-toggle primitives. Every specimen has its own state and inherits the active Studio color pair.</p><div class="sc-word-toggle-family" data-horizontal-word-toggle-family><h3>WORD TOGGLE · FIVE SIZES × FOUR SKINS</h3></div><div class="sc-vertical-word-toggle-family" data-vertical-word-toggle-family><h3>VERTICAL WORD TOGGLE · FIVE SIZES × FOUR VARIANTS</h3></div>';
  const horizontalHost=section.querySelector("[data-horizontal-word-toggle-family]");
  const verticalHost=section.querySelector("[data-vertical-word-toggle-family]");
  tiers.forEach(size=>{
    const row=document.createElement("div");row.className="sc-word-toggle-size-row";row.innerHTML='<strong>'+size.toUpperCase()+' · WORD TOGGLE</strong><div class="sc-word-toggle-variants"></div>';
    skins.forEach((skin,index)=>{const item=document.createElement("div");item.className="sc-word-toggle-specimen";item.innerHTML='<small>'+labels[skin]+'</small>';item.append(horizontal({id:size+" "+labels[skin],size,skin,words:wordsFor(index)}));row.querySelector(".sc-word-toggle-variants").append(item);});
    horizontalHost.append(row);
  });
  tiers.forEach(size=>{
    const row=document.createElement("div");row.className="sc-vertical-word-toggle-size-row";row.innerHTML='<strong>'+size.toUpperCase()+' · VERTICAL WORD TOGGLE</strong><div class="sc-vertical-word-toggle-variants"></div>';
    verticalVariants.forEach(variant=>{const item=document.createElement("div");item.className="sc-vertical-word-toggle-specimen";item.innerHTML='<small>'+variantLabels[variant]+'</small>';item.append(vertical({id:size+" "+variant,size,variant,words:variant==="primary-secondary"?["WRITE","CREATE"]:["OFF","ON"]}));row.querySelector(".sc-vertical-word-toggle-variants").append(item);});
    verticalHost.append(row);
  });
  host.append(section);
})();