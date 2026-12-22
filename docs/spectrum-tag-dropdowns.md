# Spectrum tag dropdowns

Three "add tags" dropdown designs built on the Legend multi-dropdown structure and the StudioSpectrumTag port.

1. **Spectrum Rail**: a spectrum-coloured checkbox rail and a full-width 20px tag preview per row.
2. **Tag Swatch Matrix**: tag-shaped tiles in alphabetical (spectrum) order with a selection count and colour strip.
3. **Spectrum Checklist**: Legend checklist rows whose checkbox is tinted with the tag colour and whose selected row washes with the 35% tag tint.

Rules: select one or many, tap a selected tag again to deselect, rows are alphabetical (which is the spectrum order, because colour is derived from alphabetical position), the shell follows the global size tier, and tags keep their 16 / 20px exception.

Trigger and open menu are white. The trigger shows the first selected tag, then one text-free tint square per extra tag (unselected tag fill and border). If the first tag's text no longer fits, it shows squares for every selected tag; if those no longer fit, it shows the black count badge.
