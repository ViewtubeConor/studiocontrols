(() => {
  "use strict";
  const root = document.documentElement;
  const tiers = ["titanic","macro","supreme","standard","medium","compact","mini","micro"];
  const classForSize = value => tiers.includes(value) ? value : "standard";
  const readSize = () => classForSize(document.querySelector("#size-tier")?.value || root.dataset.size || "standard");
  const clamp = n => Math.max(0, Math.min(1, n));
  const mix = (a,b,t) => a+(b-a)*t;
  const smooth = n => { const t=clamp(n); return t*t*(3-2*t); };
  const easeOut = n => 1-Math.pow(1-clamp(n),3);
  const easeInOut = n => { const t=clamp(n); return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; };
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;

  function animateMeasured({rootEl,handle,overlay,from,to,measure,orientation,variant,onChange}) {
    let latest = Boolean(from), step = 0, busy = false, frame = 0;
    const settle = next => {
      const b=measure(next?1:0);
      if(b){
        if(orientation==="vertical"){
          handle.style.bottom="auto"; handle.style.insetBlockEnd="auto";
          handle.style.top=b.top+"px"; handle.style.height=b.height+"px";
        } else {
          handle.style.setProperty("--vt-word-toggle-handle-left",b.left+"px");
          handle.style.setProperty("--vt-word-toggle-handle-width",b.width+"px");
        }
      }
      rootEl.dataset.value=String(next);
      handle.style.background="";
      rootEl.style.backgroundColor="";
      overlay.style.display="none"; overlay.style.opacity=""; overlay.style.clipPath=""; overlay.style.background="";
      latest=next;
    };
    const indicatorColor = active => {
      if(orientation==="horizontal"){
        if(variant==="black-indicator") return "#000";
        if(variant==="white-indicator") return "#fff";
        if(variant==="color-swap" && active) return "var(--sc-primary)";
        return "var(--sc-secondary)";
      }
      if(variant==="primary-white-handle") return active?"#fff":"#000";
      if(variant==="white-fill"||variant==="black-fill") return "#000";
      return active?"var(--sc-secondary)":"var(--sc-primary)";
    };
    const blendColors=(a,b,progress)=>{
      if(a===b)return a;
      const rgb=color=>{
        const probe=document.createElement("span"); probe.style.color=color; rootEl.appendChild(probe);
        const resolved=getComputedStyle(probe).color; probe.remove();
        const channels=resolved.match(/[\d.]+/g); return channels?channels.slice(0,3).map(Number):null;
      };
      const x=rgb(a),y=rgb(b); if(!x||!y)return progress<1?a:b;
      return "rgb("+x.map((v,i)=>Math.round(v+(y[i]-v)*progress)).join(" ")+")";
    };
    const notify = next => {
      rootEl.dispatchEvent(new CustomEvent("change", { bubbles:true, detail:{ value:next } }));
      onChange?.(next);
    };
    const activate = next => {
      if(busy || next===latest || rootEl.disabled || rootEl.getAttribute("aria-disabled")==="true")return;
      const source=measure(latest?1:0), destination=measure(next?1:0);
      if(!source||!destination){latest=next;rootEl.dataset.value=String(next);if(orientation==="vertical")rootEl.setAttribute("aria-checked",String(next));notify(next);return;}
      const fromState=latest;
      const backgroundFrom=getComputedStyle(rootEl).backgroundColor;
      const velvet=Math.floor(step/2)%2===1;
      const duration=velvet ? 1500 : 1350, reachEnd=velvet ? 0.58 : 0.70, releaseStart=velvet ? 0.72 : 0.84;
      const fromColor=indicatorColor(fromState),toColor=indicatorColor(next);
      const low=orientation==="vertical"?Math.min(source.top,destination.top):Math.min(source.left,destination.left);
      const high=orientation==="vertical"
        ? Math.max(source.top+source.height,destination.top+destination.height)
        : Math.max(source.left+source.width,destination.left+destination.width);
      const expanded=high-low;
      step++;busy=true;rootEl.dataset.motion=velvet?"Velvet Release":"Late Silk";
      rootEl.dataset.value=String(next);
      const backgroundTo=getComputedStyle(rootEl).backgroundColor;
      rootEl.style.backgroundColor=backgroundFrom;
      if(orientation==="vertical")rootEl.setAttribute("aria-checked",String(next));
      else rootEl.querySelectorAll("[data-word-index]").forEach((word,i)=>{const active=next===(i===1);word.setAttribute("aria-pressed",String(active));word.classList.toggle("is-active",active);});
      handle.style.background=fromColor;
      overlay.style.background=toColor;
      overlay.style.display=velvet||orientation==="vertical"?"block":"none";
      overlay.style.opacity=orientation==="vertical"&&!velvet?"0":(velvet?"1":"");
      overlay.style.clipPath=velvet?(orientation==="vertical"?"inset(100% 0 0 0)":""):"none";
      notify(next);
      if(reducedMotion()){busy=false;settle(next);return;}
      const started=performance.now();
      const tick=now=>{
        const t=clamp((now-started)/duration);
        rootEl.style.backgroundColor=blendColors(backgroundFrom,backgroundTo,smooth(t));
        const reach=(velvet?easeOut:smooth)(t/reachEnd);
        const release=(velvet?smooth:easeInOut)((t-releaseStart)/(1-releaseStart));
        if(orientation==="vertical"){
          const pos=t<releaseStart?mix(source.top,low,reach):mix(low,destination.top,release);
          const extent=t<releaseStart?mix(source.height,expanded,reach):mix(expanded,destination.height,release);
          handle.style.bottom="auto";handle.style.insetBlockEnd="auto";
          handle.style.top=pos+"px";handle.style.height=extent+"px";
        }else{
          const pos=t<releaseStart?mix(source.left,low,reach):mix(low,destination.left,release);
          const extent=t<releaseStart?mix(source.width,expanded,reach):mix(expanded,destination.width,release);
          handle.style.setProperty("--vt-word-toggle-handle-left",pos+"px");
          handle.style.setProperty("--vt-word-toggle-handle-width",extent+"px");
        }
        if(velvet){
          handle.style.background=fromColor;
          const wipe=smooth((t-.45)/.55);
          if(orientation==="vertical") overlay.style.clipPath=next
            ?"inset("+((1-wipe)*100)+"% 0 0 0)"
            :"inset(0 0 "+((1-wipe)*100)+"% 0)";
          else overlay.style.clipPath=next
            ?"inset(0 0 0 "+((1-wipe)*100)+"%)"
            :"inset(0 "+((1-wipe)*100)+"% 0 0)";
        }else if(orientation==="vertical"){
          overlay.style.opacity=String(smooth((t-.35)/.65));
        }else if(variant==="color-swap"){
          handle.style.background=blendColors(fromColor,toColor,smooth((t-.35)/.65));
        }else handle.style.background=fromColor;
        if(t<1)frame=requestAnimationFrame(tick);else{busy=false;settle(next);}
      };
      frame=requestAnimationFrame(tick);
    };
    const keydown=event=>{
      if(event.key===" "||event.key==="Enter"){event.preventDefault();activate(!latest);}
      if(orientation==="vertical"){
        if(event.key==="ArrowDown"){event.preventDefault();activate(true);}
        if(event.key==="ArrowUp"){event.preventDefault();activate(false);}
      }else{
        if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();activate(event.key==="ArrowRight");}
      }
    };
    rootEl.addEventListener("keydown",keydown);
    rootEl.addEventListener("click",event=>{
      const option=event.target.closest("[data-word-index]");
      if(orientation==="horizontal"&&option)activate(option.dataset.wordIndex==="1");
      else if(orientation==="vertical")activate(!latest);
    });
    const observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(()=>{if(!busy)settle(latest);}):null;
    observer?.observe(rootEl);
    rootEl.querySelectorAll("[data-word-index]").forEach(node=>observer?.observe(node));
    const resize=()=>{if(!busy)settle(latest);};
    window.addEventListener("resize",resize);
    document.fonts?.ready?.then(resize);
    settle(Boolean(from));
    return {setValue(next){if(typeof next==="boolean"&&!busy){latest=next;rootEl.dataset.value=String(next);if(orientation==="vertical")rootEl.setAttribute("aria-checked",String(next));else rootEl.querySelectorAll("[data-word-index]").forEach((word,i)=>{const active=next===(i===1);word.setAttribute("aria-pressed",String(active));word.classList.toggle("is-active",active);});settle(next);}},destroy(){cancelAnimationFrame(frame);observer?.disconnect();window.removeEventListener("resize",resize);rootEl.removeEventListener("keydown",keydown);}};
  }

  function horizontal({words=["OFF","ON"],value=false,skin="solid",size="standard",onValueChange}){
    const el=document.createElement("div");el.className="sc-word-toggle vt-word-toggle "+("is-"+skin);
    el.dataset.primitive="StudioWordToggle";el.dataset.size=size;el.dataset.value=String(value);
    el.setAttribute("role","group");el.setAttribute("aria-label",words.join(" / "));
    const handle=document.createElement("span");handle.className="sc-word-toggle__handle";handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span");overlay.className="sc-word-toggle__overlay";overlay.setAttribute("aria-hidden","true");
    el.append(handle,overlay);
    words.forEach((word,index)=>{const b=document.createElement("button");b.type="button";b.className="sc-word-toggle__word";b.dataset.wordIndex=String(index);b.textContent=word;b.setAttribute("aria-pressed",String(Boolean(value)===(index===1)));if(Boolean(value)===(index===1))b.classList.add("is-active");el.append(b);});
    const measure=index=>{
      const target=el.querySelectorAll("[data-word-index]")[index],r=el.getBoundingClientRect(),t=target.getBoundingClientRect();
      const currentSize=el.dataset.size||size;
      const inset=({titanic:5.5,macro:4,supreme:5.5,standard:2.75,medium:2.25,compact:2,mini:1.5,micro:1})[currentSize]||2.75;
      const sourceSizePx=({titanic:92,macro:76,supreme:60,standard:44,medium:36,compact:28,mini:20,micro:12})[currentSize]||44;
      const minWidth=sourceSizePx*.272727;
      const width=Math.max(t.width-inset*2,minWidth);
      return {left:t.left-r.left-el.clientLeft+(t.width-width)/2,width};
    };
    const api=animateMeasured({rootEl:el,handle,overlay,from:value,measure,orientation:"horizontal",variant:skin,onChange:onValueChange});
    el.setValue=api.setValue;el.destroy=api.destroy;return el;
  }

  function vertical({words=["WRITE","CREATE"],value=false,variant="primary-secondary",size="standard",onValueChange}){
    const el=document.createElement("button");el.type="button";el.className="sc-vertical-word-toggle vt-studio-vertical-word-toggle is-"+variant+" is-"+size;
    el.dataset.primitive="StudioVerticalWordToggle";el.dataset.size=size;el.dataset.value=String(value);
    el.setAttribute("role","switch");el.setAttribute("aria-checked",String(value));el.setAttribute("aria-label",words.join(" / "));
    const handle=document.createElement("span");handle.className="sc-vertical-word-toggle__handle";handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span");overlay.className="sc-vertical-word-toggle__overlay";overlay.setAttribute("aria-hidden","true");
    el.append(handle,overlay);
    words.forEach((word,index)=>{const span=document.createElement("span");span.className="sc-vertical-word-toggle__word";span.dataset.wordIndex=String(index);span.textContent=word;el.append(span);});
    const measure=index=>{const target=el.querySelectorAll("[data-word-index]")[index],r=el.getBoundingClientRect(),t=target.getBoundingClientRect();return {top:t.top-r.top-el.clientTop,height:t.height};};
    const api=animateMeasured({rootEl:el,handle,overlay,from:value,measure,orientation:"vertical",variant,onChange:onValueChange});
    el.setValue=api.setValue;el.destroy=api.destroy;return el;
  }

  let horizontalNode,verticalNode;
  const host=document.querySelector("#direct-primitives");
  if(!host)return;
  function syncWordToggleTier(){
    const size=readSize();
    if(horizontalNode){horizontalNode.dataset.size=size;horizontalNode.className="sc-word-toggle vt-word-toggle is-solid is-"+size;}
    if(verticalNode){verticalNode.className="sc-vertical-word-toggle vt-studio-vertical-word-toggle is-primary-secondary is-"+size;verticalNode.dataset.size=size;}
    host.querySelectorAll(".sc-word-toggle-library").forEach(section=>section.dataset.size=size);
    requestAnimationFrame(()=>{horizontalNode?.setValue(horizontalNode.dataset.value==="true");verticalNode?.setValue(verticalNode.dataset.value==="true");});
  }
  const section=document.createElement("section");
  section.className="sc-section sc-word-toggle-library";section.dataset.size=readSize();section.dataset.primitiveFamily = "word-toggle-controls";
  section.innerHTML='<div class="sc-section-head"><h2>07 / Word toggles</h2><p>VIEWTUBE ORIGINAL GEOMETRY + GLOBAL STUDIO TOKENS</p></div><p class="sc-word-toggle-intro">One live horizontal and one live vertical primitive. Change GLOBAL SIZE above to update both specimens.</p><div class="sc-word-toggle-specimen"><h3>HORIZONTAL WORD TOGGLE</h3><div data-horizontal-word-toggle></div></div><div class="sc-vertical-word-toggle-specimen"><h3>VERTICAL WORD TOGGLE</h3><div data-vertical-word-toggle></div></div>';
  horizontalNode=horizontal({size:readSize()});verticalNode=vertical({size:readSize()});
  section.querySelector("[data-horizontal-word-toggle]").append(horizontalNode);
  section.querySelector("[data-vertical-word-toggle]").append(verticalNode);
  host.append(section);
  document.querySelector("#size-tier")?.addEventListener("change",syncWordToggleTier);
  syncWordToggleTier();
  window.StudioWordToggle=horizontal;window.StudioVerticalWordToggle=vertical;
})();