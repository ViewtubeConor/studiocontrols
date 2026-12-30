# Vault Split Rail Grid (StudioVaultSplitGrid)

New composition in **Compositions**. Foundation: Split Rail Icon Grid. Reference: \`reference-html/vault/vault-asset-grid-split-rail-v4.html\`.

Building blocks: StudioXCheckbox (Supreme), StudioSquareIconBadge (Standard), Video Catalog icon badges (\`vt-studio-split-left-spectrum-tag\`), StudioSpectrumTag (16px, radius removed), StudioThumbnailContainer, \`StudioIcon.rail\` header rail.

Columns: pin strip + type badge · select · thumbnail (16:9 default) · title (two lines, width fitted to longest) · tags · source.

Geometry: header = \`--sc-rail-size + --sc-stroke\`; body row = Supreme face + one seam; column 1 = Standard badge + pin strip (face − badge − stroke) so both equal the row face. Faces read from tier-scoped children (\`--vsg-face\`, \`--vsg-badge\`). Requires CSS subgrid.

Behaviour: pin toggles (black fill, white pin) and moves pinned rows to the top with a 240ms FLIP slide (stable order, reduced-motion safe); X checkboxes with shift-range select and mixed select-all; ratio toggle; live status.