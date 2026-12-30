(() => {
  "use strict";

  const PALETTE = Object.freeze([
    "#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47",
    "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6",
    "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"
  ]);

  // One shared mountain-and-sun thumbnail graphic for every empty media surface.
  function createPlaceholder(tone = 0, className = "sc-thumbnail-artwork") {
    const index = ((Math.trunc(Number(tone) || 0) % PALETTE.length) + PALETTE.length) % PALETTE.length;
    const sky = PALETTE[index];
    const sun = PALETTE[(index + 4) % PALETTE.length];
    const ridge = PALETTE[(index + 7) % PALETTE.length];
    return '<svg class="' + className + '" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="160" height="90" fill="' + sky + '"/>' +
      '<circle cx="124" cy="24" r="12" fill="' + sun + '"/>' +
      '<path d="M0 90V68L35 34 61 60 91 25 160 76V90Z" fill="' + ridge + '"/>' +
      '<path d="M0 90V73L33 49 55 68 91 42 124 68 145 54 160 68V90Z" fill="#000" opacity=".78"/>' +
      '</svg>';
  }

  window.StudioThumbnailArtwork = Object.freeze({ createPlaceholder });
})();
