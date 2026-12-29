# Studio Controls — Confirmed Primitive Library

A standalone, source-led reconstruction of ViewTube Studio Controls primitives and separately catalogued control families.

## Run and test
Open index.html in a browser or serve the repository root with a static file server. Requires Node.js 18 or newer:

```sh
npm test
```

## Architecture
- tokens.css — global token authority, palette pairs and eight selectable tiers.
- studio-controls.css — consolidated standalone geometry and states.
- studio-rail-elements.js/.css — canonical reusable rail elements.
- studio-thumbnail-container.js/.css — canonical thumbnail frame and ratio variants.
- binary-controls.js — binary control family, including canonical X checkbox factory.
- spectrum-tags.js — canonical StudioSpectrumTag factory and alphabetical spectrum.
- vault-asset-grid.js/.css — canonical Vault Asset Grid composition.
- library-groups.js — primary inventory grouping and Compositions placement.
- docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md — normative global defaults and exceptions.
- docs/COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md — composition reference blueprints, child tiers, ownership and scaling.
- docs/vault-asset-grid-composition.md — Vault Asset Grid implementation contract.
- reference-html/vault/vault-asset-grid-standard.html — approved standalone HTML reference.

## Inventory groups
Buttons; Text Fields; Elements; Overlays & Feedback; Modules; Number Controls; Switches & Toggles; Word Controls & Toggles; Dropdowns; Tags; Badges; Compositions. A specimen has one primary placement; cross-classification is metadata, not duplicate mounting.

## Vault composition governance
Vault Asset Grid is the sole active Vault asset-grid composition. The former List + Filmstrip runtime is removed from active imports and the Compositions selector. Historical Vault HTML donors remain preserved in reference-html/vault/; see its README for provenance and status.