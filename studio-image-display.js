(() => {
  "use strict";

  const RATIOS = Object.freeze({
    "16:9": "16 / 9",
    "1:1": "1 / 1",
    "9:16": "9 / 16"
  });

  function create({ src = "", alt = "Image preview", aspectRatio = "16:9" } = {}) {
    if (!Object.prototype.hasOwnProperty.call(RATIOS, aspectRatio)) {
      throw new TypeError("Unsupported Studio Image Display aspect ratio: " + aspectRatio);
    }

    const frame = document.createElement("figure");
    frame.className = "sc-image-display";
    frame.dataset.elementId = "studio-image-display";
    frame.dataset.aspectRatio = aspectRatio;
    frame.setAttribute("aria-label", alt || "Image preview");
    frame.style.setProperty("--sc-image-display-ratio", RATIOS[aspectRatio]);

    const media = document.createElement("div");
    media.className = "sc-image-display__media";

    if (src) {
      const image = document.createElement("img");
      image.className = "sc-image-display__image";
      image.src = src;
      image.alt = alt;
      image.loading = "lazy";
      image.decoding = "async";
      media.append(image);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "sc-image-display__placeholder";
      placeholder.setAttribute("role", "img");
      placeholder.setAttribute("aria-label", alt || "Image preview placeholder");
      const mark = document.createElement("span");
      mark.className = "sc-image-display__placeholder-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = "IMAGE";
      placeholder.append(mark);
      media.append(placeholder);
    }

    frame.append(media);
    return frame;
  }

  window.StudioImageDisplay = Object.freeze({
    create,
    aspectRatios: Object.freeze(Object.keys(RATIOS))
  });
})();
