(() => {
  "use strict";
  if (window.StudioVaultComponents) return;

  const COLORS = window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06 || ["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"];
  const ICONS = {
    upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    layers:'<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/>',
    check:'<path d="m20 6-11 11-5-5"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    retry:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',
    eyedropper:'<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m14 6 4 4"/><path d="m16 4 4 4"/><path d="M18 2l4 4-8 8-4-4z"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+ICONS[name]+'</svg>';
  const section = (primitive,title,description) => {
    const node=document.createElement("section");
    node.className="sc-section sc-vault-components";
    node.dataset.primitive=primitive;
    node.innerHTML='<div class="sc-section-head"><h2>'+title+'</h2><p>'+description+'</p></div><div class="sc-vault-components__list"></div>';
    document.querySelector("#direct-primitives")?.append(node);
    return node.querySelector(".sc-vault-components__list");
  };
  const row=(host,id,title,description,content,extra={})=>{
    const article=document.createElement("article");
    article.className="sc-vault-design";
    article.dataset.elementId=id;
    Object.entries(extra).forEach(([k,v])=>article.dataset[k]=v);
    const copy=document.createElement("div");
    copy.className="sc-vault-design__copy";
    copy.innerHTML='<h3>'+title+'</h3><p>'+description+'</p>';
    const stage=document.createElement("div");
    stage.className="sc-vault-design__stage";
    stage.dataset.sizeTierScope="composition";
    stage.dataset.size="standard";
    stage.dataset.sizeTierBase="standard";
    stage.dataset.sizeTierPolicy="dominant";
    content.dataset.size="standard";
    content.dataset.sizeTierOrigin="standard";
    content.dataset.sizeTierScaling="follow-base";
    stage.append(content);
    article.append(copy,stage);
    host.append(article);
    return article;
  };
  const progress=(kind,value,label)=>{
    value=Math.max(0,Math.min(100,Number(value)||0));
    const names={upload:"Upload",segmented:"Segmented",done:"Done",queued:"Queued"};
    const el=document.createElement("div");
    el.className="sc-vault-progress";
    el.dataset.variant=kind;
    el.setAttribute("role","progressbar");
    el.setAttribute("aria-label",label||names[kind]);
    el.setAttribute("aria-valuemin","0");
    el.setAttribute("aria-valuemax","100");
    el.setAttribute("aria-valuenow",String(value));
    const rail=document.createElement("span");
    rail.className="sc-vault-progress__rail";
    rail.innerHTML=icon(kind==="upload"?"upload":kind==="segmented"?"layers":kind==="done"?"check":"clock");
    const track=document.createElement("span");
    track.className=kind==="segmented"?"sc-vault-progress__segments":"sc-vault-progress__track";
    if(kind==="segmented"){
      for(let i=0;i<12;i++){const cell=document.createElement("i");if(i<Math.round(value/100*12))cell.classList.add("is-on");track.append(cell);}
    }else{
      const fill=document.createElement("i");fill.style.width=value+"%";track.append(fill);
    }
    const output=document.createElement("span");
    output.className="sc-vault-progress__value";
    output.textContent=kind==="done"?"DONE":value+"%";
    el.append(rail,track,output);
    return el;
  };

  const elements=section("StudioVaultElements","Vault Studio Designs","SPECIALIZED SOURCE-LED DESIGNS · REUSED BY THEIR COMPOSITIONS");
  const colorComponents=section("StudioVaultColorComponents","Color Components","COLOR-SPECIFIC SINGLE-ROW COMPONENTS");
  ["upload","segmented","done","queued"].forEach((kind,i)=>{
    const values=[62,30,100,0];
    const names=["Upload Progress","Segmented Progress","Completed Progress","Queued Progress"];
    row(elements,"progress-"+kind,names[i],"Canonical Progress Bar family · "+kind+" variant.",progress(kind,values[i]),{category:"progress"});
  });

  const createWorkbenchSlider=(label,value,variant="standard")=>{
    const line=document.createElement("label");
    line.className="sc-vault-slider";
    line.dataset.workbenchVariant=variant;
    const name=document.createElement("span");name.className="sc-vault-slider__label";name.textContent=label;
    const input=document.createElement("input");input.type="range";input.min="-100";input.max="100";input.step="1";input.value=String(value);input.setAttribute("aria-label",label);
    const output=document.createElement("output");output.className="sc-number-face sc-vault-slider__value"+(variant==="split-rail"?" sc-vault-slider__value--rail":"");output.value=String(value);output.textContent=String(value);output.setAttribute("aria-label",label+" value");
    input.style.setProperty("--fill",((value+100)/200*100)+"%");
    input.addEventListener("input",()=>{output.value=input.value;output.textContent=input.value;input.style.setProperty("--fill",((Number(input.value)+100)/200*100)+"%");});
    line.append(name,input,output);
    return line;
  };
  const workbench=document.createElement("div");workbench.className="sc-vault-slider-list";
  [["Brightness",0],["Contrast",20],["Saturate",-10],["Warmth",0],["Sharpen",30]].forEach(([label,value])=>workbench.append(createWorkbenchSlider(label,value)));
  const splitWorkbench=document.createElement("div");splitWorkbench.className="sc-vault-slider-list sc-vault-slider-list--split";
  splitWorkbench.append(createWorkbenchSlider("Brightness",0,"split-rail"));
  const workbenchVariants=document.createElement("div");workbenchVariants.className="sc-vault-workbench-variants";
  const standardVariant=document.createElement("div");standardVariant.className="sc-vault-workbench-variant";standardVariant.dataset.workbenchVariant="standard";standardVariant.append(workbench);
  const splitVariant=document.createElement("div");splitVariant.className="sc-vault-workbench-variant";splitVariant.dataset.workbenchVariant="split-rail";splitVariant.append(splitWorkbench);
  workbenchVariants.append(standardVariant,splitVariant);
  row(elements,"workbench-slider","Workbench Slider Bar","One canonical tier-height adjustment bar, with a split-rail value variant using the shared Number Control value face.",workbenchVariants,{category:"number-controls"});

  const createColorSwatches=({label="Color picker",medium=false}={})=>{
    const picker=document.createElement("div");picker.className="sc-vault-color-row";picker.setAttribute("role","group");picker.setAttribute("aria-label",label);
    COLORS.forEach((color,i)=>{
      const b=document.createElement("button");b.type="button";b.className="sc-control sc-button sc-square-icon-button sc-vault-swatch";b.style.setProperty("--swatch",color);b.setAttribute("aria-label","Color "+(i+1));b.setAttribute("aria-pressed",i===7?"true":"false");
      if(medium){b.dataset.size="medium";b.dataset.fixedSize="medium";}
      b.addEventListener("click",()=>picker.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b))));
      picker.append(b);
    });
    return picker;
  };
  const createColorPickerShell=(split="none",label="Color picker")=>{
    const shell=document.createElement("div");
    shell.className="sc-control sc-split-shell sc-split-control sc-vault-color-picker-shell";
    shell.dataset.geometry="shared-split";
    shell.dataset.vtStudioControl="true";
    shell.dataset.vtStudioSplit=split;
    shell.dataset.split=split;
    shell.dataset.size="standard";
    shell.setAttribute("role","group");
    shell.setAttribute("aria-label",label);
    if(split==="left") shell.append(document.createRange().createContextualFragment(window.StudioIcon.rail("eyedropper","start")));
    const viewport=document.createElement("div");
    viewport.className="sc-vault-color-picker__viewport";
    viewport.append(createColorSwatches({label,medium:true}));
    shell.append(viewport);
    return shell;
  };
  const picker=createColorSwatches();
  row(colorComponents,"color-picker-row","Color Picker Row","Standalone twelve-choice single-row selector; selected state is exposed accessibly.",picker,{category:"color-selection"});
  row(colorComponents,"color-picker-composition","Color Picker","Standard-height white shell composition containing Medium square palette buttons in a horizontal scroll row.",createColorPickerShell("none","Color picker"),{category:"color-selection"});
  row(colorComponents,"color-picker-composition-split-left","Split-left Color Picker","The same Standard shell and Medium palette row, with a canonical eyedropper icon rail on the left.",createColorPickerShell("left","Split-left color picker"),{category:"color-selection"});

  const spectrum=document.createElement("div");spectrum.className="sc-control sc-vault-spectrum";spectrum.setAttribute("role","group");spectrum.setAttribute("aria-label","Spectrum strip");
  COLORS.forEach((color,i)=>{
    const b=document.createElement("button");b.type="button";b.style.setProperty("--swatch",color);b.setAttribute("aria-label","Spectrum color "+(i+1));b.setAttribute("aria-pressed","false");
    b.addEventListener("click",()=>spectrum.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b))));
    spectrum.append(b);
  });
  row(colorComponents,"spectrum-strip","Spectrum Strip","Twelve ordered spectrum cells as one continuous strip; independent of color-picker spacing and selection.",spectrum,{category:"spectrum"});

  const dropZone=document.createElement("div");
  dropZone.className="sc-vault-dropzone";
  dropZone.innerHTML='<input type="file" multiple hidden aria-label="Choose files"><span class="sc-vault-dropzone__disc">'+icon("upload")+'</span><strong>DROP FILES, FOLDERS OR ZIPS</strong><span class="sc-vault-dropzone__hint">Choose files or drag them into this area</span>';
  const fileInput=dropZone.querySelector("input");
  const choose=()=>fileInput.click();
  dropZone.addEventListener("click",e=>{if(e.target!==fileInput)choose();});
  dropZone.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}});
  dropZone.tabIndex=0;dropZone.setAttribute("role","button");
  ["dragenter","dragover"].forEach(type=>dropZone.addEventListener(type,e=>{e.preventDefault();dropZone.classList.add("is-over");}));
  ["dragleave","drop"].forEach(type=>dropZone.addEventListener(type,e=>{e.preventDefault();dropZone.classList.remove("is-over");}));
  const dropStatus=document.createElement("output");dropStatus.className="sc-vault-file-status";dropStatus.setAttribute("aria-live","polite");
  const showFiles=files=>{const names=[...files].map(f=>f.name);dropStatus.textContent=names.length?names.length+" item(s) selected: "+names.slice(0,3).join(", "):"No files selected";};
  fileInput.addEventListener("change",()=>showFiles(fileInput.files));
  dropZone.addEventListener("drop",e=>{if(e.dataTransfer?.files?.length)showFiles(e.dataTransfer.files);});
  const dropWrap=document.createElement("div");dropWrap.className="sc-vault-dropzone-wrap";dropWrap.append(dropZone,dropStatus);
  row(elements,"drop-zone-element","Drop Zone Element","Standalone accessible drag-and-drop surface used by the Import composition.",dropWrap,{category:"file-input"});

  const buttons=section("StudioVaultAspectRatioButtons","Aspect-Ratio Segmented Buttons","EXISTING STUDIO SEGMENTED BUTTON DESIGN · INDIVIDUAL ROUNDED SEGMENT CORNERS");
  const segmented=document.createElement("div");
  segmented.className="sc-control sc-split-shell sc-split-control sc-segmented-group";
  segmented.dataset.geometry="shared-split";
  segmented.dataset.vtStudioControl="true";
  segmented.dataset.vtStudioControlFamily="segmented";
  segmented.dataset.size="standard";
  segmented.dataset.split="none";
  segmented.dataset.segmentMode="single";
  segmented.dataset.selectedValues="16:9";
  segmented.dataset.segmentVariant="rounded-shared-divider";
  segmented.setAttribute("role","group");
  segmented.setAttribute("aria-label","Image aspect ratio");
  const segmentOptions=["Free","16:9","1:1","9:16"].map((label,i)=>{
    const b=document.createElement("button");
    b.className="sc-segment-option";
    b.type="button";
    b.dataset.segmentOption=label.toLowerCase();
    b.setAttribute("aria-pressed",String(i===1));
    b.setAttribute("aria-label",label);
    const text=document.createElement("span");
    text.className="sc-segment-label";
    text.textContent=label;
    b.append(text);
    return b;
  });
  const measure=document.createElement("div");
  measure.className="sc-segment-measure";
  measure.setAttribute("aria-hidden","true");
  segmentOptions.forEach(option=>measure.append(option.cloneNode(true)));
  const segmentRows=document.createElement("div");
  segmentRows.className="sc-segment-rows";
  segmentRows.dataset.segmentRows="";
  const segmentRow=document.createElement("div");
  segmentRow.className="sc-segmented-row";
  segmentRow.dataset.segmentRow="0";
  segmentRow.dataset.segmentLast="true";
  segmentOptions.forEach(option=>segmentRow.append(option.cloneNode(true)));
  segmentRows.append(segmentRow);
  segmented.append(measure,segmentRows);
  const aspectRatioArticle=row(buttons,"aspect-ratio-segmented","Image Aspect Ratio","The canonical StudioSegmentedButton structure and behavior, with only the individual segment corner radius varied.",segmented,{variant:"rounded-shared-divider"});
  if(typeof recomputeSegmentedGroup==="function"){
    const recompute=()=>recomputeSegmentedGroup(segmented);
    recompute();
    if(typeof ResizeObserver!=="undefined"){
      const observer=new ResizeObserver(recompute);
      observer.observe(segmented);
    }else{
      window.addEventListener("resize",recompute,{passive:true});
    }
    if(document.fonts?.ready)document.fonts.ready.then(recompute);
  }

  const modules=section("StudioVaultStoryboardThumbnail","Storyboard Thumbnail Module","INDIVIDUAL NUMBERED 16:9 BEAT CARD · REUSABLE OUTSIDE THE REEL");
  const thumbnail=(n,colors)=>{
    const card=document.createElement("article");card.className="sc-vault-story-card";
    const head=document.createElement("header");head.innerHTML='<span class="sc-vault-story-number">'+n+'</span><span>BEAT</span>';
    const art=document.createElement("div");art.className="sc-vault-story-art";art.style.setProperty("--sky",colors[0]);art.style.setProperty("--ground",colors[1]);art.style.setProperty("--hill",colors[2]);
    art.innerHTML='<span class="sc-vault-sun"></span><span class="sc-vault-hill"></span>';
    card.append(head,art);return card;
  };
  row(modules,"storyboard-thumbnail","Storyboard Thumbnail","One numbered thumbnail module with a source-faithful 16:9 media window.",thumbnail(1,["#528FFA","#FFDA47","#3FEE56"]),{category:"storyboard"});

  const compositions=section("StudioVaultImportComposition","Vault Import & Storyboard Compositions","COMPOSED EXPERIENCES · CONSUME THE STANDALONE ELEMENTS ABOVE");
  const importLayout=document.createElement("div");importLayout.className="sc-vault-import-layout";
  const importDrop=dropZone.cloneNode(true);
  importDrop.querySelector("input").value="";
  importDrop.querySelector("strong").textContent="DROP FILES, FOLDERS OR ZIPS";
  const importInput=importDrop.querySelector("input");
  const importStatus=document.createElement("output");
  importStatus.className="sc-vault-file-status";
  importStatus.setAttribute("aria-live","polite");
  importDrop.addEventListener("click",e=>{if(e.target!==importInput)importInput.click();});
  importDrop.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();importInput.click();}});
  ["dragenter","dragover"].forEach(type=>importDrop.addEventListener(type,e=>{e.preventDefault();importDrop.classList.add("is-over");}));
  ["dragleave","drop"].forEach(type=>importDrop.addEventListener(type,e=>{e.preventDefault();importDrop.classList.remove("is-over");}));
  const reportImportFiles=files=>{importStatus.textContent=files.length?files.length+" item(s) ready to import":"";};
  importInput.addEventListener("change",()=>reportImportFiles(importInput.files));
  importDrop.addEventListener("drop",e=>{if(e.dataTransfer?.files?.length)reportImportFiles(e.dataTransfer.files);});
  const importProgress=progress("upload",40,"Upload");
  importProgress.querySelector(".sc-vault-progress__value").textContent="4/10";
  importProgress.setAttribute("aria-valuenow","40");
  const skipped=document.createElement("div");skipped.className="sc-vault-skipped";skipped.innerHTML='<span>SKIPPED 2</span><button type="button" aria-label="Retry skipped files">'+icon("retry")+'</button>';
  skipped.querySelector("button").addEventListener("click",()=>{importStatus.textContent="Retry requested; the consuming importer handles the retry workflow.";importLayout.dispatchEvent(new CustomEvent("studiovault:retry-skipped",{bubbles:true}));});
  importLayout.append(importDrop,importStatus,importProgress,skipped);
  row(compositions,"import-dropzone-layout","Import Drop Zone Layout","Drop surface, shared Progress Bar, skipped count and retry action assembled as one import composition.",importLayout,{category:"import"});

  const reel=document.createElement("div");reel.className="sc-vault-story-reel";
  [[1,["#528FFA","#FFDA47","#3FEE56"]],[2,["#FA618A","#4EE4BE","#A467F4"]],[3,["#FFDA47","#FF7AC8","#36E0F6"]]].forEach(([n,c])=>reel.append(thumbnail(n,c)));
  row(compositions,"storyboard-reel","Storyboard Reel","Three thumbnail modules composed edge-to-edge as a horizontal storyboard sequence.",reel,{category:"storyboard-reel"});

  window.StudioVaultComponents=Object.freeze({
    colors:Object.freeze(COLORS),
    createProgressBar:progress,
    createWorkbenchSlider,
    createStoryboardThumbnail:thumbnail
  });
})();