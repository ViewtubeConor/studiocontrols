(() => {
  "use strict";
  const PALETTE = Object.freeze([
    "#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47",
    "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6",
    "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"
  ]);

  // A detailed 4× rendition of the original 160×90 thumbnail stand-in.
  // The sun, mountain silhouette and play disc keep their exact original composition.
  function createDetailed(tone = 0, className = "sc-thumbnail-module-preview-artwork") {
    const index = ((Math.trunc(Number(tone) || 0) % PALETTE.length) + PALETTE.length) % PALETTE.length;
    const base = PALETTE[index];
    const accent = PALETTE[(index + 4) % PALETTE.length];
    return '<svg class="' + className + '" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><clipPath id="sc-thumb-mountain-detail-' + index + '"><path d="M0 360 L0 264 L136 152 L248 248 L368 136 L640 320 L640 360 Z"/></clipPath></defs>' +
      '<rect width="640" height="360" fill="' + base + '"/>' +
      '<circle cx="496" cy="96" r="40" fill="' + accent + '"/>' +
      '<g fill="none" stroke="' + base + '" stroke-width="3" opacity=".24">' +
        '<path d="M28 54 Q110 22 190 54 T352 54"/><path d="M0 92 Q92 66 184 92 T368 92"/>' +
      '</g>' +
      '<path d="M0 360 L0 264 L136 152 L248 248 L368 136 L640 320 L640 360 Z" fill="' + accent + '"/>' +
      '<g clip-path="url(#sc-thumb-mountain-detail-' + index + ')" fill="none" stroke="#fff" stroke-linecap="round" opacity=".34">' +
        '<path stroke-width="5" d="M18 292 L136 190 L242 286"/>' +
        '<path stroke-width="4" d="M184 278 L368 174 L618 340"/>' +
        '<path stroke-width="3" d="M58 322 L136 254 L210 318"/>' +
        '<path stroke-width="3" d="M284 310 L368 226 L520 330"/>' +
        '<path stroke-width="2" d="M92 238 L136 202 L178 238"/>' +
        '<path stroke-width="2" d="M328 220 L368 184 L416 220"/>' +
        '<path stroke-width="2" d="M20 344 Q132 316 250 348 T480 346"/>' +
      '</g>' +
      '<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3">' +
        '<path d="M496 38 V24 M496 168 V154 M438 96 H424 M568 96 H554 M455 55 L445 45 M547 147 L537 137 M537 55 L547 45 M445 147 L455 137"/>' +
      '</g>' +
      '<circle cx="320" cy="180" r="68" fill="#fff"/>' +
      '<path d="M300 148 L360 180 L300 212 Z" fill="#000"/>' +
      '</svg>';
  }

  window.StudioThumbnailArtwork = Object.freeze({ createDetailed });
})();
