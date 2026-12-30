(() => {
  "use strict";
  const PALETTE = Object.freeze(["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"]);
  // One shared mountain-and-sun thumbnail graphic for every empty media surface.
  function createPlaceholder(tone=0,className="sc-thumbnail-artwork") {
    const i=((Math.trunc(Number(tone)||0)%PALETTE.length)+PALETTE.length)%PALETTE.length;
    return '<svg class="'+className+'" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="160" height="90" fill="'+PALETTE[i]+'"/><circle cx="124" cy="24" r="12" fill="'+PALETTE[(i+4)%PALETTE.length]+'"/><path d="M0 90V68L35 34 61 60 91 25 160 76V90Z" fill="'+PALETTE[(i+7)%PALETTE.length]+'"/><path d="M0 90V73L33 49 55 68 91 42 124 68 145 54 160 68V90Z" fill="#000" opacity=".78"/></svg>';
  }
  // Large module-only artwork: preserve the exact small thumbnail geometry,
  // palette slots and subject placement, adding detail only inside the existing shapes.
  function createDetailedPlaceholder(tone=0,className="sc-thumbnail-artwork sc-thumbnail-artwork--detailed") {
    const i=((Math.trunc(Number(tone)||0)%PALETTE.length)+PALETTE.length)%PALETTE.length;
    const sky=PALETTE[i], sun=PALETTE[(i+4)%PALETTE.length], mountain=PALETTE[(i+7)%PALETTE.length];
    return '<svg class="'+className+'" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+
      '<defs><clipPath id="sc-mountain-detail-'+i+'"><path d="M0 360V232l128-88 144 112 120-72 248 120v56z"/></clipPath><clipPath id="sc-front-detail-'+i+'"><path d="M0 360V296l160-48 176 56 304-72v128z"/></clipPath></defs>'+
      '<rect width="640" height="360" fill="'+sky+'"/>'+
      '<circle cx="488" cy="104" r="52" fill="'+sun+'"/>'+
      '<g fill="'+sky+'" opacity=".16"><circle cx="466" cy="88" r="9"/><circle cx="507" cy="119" r="13"/><circle cx="480" cy="130" r="6"/></g>'+
      '<path d="M0 360V232l128-88 144 112 120-72 248 120v56z" fill="'+mountain+'"/>'+
      '<g clip-path="url(#sc-mountain-detail-'+i+')" fill="'+sky+'" opacity=".19">'+
        '<path d="M128 144l-48 116 54-38 38 42-20-69z"/><path d="M272 256l120-72-42 126-74 34z"/><path d="M392 184l92 120-78-34-46 48z"/>'+
      '</g>'+
      '<g clip-path="url(#sc-mountain-detail-'+i+')" fill="none" stroke="'+sky+'" stroke-width="5" stroke-linecap="round" opacity=".32">'+
        '<path d="M128 144l-45 95M272 256l-36 70M392 184l-34 86"/>'+
        '<path d="M40 300l42-29 28 16M180 315l46-31 30 23M430 306l42-25 36 24M540 324l34-18 42 26"/>'+
      '</g>'+
      '<path d="M0 360V296l160-48 176 56 304-72v128z" fill="#000" opacity=".78"/>'+
      '<g clip-path="url(#sc-front-detail-'+i+')" fill="none" stroke="'+mountain+'" stroke-width="5" stroke-linecap="round" opacity=".36">'+
        '<path d="M64 323l70-24 54 17M250 337l66-19 48 15M422 327l82-23 68 17"/>'+
        '<path d="M105 346l38-13M300 351l42-13M500 350l55-16"/>'+
      '</g>'+
      '</svg>';
  }
  window.StudioThumbnailArtwork=Object.freeze({createPlaceholder,createDetailedPlaceholder});
})();
