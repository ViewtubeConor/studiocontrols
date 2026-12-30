(() => {
  "use strict";
  const PALETTE = Object.freeze(["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"]);
  // Exact Thumbnail Strip placeholder: original two-peak silhouette, paired sun/mountain accent, and no play overlay.
  function createPlaceholder(tone=0,className="sc-thumbnail-artwork") {
    const i=((Math.trunc(Number(tone)||0)%PALETTE.length)+PALETTE.length)%PALETTE.length;
    const base=PALETTE[i];
    const accent=PALETTE[(i+4)%PALETTE.length];
    return '<svg class="'+className+'" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="160" height="90" fill="'+base+'"/><circle cx="124" cy="24" r="10" fill="'+accent+'"/><path d="M0 90V66L34 38 62 62 92 34 160 80V90Z" fill="'+accent+'"/></svg>';
  }
  window.StudioThumbnailArtwork=Object.freeze({createPlaceholder});
})();
