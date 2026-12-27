(() => {
  "use strict";
  if (!globalThis.StudioRailElements) throw new Error("StudioRailElements must load before chevron-buttons.js");
  const createRail = options => globalThis.StudioRailElements.createChevronRail(options);
  window.StudioChevronButtons = Object.freeze({ createRail });
})();