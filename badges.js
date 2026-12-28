(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive-family="square-icon-badges"]')) return;
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const icon = name => window.StudioIcon?.markup(name) || "";
  const splitBadgeParts = ({label,split="none",leftIcon="info",rightIcon="check"}={}) => ({
    left: split === "left" || split === "double" ? window.StudioRailElements.iconRailMarkup({iconMarkup:icon(leftIcon),side:"start"}) : "",
    right: split === "right" || split === "double" ? window.StudioRailElements.iconRailMarkup({iconMarkup:icon(rightIcon),side:"end"}) : "",
    face: '<span class="sc-studio-badge-face">' + escapeHTML(label) + '</span>'
  });
  const splitBadgeMarkup = ({label,split="none",leftIcon="info",rightIcon="check"}={}) => {
    const parts = splitBadgeParts({label,split,leftIcon,rightIcon});
    return '<span class="sc-studio-split-badge sc-scope" data-primitive="StudioSplitBadge" data-split="' + split + '" data-vt-studio-control="true" data-size="standard" aria-label="' + escapeHTML(label) + '">' + parts.left + parts.face + parts.right + '</span>';
  };
  function makeSection(title,family,description,body) {
    const section=document.createElement("section"); section.className="sc-section sc-badge-family sc-scope"; section.dataset.size="standard"; section.dataset.primitiveFamily=family;
    section.innerHTML='<div class="sc-section-head"><h2>'+title+'</h2><p>'+description+'</p></div>'+body; host.append(section); return section;
  }
  makeSection("Square Icon Badges","square-icon-badges","INFORMATIONAL SQUARE ICON ELEMENTS",'<div class="sc-badge-specimen-grid">'+["bell","check","info","settings","refresh","download"].map(name=>'<div class="sc-badge-specimen"><span class="sc-square-icon-badge sc-scope" data-primitive="StudioSquareIconBadge" data-size="standard" aria-label="'+name+'">'+icon(name)+'</span><span class="sc-badge-caption">'+name.toUpperCase()+'</span></div>').join("")+'</div>');
  makeSection("Studio Split Badges","studio-split-badges","ONE INFORMATIONAL BADGE · NONE / LEFT / RIGHT / DOUBLE",'<div class="sc-badge-variant-list">'+["none","left","right","double"].map(split=>'<div class="sc-badge-variant"><span class="sc-badge-caption">'+split.toUpperCase()+'</span>'+splitBadgeMarkup({label:"PINNED",split,leftIcon:"layers",rightIcon:"check"})+'</div>').join("")+'</div>');
  const switchMarkup=({label,secondaryLabel="",variant="split-left",checked=false,switchLabel=label,id=""}={})=>{
    const split=variant==="single"||variant==="two-line"?"none":variant==="split-right"?"right":"left";
    const twoLine=variant==="split-left-two-line"||variant==="two-line";
    const badgeParts=splitBadgeParts({label,split,leftIcon:"check",rightIcon:"check"});
    return '<div class="sc-studio-badge-switch sc-scope" data-primitive="StudioBadgeSwitch" data-variant="'+variant+'" data-size="standard" role="group" aria-label="'+escapeHTML(label)+'">'+badgeParts.left+'<span class="sc-studio-badge-switch__copy"><span>'+escapeHTML(label)+'</span>'+(twoLine?'<span class="sc-studio-badge-switch__secondary">'+escapeHTML(secondaryLabel)+'</span>':"")+'</span>'+badgeParts.right+'<button class="sc-scope sc-binary-control sc-binary-switch is-round is-color-swap sc-studio-badge-switch__toggle '+(checked?"is-on":"")+'" type="button" data-size="compact" data-vt-studio-control="true" data-control-kind="switch" data-skin="color-swap" data-shape="round" role="switch" aria-label="'+escapeHTML(switchLabel)+'" aria-checked="'+String(checked)+'" aria-pressed="'+String(checked)+'" data-state="'+(checked?"on":"off")+'" data-badge-switch-id="'+escapeHTML(id)+'"><span class="sc-binary-switch-handle" aria-hidden="true"></span></button></div>';
  };
  const composition=makeSection("Badge Switch","badge-switch-composition","INFORMATIONAL BADGE + INDEPENDENT COLOR-SWAP SWITCH",'<p class="sc-badge-intro">The badge is informational. Only the compact round switch changes state.</p><div class="sc-badge-switch-list">'+switchMarkup({label:"NOTIFICATIONS",variant:"split-left",checked:true,id:"notifications"})+switchMarkup({label:"AUTO PUBLISH",secondaryLabel:"SHOWS AT THE TOP",variant:"split-left-two-line",checked:false,id:"auto-publish"})+switchMarkup({label:"SYNC STATUS",variant:"split-right",checked:true,id:"sync-status"})+switchMarkup({label:"SETTINGS + SOURCE",variant:"single",checked:false,id:"settings-source"})+switchMarkup({label:"PINNED",secondaryLabel:"SHOWS AT THE TOP",variant:"two-line",checked:true,id:"pinned"})+'</div>');
  composition.addEventListener("click",event=>{
    const toggle=event.target.closest(".sc-studio-badge-switch__toggle"); if(!toggle||toggle.disabled)return;
    const next=toggle.getAttribute("aria-checked")!=="true"; toggle.classList.toggle("is-on",next); toggle.setAttribute("aria-checked",String(next)); toggle.setAttribute("aria-pressed",String(next)); toggle.dataset.state=next?"on":"off";
    toggle.dispatchEvent(new CustomEvent("studio-badge-switch-change",{bubbles:true,detail:{checked:next,id:toggle.dataset.badgeSwitchId}}));
  });
  function create({label,secondaryLabel="",variant="split-left",checked,defaultChecked=false,onCheckedChange=()=>{},switchLabel=label,disabled=false}={}) {
    const controlled=checked!==undefined; let localChecked=Boolean(defaultChecked); const root=document.createElement("div");
    root.innerHTML=switchMarkup({label,secondaryLabel,variant,checked:controlled?Boolean(checked):localChecked,switchLabel,id:"api"});
    const element=root.firstElementChild,toggle=element.querySelector(".sc-studio-badge-switch__toggle"); toggle.disabled=Boolean(disabled);
    toggle.addEventListener("click",()=>{const next=toggle.getAttribute("aria-checked")!=="true";if(!controlled)localChecked=next;onCheckedChange(next);if(!controlled){toggle.classList.toggle("is-on",next);toggle.setAttribute("aria-checked",String(next));toggle.setAttribute("aria-pressed",String(next));toggle.dataset.state=next?"on":"off";}});
    return {element,setChecked(next){if(!controlled)localChecked=Boolean(next);toggle.classList.toggle("is-on",Boolean(next));toggle.setAttribute("aria-checked",String(Boolean(next)));toggle.setAttribute("aria-pressed",String(Boolean(next)));toggle.dataset.state=next?"on":"off";},get checked(){return toggle.getAttribute("aria-checked")==="true";}};
  }
  window.StudioBadges=Object.freeze({splitBadgeMarkup,createBadgeSwitch:create});
})();