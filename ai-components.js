
(function(){
"use strict";
var PAL=["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"];
var PN=["Rose","Coral","Orange","Yellow","Lime","Green","Teal","Cyan","Royal","Purple","Magenta","Pink"];
var CAT=[["Video","V",310],["Image & Audio","I",220],["Projects","P",180],["Metadata","M",90],["Chat","C",260],["Strategy","S",140],["Analytics","A",110],["Research","R",80],["Audience","U",60],["Planning","L",40],["Assistance","H",30],["Other","O",20]];
var STATES={ready:"Ready",low:"Low balance",loading:"Loading",empty:"Empty (real zero)",partial:"Partial",stale:"Stale",error:"Error",unauthorized:"Unauthorized"};
var TIERS=["supreme","standard","compact","mini","micro"];
var st={state:"ready"};
var fmt=function(n){return n.toLocaleString("en-US")};
function M(){var s=st.state,cap=2780,avail=1240,res=15;
 if(s==="low")avail=180;if(s==="empty")avail=0;
 var unk=["loading","error","unauthorized"].indexOf(s)>-1;if(unk){avail=null;res=null}if(s==="partial")res=null;
 var spent=avail==null?null:cap-avail;
 var cats=CAT.map(function(c){return{n:c[0],l:c[1],v:spent==null?null:Math.round(c[2]*spent/1540)}});
 var ok=avail!=null;
 var at=s==="loading"?"\u2026":s==="error"?"ERR":s==="unauthorized"?"SIGN IN":ok?fmt(avail):"\u2014";
 var rt=s==="loading"?"\u2026":res==null?"NO DATA":fmt(res);
 var msg={ready:"Ready \u00b7 server balance (demo)",low:"Low balance \u00b7 add credits",loading:"Loading balance",empty:"0 credits available \u00b7 add credits",partial:"Partial \u00b7 held amount unavailable",stale:"Stale \u00b7 last updated 4 min ago",error:"Error \u00b7 balance unavailable, retry",unauthorized:"Unauthorized \u00b7 sign in to view"}[s];
 return{s:s,cap:cap,avail:avail,res:res,spent:spent,cats:cats,ok:ok,at:at,rt:rt,msg:msg,pct:ok?Math.round(avail/cap*100):null}}
var vt=function(m,v){return m.s==="loading"?"\u2026":v==null?"NO DATA":fmt(v)};
function edges(m){var a=0,E=[];m.cats.forEach(function(c,i){if(c.v!=null){E.push([i,a,a+c.v]);a+=c.v}});E.push([-1,a,m.cap]);return E}
function slice(m,u0,u1){var lo=u0*m.cap,hi=u1*m.cap;return edges(m).map(function(e){return[e[0],Math.max(0,Math.min(e[2],hi)-Math.max(e[1],lo))]}).filter(function(x){return x[1]>0})}
function dom(m,u0,u1){if(!m.ok)return -2;return slice(m,u0,u1).sort(function(x,y){return y[1]-x[1]})[0][0]}
var cu=function(k){return k===-2?"repeating-linear-gradient(45deg,#fff 0 3px,var(--sc-field-rest) 3px 6px)":k===-1?"var(--sc-field-rest)":PAL[k]};
var coin='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M15 9.2a3.6 3.6 0 1 0 0 5.6"/></svg>';
function tank(m,o){o=o||{};var st2=o.h?' style="--th:'+o.h+'"':"";var fl=o.flat?" flat":"";
 if(!m.ok)return'<div class="ac-tank'+fl+'"'+st2+' role="img" aria-label="Unknown balance"><i class="unk" style="flex:1"></i></div>';
 var segs=m.cats.map(function(c,i){return'<i style="flex:'+Math.max(c.v,1)+' 1 0;background:'+PAL[i]+'" title="'+c.n+" "+fmt(c.v)+'">'+(o.lab?'<b class="lt">'+c.l+'</b>':"")+'</i>'}).join("");
 var hold=o.hold&&m.res?'<i class="hold" title="held"></i>':"";
 var rem='<i class="rem" style="flex:'+Math.max(m.avail,1)+' 1 0">'+(o.rt===false?"":m.at)+'</i>';
 return'<div class="ac-tank'+fl+'"'+st2+' role="img" aria-label="Credit tank: '+m.at+' available, spent by category">'+segs+hold+rem+'</div>'}
function legend(m){return'<div class="ac-lgd">'+m.cats.map(function(c,i){return'<span class="ac-tg" style="--c:'+PAL[i]+'"><s></s>'+c.n+" "+vt(m,c.v)+'</span>'}).join("")+'</div>'}
function pips(m,n){var h="";for(var i=0;i<n;i++)h+='<i style="background:'+cu(dom(m,i/n,(i+1)/n))+'"></i>';return'<span class="ac-pips" role="img" aria-label="'+n+' pips">'+h+'</span>'}
var X=function(x,h){return x?h:""};
var stat=function(m){return'<div class="ac-stat">'+m.msg+'</div>'};
var D=[
{id:"T02",n:"Hold Hatch Tank",p:"Stats bar from StudioDataVisualModule",d:"Hatch marks held credits before the available zone.",
 r:function(m,x){return tank(m,{hold:1,h:x?"calc(var(--sc-height)*1.8)":""})+X(x,'<div class="ac-cap">Hatch = held '+m.rt+'</div><div class="ac-stats"><div>SPENT '+vt(m,m.spent)+'</div><div>HELD '+m.rt+'</div><div>LEFT '+m.at+'</div></div>')}},
{id:"T04",n:"Percent Rail Stack",p:"StudioSplitShell rails",d:"Percent rail, stacked tank, coin rail.",
 r:function(m,x){return'<div class="ac-shell" style="--cols:auto minmax(0,1fr) var(--sc-split-rail-track)"><span class="ac-rail wide" data-rail="start">'+(m.pct==null?"?":m.pct+"%")+'</span><span class="ac-cell">'+tank(m,{flat:1,rt:false,lab:x})+'</span><span class="ac-rail" data-rail="end" aria-hidden="true">'+coin+'</span></div>'+X(x,legend(m))}},
{id:"T05",n:"Colored Rail Pips",p:"StudioSplitShell rails",d:"Pips colored by category with number rail.",
 r:function(m,x){return'<div class="ac-shell" style="--cols:var(--sc-split-rail-track) minmax(0,1fr) auto"><span class="ac-rail" data-rail="start" aria-hidden="true">'+coin+'</span><span class="ac-cell">'+pips(m,x?30:20)+'</span><span class="ac-rail wide" data-rail="end">'+m.at+'</span></div>'+X(x,legend(m))}},
{id:"T07",n:"Two-Row Tank",p:"Bar toggle track geometry",d:"Spent row by category above an available row.",
 r:function(m,x){var top=m.ok?'<div class="ac-tank">'+m.cats.map(function(c,i){return'<i style="flex:'+Math.max(c.v,1)+' 1 0;background:'+PAL[i]+'"></i>'}).join("")+'</div>':'<div class="ac-tank"><i class="unk" style="flex:1"></i></div>';
  var bot='<div class="ac-tank" style="--th:calc(var(--sc-height)*.6)"><i style="flex:'+(m.ok?m.avail+1:1)+' 1 0;background:'+(m.ok?"var(--sc-secondary)":"#fff")+'"></i></div>';
  return'<div class="ac-rows">'+top+bot+'</div><div class="ac-cap">Top row: spent by category \u00b7 bottom row: '+m.at+' available</div>'+X(x,legend(m))}},
{id:"T19",n:"Cartridge Tank",p:"StudioComponentGrid",d:"Twelve cartridges filled by category.",
 r:function(m,x){var n=12,cells="";for(var i=0;i<n;i++){cells+='<div>'+(m.ok?slice(m,i/n,(i+1)/n).map(function(s){return'<i style="flex:'+s[1]+' 1 0;background:'+cu(s[0])+'"></i>'}).join(""):"")+'</div>'}
  return'<div class="ac-cart" style="--ch:calc(var(--sc-height)*'+(x?2:1.2)+')">'+cells+'</div><div class="ac-cap">12 cartridges \u00b7 '+fmt(Math.round(m.cap/12))+' credits each</div>'+X(x,legend(m))}}
];

var ui={sw:{v1:1,r1:1,c1:0,t0:1,t1:0,t2:1,t3:0},radio:0,flags:[1,1,1,0,1,1,1,1],model:"Expert",modelOpen:false};
var MODELS=["Basic","Expert","Genius"];
var SEARCH='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>';
var CHEV='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m9 5 7 7-7 7"/></svg>';
var RADON='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>';
var RADOFF='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8"/></svg>';
function rsw(id,label,dot){var on=!!ui.sw[id];return'<button type="button" class="ac-shell ac-rs" role="switch" aria-checked="'+on+'" data-ac-sw="'+id+'" style="--cols:var(--rs-track) minmax(0,1fr)"><span class="ac-trk" aria-hidden="true"><i class="ac-knob"></i></span><span class="ac-lab">'+(dot?'<span class="ac-dot" style="--c:'+dot+'"></span>':"")+label+'</span></button>'}
var D2=[
{id:"32.1",c:"Dashboard Widget Visibility List",n:"Toolbar + Rows",r:function(){return'<div class="ac-rows"><div class="ac-shell" style="--cols:var(--sc-split-rail-track) minmax(0,1fr)"><span class="ac-rail" data-rail="start" aria-hidden="true">'+SEARCH+'</span><span class="ac-fieldcell">Search widgets</span></div>'+rsw("v1","Views",PAL[0])+rsw("r1","Revenue",PAL[3])+rsw("c1","Comments",PAL[8])+'</div>'}},
{id:"31.2",c:"Source + Ingest Mode Selector",n:"Radio Rows",r:function(){return'<div class="ac-rows" role="radiogroup" aria-label="Ingest source">'+["Connected channel \u00b7 full data","Public handle \u00b7 limited data","Upload CSV \u00b7 manual"].map(function(t,i){var on=ui.radio===i;return'<button type="button" class="ac-shell ac-rd" role="radio" aria-checked="'+on+'" data-ac-radio="'+i+'" style="--cols:var(--sc-split-rail-track) minmax(0,1fr)"><span class="ac-rail" data-rail="start" aria-hidden="true">'+(on?RADON:RADOFF)+'</span><span class="ac-lab">'+t+'</span></button>'}).join("")+'</div>'}},
{id:"27.3",c:"SettingsStatusStrip",n:"LED Row",r:function(){return'<div class="ac-chips">'+["Account","YouTube","AI key","Billing"].map(function(x,i){var w=i===3;return'<span class="ac-chip'+(w?" warn":"")+'"><span class="ac-dot"></span>'+x+" "+(w?"!":"OK")+'</span>'}).join("")+'</div><div class="ac-note">Billing needs attention. The other three are ready.</div>'}},
{id:"32.3",c:"Dashboard Widget Visibility List",n:"Two Column Rows",r:function(){return'<div class="ac-cols2">'+["Views","Watch time","RPM","Likes"].map(function(w,i){return rsw("t"+i,w)}).join("")+'</div>'}},
{id:"26.3",c:"SettingsControlRow",n:"Value Chevron",r:function(){var open=!!ui.modelOpen;return'<div class="ac-vc" data-ac-vc data-open="'+open+'"><div class="ac-shell" style="--cols:minmax(0,1fr) auto var(--sc-split-rail-track)"><span class="ac-lab">Default model</span><span class="ac-rail wide" data-rail="end" data-ac-vc-value>'+ui.model+'</span><button type="button" class="ac-rail chev" data-rail="end" data-ac-vc-toggle aria-haspopup="listbox" aria-expanded="'+open+'" aria-controls="ac-vc-menu" aria-label="Default model: '+ui.model+'">'+CHEV+'</button></div><div class="ac-vc-menu" id="ac-vc-menu" role="listbox" aria-label="Default model"'+(open?"":" hidden")+'>'+MODELS.map(function(m){return'<button type="button" class="ac-vc-opt" role="option" aria-selected="'+(m===ui.model)+'" data-ac-vc-opt="'+m+'">'+m+'</button>'}).join("")+'</div></div>'}},
{id:"65.2",c:"Style Profile Editor",n:"Dimension Sliders",r:function(){return'<div class="ac-rows" style="gap:8px">'+[["Pace",70,8],["Formality",35,9],["Density",55,6]].map(function(x){return'<div class="ac-dim"><div class="ac-t"><span>'+x[0]+'</span><span>'+x[1]+'</span></div><div class="ac-meter" role="img" aria-label="'+x[0]+' '+x[1]+' percent"><i style="width:'+x[1]+'%;background:'+PAL[x[2]]+'"></i></div></div>'}).join("")+'</div>'}},
{id:"71.1",c:"Schedule Builder",n:"Form Row",r:function(){return'<div class="ac-shell" style="--cols:minmax(0,1fr) auto auto auto"><span class="ac-lab">Ideas</span><span class="ac-rail wide" data-rail="end">Mon</span><span class="ac-rail wide" data-rail="end">9:00</span><span class="ac-rail wide" data-rail="end">\u00d75</span></div>'}},
{id:"73.2",c:"Quiet Hours + Frequency Caps",n:"24h Strip",r:function(){var h="";for(var i=0;i<24;i++)h+='<i style="background:'+(i>=22||i<7?PAL[9]:"#fff")+'"></i>';return'<div class="ac-strip" role="img" aria-label="24 hour strip, quiet hours 22:00 to 07:00">'+h+'</div><div class="ac-note">Purple = quiet hours (22:00 to 07:00)</div>'}}
];
var DIFFA=[["Write 5 hooks.",""],["Open with a question.","d"],["Match channel voice.",""]],DIFFB=[["Write 5 hooks.",""],["Open with a bold claim.","a"],["Match channel voice.",""]];
var FLAGN=["Hosted AI","Image","Video","Voice","Transcription","Embeddings","Top-ups","Live billing"];
var D3=[
{id:"83.1",c:"Prompt Version Diff + Rollback",n:"Side By Side Diff",r:function(){var col=function(t,L){return'<div class="ac-mod"><div class="ac-mh">'+t+'</div>'+L.map(function(l){return'<div class="ac-dl '+l[1]+'">'+l[0]+'</div>'}).join("")+'</div>'};return'<div class="ac-cols2" style="align-items:start">'+col("v3 \u00b7 active",DIFFA)+col("v4 \u00b7 draft",DIFFB)+'</div><div style="margin-top:var(--sc-space)"><button type="button" class="ac-btn">Roll back to v3</button></div><div class="ac-note">Red = removed in v4 \u00b7 green = added in v4. Published versions are immutable; rollback re-activates.</div>'}},
{id:"85c.1",c:"Spend Alerts + Kill-Switch Console",n:"Switch Panel",r:function(){return'<div class="ac-cols3">'+FLAGN.map(function(x,i){var on=!!ui.flags[i];return'<button type="button" class="ac-shell ac-rs" role="switch" aria-checked="'+on+'" aria-label="'+x+' '+(on?"running":"killed")+'" data-ac-flag="'+i+'" style="--cols:var(--rs-track) minmax(0,1fr) auto"><span class="ac-trk" aria-hidden="true"><i class="ac-knob"></i></span><span class="ac-lab">'+x+'</span><span class="ac-rail sm wide" data-rail="end" style="'+(on?"":"background:var(--sc-body)")+'">'+(on?"Running":"Killed")+'</span></button>'}).join("")+'</div><div class="ac-note">'+ui.flags.filter(function(f){return!f}).length+' of 8 services killed. Each switch is a kill-switch for that service.</div>'}}
];
function paint3(){q("admin").innerHTML=D3.map(function(d){return'<section class="ac-card"><h3>'+d.id+" "+d.n+'<small>'+d.c.toUpperCase()+'</small></h3><div class="ac-stage">'+d.r()+'</div></section>'}).join("")}
function paint2(){q("settings").innerHTML=D2.map(function(d){return'<section class="ac-card"><h3>'+d.id+" "+d.n+'<small>'+d.c.toUpperCase()+'</small></h3><div class="ac-stage">'+d.r()+'</div></section>'}).join("");var w=vcRoot();if(w&&ui.modelOpen)placeVc(w)}

/* 26.3 Value Chevron: the chevron rail is a disclosure button. Its menu opens only under the value rail and the chevron rail. */
function vcRoot(){return document.querySelector("[data-ac-vc]")}
function placeVc(w){var m=w.querySelector(".ac-vc-menu"),v=w.querySelector("[data-ac-vc-value]"),s=w.querySelector(".ac-shell");if(!m||!v||!s)return;var wr=w.getBoundingClientRect(),vr=v.getBoundingClientRect(),sr=s.getBoundingClientRect();m.style.left=(vr.left-wr.left)+"px";m.style.width=(sr.right-vr.left)+"px";m.style.right="auto"}
function setVc(open,focus){var w=vcRoot();ui.modelOpen=!!open;if(!w)return;var t=w.querySelector("[data-ac-vc-toggle]"),m=w.querySelector(".ac-vc-menu");w.dataset.open=String(!!open);t.setAttribute("aria-expanded",String(!!open));m.hidden=!open;if(open)placeVc(w);if(focus==="toggle")t.focus();else if(focus==="option"){var o=m.querySelector('[aria-selected="true"]')||m.querySelector("[data-ac-vc-opt]");if(o)o.focus()}}
function pickVc(v){ui.model=v;var w=vcRoot();if(w){w.querySelector("[data-ac-vc-value]").textContent=v;[].forEach.call(w.querySelectorAll("[data-ac-vc-opt]"),function(o){o.setAttribute("aria-selected",String(o.dataset.acVcOpt===v))});w.querySelector("[data-ac-vc-toggle]").setAttribute("aria-label","Default model: "+v)}setVc(false,"toggle")}

var STATE_KEYS=Object.keys(STATES);
function q(k){return document.querySelector('[data-ac="'+k+'"]')}
function paintTanks(){
 var m=M();
 q("tanks").innerHTML=D.map(function(d){
  var ver=function(x){return'<div class="ac-ver"><div class="ac-vl">'+(x?"Expanded \u00b7 detailed":"Compact \u00b7 condensed")+'</div><div class="ac-stage">'+d.r(m,x)+stat(m)+'</div></div>'};
  return'<article class="ac-card"><h3>'+d.id+" "+d.n+'<small>'+d.p.toUpperCase()+' \u00b7 '+d.d.toUpperCase()+'</small></h3>'+ver(0)+ver(1)+'</article>'}).join("");
 [].forEach.call(document.querySelectorAll("[data-ac-state]"),function(b){b.setAttribute("aria-checked",b.dataset.acState===st.state)});
}
function section(key,title,sub,pre){return'<section class="sc-section ac-family" data-primitive-family="ai-'+key+'"><div class="sc-section-head"><h2>'+title+'</h2><p>'+sub+'</p></div>'+(pre||"")+'<div class="ac-cards" data-ac="'+key+'"></div></section>'}
function mount(){
 var host=document.querySelector("#direct-primitives");
 if(!host||host.querySelector("[data-primitive-family^='ai-']"))return;
 var states='<div class="ac-states" role="radiogroup" aria-label="Credit tank data state">'+STATE_KEYS.map(function(k){return'<button type="button" class="ac-state" role="radio" aria-checked="'+(k===st.state)+'" data-size="compact" data-fixed-size="compact" data-ac-state="'+k+'">'+STATES[k]+'</button>'}).join("")+'</div>';
 host.insertAdjacentHTML("beforeend",
  section("tanks","AI credit tanks","T02 \u00b7 T04 \u00b7 T05 \u00b7 T07 \u00b7 T19",states)+
  section("settings","AI settings and scheduling","32.1 \u00b7 31.2 \u00b7 27.3 \u00b7 32.3 \u00b7 26.3 \u00b7 65.2 \u00b7 71.1 \u00b7 73.2")+
  section("admin","AI internal admin","83.1 \u00b7 85C.1 \u00b7 ADMIN ROUTE ONLY"));
 host.addEventListener("click",function(e){
  var vt2=e.target.closest("[data-ac-vc-toggle]"),vo=e.target.closest("[data-ac-vc-opt]");
  if(vt2&&host.contains(vt2)){setVc(!ui.modelOpen,ui.modelOpen?"toggle":null);return}
  if(vo&&host.contains(vo)){pickVc(vo.dataset.acVcOpt);return}
  var b=e.target.closest("[data-ac-state],[data-ac-sw],[data-ac-radio],[data-ac-flag]");if(!b||!host.contains(b))return;
  var d=b.dataset;
  if(d.acState){st.state=d.acState;paintTanks();return}
  if(d.acSw)ui.sw[d.acSw]=ui.sw[d.acSw]?0:1;
  else if(d.acFlag!=null){var i=+d.acFlag;ui.flags[i]=ui.flags[i]?0:1}
  else ui.radio=+d.acRadio;
  paint2();paint3();
 });
 host.addEventListener("keydown",function(e){
  var tog=e.target.closest("[data-ac-vc-toggle]"),menu=e.target.closest(".ac-vc-menu");
  if(tog&&(e.key==="ArrowDown"||e.key==="ArrowUp")){e.preventDefault();setVc(true,"option");return}
  if(menu){var opts=[].slice.call(menu.querySelectorAll("[data-ac-vc-opt]")),i=opts.indexOf(document.activeElement);
   if(e.key==="ArrowDown"){e.preventDefault();opts[(i+1)%opts.length].focus()}
   else if(e.key==="ArrowUp"){e.preventDefault();opts[(i-1+opts.length)%opts.length].focus()}
   else if(e.key==="Escape"){e.preventDefault();setVc(false,"toggle")}
   else if(e.key==="Tab")setVc(false,null)}
  else if(tog&&e.key==="Escape"&&ui.modelOpen){e.preventDefault();setVc(false,"toggle")}
 });
 document.addEventListener("pointerdown",function(e){if(ui.modelOpen&&!e.target.closest("[data-ac-vc]"))setVc(false,null)});
 window.addEventListener("resize",function(){var w=vcRoot();if(ui.modelOpen&&w)placeVc(w)});
 paintTanks();paint2();paint3();
}
window.StudioAiComponents=Object.freeze({mount:mount,designs:["T02","T04","T05","T07","T19"].concat(D2.map(function(d){return d.id}),D3.map(function(d){return d.id}))});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();
