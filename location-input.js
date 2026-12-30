const LOCATIONS = [
  ["new-york","New York","New York","CITY"],["new-york-city","New York City","New York","CITY"],
  ["new-jersey","New Jersey","Northeastern US","STATE"],["new-hampshire","New Hampshire","Northeastern US","STATE"],
  ["new-mexico","New Mexico","Southwestern US","STATE"],["new-orleans","New Orleans","Louisiana, US","CITY"],
  ["new-haven","New Haven","Connecticut, US","CITY"],["newark","Newark","New Jersey, US","CITY"],
  ["newport-beach","Newport Beach","California, US","CITY"],["new-amsterdam-bar","New Amsterdam Bar","New York, US","VENUE"],
  ["new-delhi","New Delhi","India","CITY"],["new-zealand","New Zealand","Oceania","COUNTRY"],
  ["boston","Boston","Massachusetts, US","CITY"],["austin","Austin","Texas, US","CITY"],
  ["los-angeles","Los Angeles","California, US","CITY"],["london","London","United Kingdom","CITY"],
  ["paris","Paris","France","CITY"],["tokyo","Tokyo","Japan","CITY"]
].map(([id,name,secondary,type])=>({id,name,secondary,type}));

export function rankLocations(query, records=LOCATIONS, limit=8) {
  const q=String(query||"").trim().toLocaleLowerCase();
  if(!q) return [];
  const ranked=records.map((record,index)=>{
    const name=record.name.toLocaleLowerCase();
    const words=name.split(/[^\\p{L}\\p{N}]+/u);
    const rank=name.startsWith(q)?0:words.some(word=>word.startsWith(q))?1:name.includes(q)?2:3;
    return {record,index,rank};
  }).filter(item=>item.rank<3);
  ranked.sort((a,b)=>a.rank-b.rank||a.index-b.index);
  return ranked.slice(0,Math.max(0,limit)).map(item=>item.record);
}
export const locationDataset=LOCATIONS;
export const NO_MATCHING_LOCATIONS="NO MATCHING LOCATIONS";
export function moveLocationActiveIndex(key,active,count){if(count<=0)return -1;if(key==="Home")return 0;if(key==="End")return count-1;if(key==="ArrowDown")return (active+1)%count;if(key==="ArrowUp")return (active-1+count)%count;return active;}
export function locationChangeDetail(record){return record?{id:record.id,name:record.name,secondary:record.secondary,type:record.type}:null;}
export function replaceLocationProvider(target,provider){if(typeof provider!=="function")throw new TypeError("Location provider must be a function");if(!target||typeof target.setProvider!=="function")throw new TypeError("Expected a StudioLocationInput instance");target.setProvider(provider);return target;}

