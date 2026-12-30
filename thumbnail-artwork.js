(() => {
  "use strict";
  const PALETTE = Object.freeze(["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"]);
  // Original compact thumbnail artwork. Keep its geometry, colors and dark foreground unchanged.
  function createPlaceholder(tone=0,className="sc-thumbnail-artwork") {
    const i=((Math.trunc(Number(tone)||0)%PALETTE.length)+PALETTE.length)%PALETTE.length;
    return '<svg class="'+className+'" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="160" height="90" fill="'+PALETTE[i]+'"/><circle cx="124" cy="24" r="12" fill="'+PALETTE[(i+4)%PALETTE.length]+'"/><path d="M0 90V68L35 34 61 60 91 25 160 76V90Z" fill="'+PALETTE[(i+7)%PALETTE.length]+'"/><path d="M0 90V73L33 49 55 68 91 42 124 68 145 54 160 68V90Z" fill="#000" opacity=".78"/></svg>';
  }

  let detailedArtInstance = 0;
  // Large module-only artwork: exact 4x geometry and palette mapping of the compact art.
  // Added facets and contour marks stay clipped inside the original mountain silhouettes.
  function createDetailedPlaceholder(tone=0,className="sc-thumbnail-artwork sc-thumbnail-artwork--detailed") {
    const i=((Math.trunc(Number(tone)||0)%PALETTE.length)+PALETTE.length)%PALETTE.length;
    const sky=PALETTE[i], sun=PALETTE[(i+4)%PALETTE.length], mountain=PALETTE[(i+7)%PALETTE.length];
    const detailId="sc-mountain-detail-"+(++detailedArtInstance);
    const frontId="sc-front-detail-"+detailedArtInstance;
    return '<svg class="'+className+'" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+
      '<defs><clipPath id="'+detailId+'"><path d="M0 360V272L140 136 244 240 364 100 640 304V360Z"/></clipPath><clipPath id="'+frontId+'"><path d="M0 360V292L132 196 220 272 364 168 496 272 580 216 640 272V360Z"/></clipPath></defs>'+
      '<rect width="640" height="360" fill="'+sky+'"/>'+
      '<circle cx="496" cy="96" r="48" fill="'+sun+'"/>'+
      '<g fill="'+sky+'" opacity=".16"><circle cx="480" cy="84" r="8"/><circle cx="512" cy="112" r="11"/><circle cx="488" cy="120" r="5"/></g>'+
      '<path d="M0 360V272L140 136 244 240 364 100 640 304V360Z" fill="'+mountain+'"/>'+
      '<g clip-path="url(#'+detailId+')" fill="'+sky+'" opacity=".19">'+
        '<path d="M140 96l-52 144 62-42 36 38-18-88z"/><path d="M244 208l120-72-42 140-74 42z"/><path d="M364 136l106 136-88-40-42 54z"/>'+
      '</g>'+
      '<g clip-path="url(#'+detailId+')" fill="none" stroke="'+sky+'" stroke-width="5" stroke-linecap="round" opacity=".32">'+
        '<path d="M140 96l-45 132M244 208l-36 90M364 136l-34 110"/>'+
        '<path d="M36 300l48-34 32 19M176 312l50-34 34 24M430 302l48-30 40 28M548 324l40-22 44 28"/>'+
      '</g>'+
      '<path d="M0 360V292L132 196 220 272 364 168 496 272 580 216 640 272V360Z" fill="#000" opacity=".78"/>'+
      '<g clip-path="url(#'+frontId+')" fill="none" stroke="'+mountain+'" stroke-width="5" stroke-linecap="round" opacity=".36">'+
        '<path d="M54 322l76-26 58 18M240 336l72-20 54 17M416 326l88-24 62 18"/>'+
        '<path d="M100 348l42-14M294 352l48-14M500 350l60-18"/>'+
      '</g>'+
      '</svg>';
  }
  window.StudioThumbnailArtwork=Object.freeze({createPlaceholder,createDetailedPlaceholder});
})();
