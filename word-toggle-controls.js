(() => {
  "use strict";

  const TIER = {
    titanic: { height:92, font:80, stroke:6, radius:12, textStroke:1.4 },
    macro: { height:76, font:66, stroke:5, radius:8, textStroke:1.2 },
    supreme: { height:60, font:52, stroke:3, radius:6, textStroke:1 },
    standard: { height:44, font:38, stroke:3, radius:6, textStroke:1 },
    medium: { height:36, font:30, stroke:3, radius:6, textStroke:.8 },
    compact: { height:28, font:24, stroke:2, radius:4, textStroke:.5 },
    mini: { height:20, font:17.5, stroke:1.5, radius:3, textStroke:.4 },
    micro: { height:12, font:10, stroke:1, radius:2, textStroke:.4 }
  };
  const clamp = n => Math.max(0, Math.min(1, n));
  const mix = (a,b,t) => a + (b-a)*t;
  const smooth = n => { const t=clamp(n); return t*t*(3-2*t); };
  const easeOut = n => 1-Math.pow(1-clamp(n),3);
  const easeInOut = n => { const t=clamp(n); return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2; };
  const reducedMotion = () => typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tierName = () => TIER[document.querySelector("#size-tier")?.value] ? document.querySelector("#size-tier").value : "standard";
  const setTier = (root, tier) => {
    root.dataset.size = tier;
    root.dataset.vtWordToggleSize = String(TIER[tier].height);
    root.dataset.vtStudioControl = "true";
    root.style.setProperty("--sc-height", TIER[tier].height + "px");
    root.style.setProperty("--sc-font-size", TIER[tier].font + "px");
    root.style.setProperty("--sc-stroke", TIER[tier].stroke + "px");
    root.style.setProperty("--sc-radius", TIER[tier].radius + "px");
    root.style.setProperty("--sc-text-stroke", TIER[tier].textStroke + "px");
    root.classList.remove(...Object.keys(TIER).map(name => "is-" + name));
    root.classList.add("is-" + tier);
    root.measure?.();
  };
  const fireChange = (root, value) => {
    root.dataset.value = String(value);
    root.dispatchEvent(new CustomEvent("change", { bubbles:true, detail:{ value } }));
    root.onValueChange?.(value);
  };
  const resolveColor = (root, color) => {
    const probe=document.createElement("span");
    probe.style.color=color;
    root.append(probe);
    const result=getComputedStyle(probe).color;
    probe.remove();
    const values=result.match(/[\\d.]+/g);
    return values ? values.slice(0,3).map(Number) : null;
  };
  const blendColors = (root, first, second, progress) => {
    if(first===second) return first;
    const a=resolveColor(root,first), b=resolveColor(root,second);
    if(!a||!b) return progress<1?first:second;
    return "rgb("+a.map((channel,index)=>Math.round(mix(channel,b[index],progress))).join(" ")+")";
  };

  function createHorizontalWordToggle({ words=["OFF","ON"], value=false, skin="solid", size=tierName(), label="Word toggle" }={}) {
    const root=document.createElement("div");
    root.className="sc-source-word-toggle vt-studio-44-word-toggle is-"+skin;
    root.dataset.horizontalWordToggle="true";
    root.dataset.primitive="StudioWordToggle";
    root.dataset.value=String(Boolean(value));
    root.setAttribute("role","group");
    root.setAttribute("aria-label",label);
    root.setAttribute("data-vt-studio-width","content");
    const handle=document.createElement("span");
    handle.className="vt-studio-44-word-handle";
    handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span");
    overlay.className="vt-studio-44-word-handle-color";
    overlay.setAttribute("aria-hidden","true");
    handle.append(overlay);
    const buttons=words.map((word,index)=>{
      const button=document.createElement("button");
      button.type="button";
      button.className="sc-source-word-toggle__word";
      button.textContent=word;
      button.setAttribute("aria-pressed",String(Boolean(value)===(index===1)));
      button.addEventListener("click",()=>animate(index===1));
      return button;
    });
    root.append(handle,...buttons);
    let current=Boolean(value), frame=0, busy=false, step=0, observer=null;
    const insetFor=tier=>tier==="supreme"?5.5:tier==="compact"?2:tier==="mini"?1.5:tier==="micro"?1:2.75;
    const getBounds=index=>{
      const target=buttons[index], rootRect=root.getBoundingClientRect(), targetRect=target.getBoundingClientRect();
      const tier=root.dataset.size, size=TIER[tier].height, inset=insetFor(tier);
      const measured=Math.max(targetRect.width-inset*2,size*.272727);
      return {left:targetRect.left-rootRect.left-root.clientLeft+(targetRect.width-measured)/2,width:measured};
    };
    const setBounds=bounds=>{
      handle.style.setProperty("--vt-word-toggle-handle-left",bounds.left+"px");
      handle.style.setProperty("--vt-word-toggle-handle-width",bounds.width+"px");
    };
    const settle=next=>{
      const bounds=getBounds(next?1:0);
      if(bounds)setBounds(bounds);
      handle.style.background="";
      overlay.style.display="none";
      overlay.style.clipPath="";
      overlay.style.opacity="";
      overlay.style.background="";
      root.dataset.value=String(next);
      handle.dataset.active=String(next);
      buttons.forEach((button,index)=>{button.setAttribute("aria-pressed",String(next===(index===1)));button.classList.toggle("is-active",next===(index===1));});
    };
    const cancel=()=>{
      cancelAnimationFrame(frame);
      busy=false;
      settle(current);
    };
    const animate=to=>{
      if(busy||to===current)return;
      const from=current, source=getBounds(from?1:0), destination=getBounds(to?1:0);
      if(!source||!destination){current=to;settle(to);fireChange(root,to);return;}
      const velvet=Math.floor(step/2)%2===1;
      const duration = velvet ? 1500 : 1350;
      const reachEnd = velvet ? 0.58 : 0.70;
      const releaseStart = velvet ? 0.72 : 0.84;
      const colorFor=active=>{
        if(root.classList.contains("is-black-indicator"))return "#000";
        if(root.classList.contains("is-white-indicator"))return "#fff";
        if(root.classList.contains("is-color-swap")&&active)return "var(--sc-primary)";
        return "var(--sc-secondary)";
      };
      const fromColor=colorFor(from),toColor=colorFor(to);
      const expandedLeft=Math.min(source.left,destination.left);
      const expandedRight=Math.max(source.left+source.width,destination.left+destination.width);
      const expandedWidth=expandedRight-expandedLeft;
      step++;busy=true;current=to;
      root.dataset.motion=velvet?"Velvet Release":"Late Silk";
      handle.dataset.active=String(to);
      buttons.forEach((button,index)=>{button.setAttribute("aria-pressed",String(to===(index===1)));button.classList.toggle("is-active",to===(index===1));});
      handle.style.background=fromColor;
      overlay.style.background=toColor;
      overlay.style.display=velvet?"block":"none";
      overlay.style.opacity=velvet?"1":"0";
      overlay.style.clipPath="";
      fireChange(root,to);
      if(reducedMotion()){busy=false;settle(to);return;}
      const started=performance.now();
      const tick=now=>{
        const t=clamp((now-started)/duration);
        const reach=(velvet?easeOut:smooth)(t/reachEnd);
        const release=(velvet?smooth:easeInOut)((t-releaseStart)/(1-releaseStart));
        const left=t<releaseStart?mix(source.left,expandedLeft,reach):mix(expandedLeft,destination.left,release);
        const width=t<releaseStart?mix(source.width,expandedWidth,reach):mix(expandedWidth,destination.width,release);
        setBounds({left,width});
        if(velvet){
          handle.style.background=fromColor;
          const wipe=smooth((t-.45)/.55);
          overlay.style.clipPath=to&&!from?("inset(0 0 0 "+((1-wipe)*100)+"%)"):("inset(0 "+((1-wipe)*100)+"% 0 0)");
        }else if(root.classList.contains("is-color-swap")){
          handle.style.background=blendColors(root,fromColor,toColor,smooth((t-.35)/.65));
        }else handle.style.background=fromColor;
        if(t<1)frame=requestAnimationFrame(tick);
        else{busy=false;settle(to);}
      };
      frame=requestAnimationFrame(tick);
    };
    root.setValue=next=>{if(typeof next!=="boolean")return;current=next;cancel();};
    root.destroy=()=>{cancelAnimationFrame(frame);observer?.disconnect();};
    root.measure=()=>{if(!busy)settle(current);};
    setTier(root,size);
    observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(()=>root.measure()):null;
    observer?.observe(root);
    buttons.forEach(button=>observer?.observe(button));
    window.addEventListener("resize",root.measure);
    document.fonts?.ready?.then(root.measure);
    const motion=window.matchMedia?.("(prefers-reduced-motion: reduce)");
    motion?.addEventListener?.("change",()=>{if(busy)cancel();});
    root.addEventListener("keydown",event=>{
      if(event.key==="ArrowLeft"){event.preventDefault();animate(false);}
      else if(event.key==="ArrowRight"){event.preventDefault();animate(true);}
    });
    return root;
  }

  function createVerticalWordToggle({ words=["WRITE","CREATE"], value=false, variant="primary-secondary", size=tierName(), label="Vertical word toggle" }={}) {
    const root=document.createElement("button");
    root.type="button";
    root.className="sc-source-vertical-word-toggle vt-studio-vertical-word-toggle is-"+variant;
    root.dataset.verticalWordToggle="true";
    root.dataset.primitive="StudioVerticalWordToggle";
    root.dataset.value=String(Boolean(value));
    root.dataset.verticalWordToggleVariant=variant;
    root.setAttribute("role","switch");
    root.setAttribute("aria-checked",String(Boolean(value)));
    root.setAttribute("aria-label",label);
    root.setAttribute("data-vt-studio-width","content");
    const handle=document.createElement("span");
    handle.className="vt-studio-vertical-word-toggle__handle";
    handle.setAttribute("aria-hidden","true");
    const overlay=document.createElement("span");
    overlay.className="vt-studio-vertical-word-toggle__handle-color";
    overlay.setAttribute("aria-hidden","true");
    handle.append(overlay);
    const labels=words.map((word,index)=>{
      const span=document.createElement("span");
      span.className="vt-studio-vertical-word-toggle__word";
      span.dataset.wordIndex=String(index);
      span.textContent=word;
      return span;
    });
    root.append(handle,...labels);
    let current=Boolean(value),frame=0,busy=false,step=0,observer=null;
    const getBounds=index=>{
      const rootRect=root.getBoundingClientRect(),wordRect=labels[index].getBoundingClientRect();
      return {top:wordRect.top-rootRect.top-root.clientTop,height:wordRect.height};
    };
    const settle=next=>{
      const bounds=getBounds(next?1:0);
      handle.style.bottom="auto";
      handle.style.insetBlockEnd="auto";
      handle.style.top=bounds.top+"px";
      handle.style.height=bounds.height+"px";
      handle.style.background="";
      overlay.style.display="none";
      overlay.style.opacity="";
      overlay.style.clipPath="";
      overlay.style.background="";
      root.dataset.value=String(next);
      root.setAttribute("aria-checked",String(next));
    };
    const cancel=()=>{
      cancelAnimationFrame(frame);
      busy=false;
      settle(current);
    };
    const animate=to=>{
      const from=current;
      if(busy||to===from||root.disabled)return;
      const source=getBounds(from?1:0),destination=getBounds(to?1:0);
      const colorFor=state=>{
        if(variant==="primary-white-handle")return state?"#fff":"#000";
        if(variant==="white-fill"||variant==="black-fill")return "#000";
        return state?"var(--sc-secondary)":"var(--sc-primary)";
      };
      const fromColor=colorFor(from),toColor=colorFor(to);
      const expandedTop=Math.min(source.top,destination.top);
      const expandedBottom=Math.max(source.top+source.height,destination.top+destination.height);
      const expandedHeight=expandedBottom-expandedTop;
      const velvet=Math.floor(step/2)%2===1;
      const duration = velvet ? 1500 : 1350;
      const reachEnd = velvet ? 0.58 : 0.70;
      const releaseStart = velvet ? 0.72 : 0.84;
      current=to;step++;busy=true;
      root.dataset.motion=velvet?"Velvet Release":"Late Silk";
      root.dataset.value=String(to);
      root.setAttribute("aria-checked",String(to));
      handle.style.background=fromColor;
      overlay.style.background=toColor;
      overlay.style.display="block";
      overlay.style.opacity=velvet?"1":"0";
      overlay.style.clipPath=velvet?"inset(100% 0 0 0)":"none";
      fireChange(root,to);
      if(reducedMotion()){busy=false;settle(to);return;}
      const started=performance.now();
      const tick=now=>{
        const t=clamp((now-started)/duration);
        const reach=(velvet?easeOut:smooth)(t/reachEnd);
        const release=(velvet?smooth:easeInOut)((t-releaseStart)/(1-releaseStart));
        const top=t<releaseStart?mix(source.top,expandedTop,reach):mix(expandedTop,destination.top,release);
        const height=t<releaseStart?mix(source.height,expandedHeight,reach):mix(expandedHeight,destination.height,release);
        handle.style.bottom="auto";
        handle.style.insetBlockEnd="auto";
        handle.style.top=top+"px";
        handle.style.height=height+"px";
        if(velvet){
          handle.style.background=fromColor;
          const wipe=smooth((t-.45)/.55);
          overlay.style.clipPath=to?"inset("+((1-wipe)*100)+"% 0 0 0)":"inset(0 0 "+((1-wipe)*100)+"% 0)";
        }else overlay.style.opacity=String(smooth((t-.35)/.65));
        if(t<1)frame=requestAnimationFrame(tick);
        else{busy=false;settle(to);}
      };
      frame=requestAnimationFrame(tick);
    };
    root.setValue=next=>{if(typeof next!=="boolean")return;current=next;cancel();};
    root.destroy=()=>{cancelAnimationFrame(frame);observer?.disconnect();};
    root.measure=()=>{if(!busy)settle(current);};
    root.addEventListener("click",()=>animate(!current));
    root.addEventListener("keydown",event=>{
      if(event.key==="ArrowDown"){event.preventDefault();animate(true);}
      else if(event.key==="ArrowUp"){event.preventDefault();animate(false);}
      else if(event.key===" "||event.key==="Enter"){event.preventDefault();animate(!current);}
    });
    setTier(root,size);
    observer=typeof ResizeObserver!=="undefined"?new ResizeObserver(()=>root.measure()):null;
    observer?.observe(root);
    labels.forEach(labelNode=>observer?.observe(labelNode));
    window.addEventListener("resize",root.measure);
    document.fonts?.ready?.then(root.measure);
    const motion=window.matchMedia?.("(prefers-reduced-motion: reduce)");
    motion?.addEventListener?.("change",()=>{if(busy)cancel();});
    return root;
  }

  window.StudioWordToggle=createHorizontalWordToggle;
  window.StudioVerticalWordToggle=createVerticalWordToggle;

  const host=document.querySelector("#direct-primitives");
  if(!host)return;
  const old=host.querySelector("[data-primitive-family='canonical-word-toggles']");
  old?.remove();
  const section=document.createElement("section");
  section.className="sc-section sc-word-toggle-library";
  section.dataset.primitiveFamily="canonical-word-toggles";
  section.innerHTML='<div class="sc-section-head"><h2>07 / WORD TOGGLES</h2><p>CANONICAL · ONE SPECIMEN PER PRIMITIVE</p></div><div class="sc-word-toggle-layout"><div class="sc-word-toggle-specimen"><div class="sc-word-toggle-specimen-head"><strong>HORIZONTAL WORD TOGGLE</strong><span data-word-toggle-size-label></span></div><div data-horizontal-word-toggle></div></div><div class="sc-word-toggle-specimen"><div class="sc-word-toggle-specimen-head"><strong>VERTICAL WORD TOGGLE</strong><span data-word-toggle-size-label></span></div><div data-vertical-word-toggle></div></div></div>';
  const horizontalHost=section.querySelector("[data-horizontal-word-toggle]");
  const verticalHost=section.querySelector("[data-vertical-word-toggle]");
  const horizontal=createHorizontalWordToggle({words:["OFF","ON"],value:false,size:tierName(),label:"Word toggle"});
  const vertical=createVerticalWordToggle({words:["WRITE","CREATE"],value:false,variant:"primary-secondary",size:tierName(),label:"Vertical word toggle"});
  horizontalHost.append(horizontal);
  verticalHost.append(vertical);
  host.append(section);
  const updateTier=()=>{
    const tier=tierName();
    setTier(horizontal,tier);
    setTier(vertical,tier);
    section.querySelectorAll("[data-word-toggle-size-label]").forEach(node=>node.textContent=tier.toUpperCase()+" · "+TIER[tier].height+"PX");
  };
  updateTier();
  document.querySelector("#size-tier")?.addEventListener("change",updateTier);
})();