export class StudioLocationInput {
  constructor(root,{provider=async query=>rankLocations(query),debounce=150}={}) {
    this.root=root; root.__studioLocationInput=this; this.provider=provider; this.debounce=debounce; this.timer=null; this.records=[]; this.active=-1; this.selected=null;
    this.input=root.querySelector("input"); this.menu=root.querySelector("[role=listbox]");
    this.input.setAttribute("role","combobox"); this.input.setAttribute("aria-autocomplete","list"); this.input.setAttribute("aria-expanded","false");
    this.menu.id ||= "sc-location-options-"+Math.random().toString(36).slice(2);
    this.input.setAttribute("aria-controls",this.menu.id);
    this.input.addEventListener("input",()=>this.search());
    this.input.addEventListener("keydown",event=>this.keydown(event));
    this.input.addEventListener("focus",()=>{if(this.input.value.trim())this.search();});
    this.input.addEventListener("search",()=>{if(!this.input.value)this.clear();});
    root.querySelector("[data-location-clear]")?.addEventListener("click",()=>{this.input.value="";this.clear();this.input.focus();});
    this.menu.addEventListener("click",event=>{const option=event.target.closest("[role=option]");if(option&&!option.hasAttribute("aria-disabled"))this.choose(Number(option.dataset.index));});
    this.menu.addEventListener("studio-dropdown-dismiss",()=>this.close());
    globalThis.StudioDropdownLayer?.attach(this.input,this.menu);
  }
  emit(record){this.root.dispatchEvent(new CustomEvent("locationchange",{bubbles:true,detail:locationChangeDetail(record)}));}
  close(){this.menu.hidden=true;this.menu.dataset.scLayerOpen="false";globalThis.StudioDropdownLayer?.close(this.menu);this.input.setAttribute("aria-expanded","false");this.active=-1;this.input.removeAttribute("aria-activedescendant");}
  show(){this.menu.hidden=false;this.menu.dataset.scLayerOpen="true";globalThis.StudioDropdownLayer?.open(this.menu);this.input.setAttribute("aria-expanded","true");}
  clear(){this.selected=null;this.records=[];this.close();this.emit(null);}
  async search(){
    clearTimeout(this.timer);const query=this.input.value.trim();this.selected=null;
    if(!query){this.clear();return;}
    this.show();this.menu.innerHTML='<div class="sc-location-status" role="status">LOADING LOCATIONS</div>';
    this.timer=setTimeout(async()=>{try{this.records=await this.provider(query);this.active=-1;this.render(query);}catch{this.records=[];this.render(query);}},this.debounce);
  }
  render(query){
    this.menu.replaceChildren();
    if(!this.records.length){const empty=document.createElement("div");empty.className="sc-location-status";empty.textContent=NO_MATCHING_LOCATIONS;empty.setAttribute("aria-disabled","true");this.menu.append(empty);return;}
    this.records.forEach((record,index)=>{
      const option=document.createElement("div");option.className="sc-option sc-location-option";option.setAttribute("role","option");option.setAttribute("aria-selected","false");option.dataset.index=String(index);
      const name=document.createElement("span");name.className="sc-location-name";
      const lower=record.name.toLocaleLowerCase(),needle=query.toLocaleLowerCase(),at=lower.indexOf(needle);
      if(at>=0){name.append(record.name.slice(0,at));const mark=document.createElement("mark");mark.textContent=record.name.slice(at,at+query.length);name.append(mark,record.name.slice(at+query.length));}else name.textContent=record.name;
      const secondary=document.createElement("span");secondary.className="sc-location-secondary";secondary.textContent=record.secondary;
      const type=document.createElement("span");type.className="sc-location-type";type.textContent=record.type;
      option.append(name,secondary,type);this.menu.append(option);
    });
  }
  keydown(event){
    if(event.key==="Escape"){if(!this.menu.hidden){event.preventDefault();this.close();}return;}
    if(event.key==="Tab"){this.close();return;}
    if(this.menu.hidden)return;
    const options=[...this.menu.querySelectorAll('[role="option"]')];
    if(event.key==="ArrowDown"||event.key==="ArrowUp"){event.preventDefault();if(!options.length)return;this.active=moveLocationActiveIndex(event.key,this.active,options.length);this.activate(options); }
    else if(event.key==="Home"||event.key==="End"){event.preventDefault();if(!options.length)return;this.active=moveLocationActiveIndex(event.key,this.active,options.length);this.activate(options);}
    else if(event.key==="Enter"&&this.active>=0){event.preventDefault();this.choose(this.active);}
  }
  activate(options){options.forEach((option,index)=>{const active=index===this.active;option.setAttribute("aria-selected",String(active));option.classList.toggle("is-active",active);});const option=options[this.active];if(option){option.id=this.menu.id+"-"+this.active;this.input.setAttribute("aria-activedescendant",option.id);option.scrollIntoView({block:"nearest"});}}
  choose(index){const record=this.records[index];if(!record)return;this.selected=record;this.input.value=record.name;this.close();this.emit(record);}
  setProvider(provider){if(typeof provider!=="function")throw new TypeError("Location provider must be a function");this.provider=provider;}
}
export function setProvider(root,provider){const instance=root.__studioLocationInput;if(!instance)throw new Error("Location input is not initialized");instance.setProvider(provider);}
if(typeof document!=="undefined")document.addEventListener("DOMContentLoaded",()=>document.querySelectorAll("[data-studio-location-input]").forEach(root=>{if(!root.__studioLocationInput)root.__studioLocationInput=new StudioLocationInput(root);if(root.hasAttribute("data-open-on-load"))root.__studioLocationInput.search();}));
