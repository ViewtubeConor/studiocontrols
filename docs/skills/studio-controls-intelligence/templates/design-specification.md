# Studio Controls Design Specification

> Copy this template for a material new design or a change that alters an existing design contract. Delete fields that genuinely do not apply; mark unknown values as `Unknown — verification required`. Do not invent values to complete the template.

## 1. Identity and status

- **Name:**
- **Stable identifier:**
- **Primary classification:** Primitive / Element / Compound / Component implementation / Component Family / Module / Composition / Tool
- **Reuse role:** Standalone / Building block / Both
- **Status:** Proposed / PROVISIONAL / Approved design / Production / Deprecated
- **Version lineage:**
- **Primary inventory location:**
- **Specimen/reference paths:**
- **Related issue or PR:**

## 2. Purpose and user contract

- **Problem solved:**
- **Intended user outcome:**
- **Semantic purpose:**
- **Primary interaction:**
- **Value/state model:**
- **Out of scope:**
- **Why this is not an existing design or variant:**

## 3. Architecture and relationships

- **Canonical source owner:**
- **Implementation entry point/API:**
- **Parent family/module/composition:**
- **Parent composition reference tier (if applicable):**
- **Child building blocks:**
- **Dependencies:**
- **Direct consumers:**
- **Indirect consumers:**
- **Shared Elements reused:**
- **Relationship metadata/source registry entry:**

For each child, identify its stable identity and canonical source. Do not copy child implementation values into this specification.

## 4. Ownership contract

| Concern/property | Owner | Inherited rule | Local override/delegation | Scope and rationale |
|---|---|---|---|---|
| Outer perimeter | | | | |
| Internal geometry | | | | |
| Layout and spacing | | | | |
| Typography and alignment | | | | |
| Color roles | | | | |
| Icons and rails | | | | |
| Semantics and value | | | | |
| Interaction and state | | | | |
| Responsive behavior | | | | |
| Motion | | | | |

Only name an override when it is necessary. Every override must be property-scoped.

## 5. Geometry and visual contract

- **Canonical tier or composition reference tier:**
- **Supported tiers:**
- **Immutable original child tiers (composition only):**
- **Sizing policy per child/property (composition only):**
- **Canonical resolver (composition only):**
- **Outer width/height behavior:**
- **Aspect ratio:**
- **Stroke/perimeter/divider ownership:**
- **Split-rail arrangement and geometry:**
- **Internal proportions:**
- **Spacing and alignment:**
- **Overflow and clipping behavior:**
- **Responsive/reflow rules:**

Global metrics must link to the Global Source of Truth and `tokens.css`; do not duplicate their values here. A composition reference tier describes the structure's identity, not its largest child. Never calculate from previously resolved child dimensions.

## 6. Appearance and content

- **Primary/secondary pair roles:**
- **Named semantic color exception (if any):**
- **Surface/background:**
- **Typography role and text-format behavior:**
- **Icon source and version:**
- **Label/content rules:**
- **Density and long-content behavior:**
- **Contrast requirements:**

## 7. States and interaction

| State | Visual treatment source | Behavior | Keyboard/assistive technology |
|---|---|---|---|
| Rest | | | |
| Hover | | | |
| Focus-visible | | | |
| Pressed/active | | | |
| Selected | | | |
| Disabled | | | |
| Expanded/collapsed | | | |
| Loading | | | |
| Error/invalid | | | |
| Success/complete | | | |

Only include states supported by the design. Explicitly state when a state is not applicable or not implemented.

## 8. Variants and versioning

- **Supported variants:**
- **Unsupported combinations:**
- **Configuration controls:**
- **Version history:**
- **Migration/compatibility impact:**
- **Provisional experiments:**

Keep version, variant, runtime state, tier, and composition reference tier separate.

## 9. Accessibility and resilience

- **Native element/role:**
- **Accessible name and description:**
- **Keyboard model:**
- **Focus order and visibility:**
- **Touch target:**
- **Non-color state communication:**
- **Reduced-motion behavior:**
- **Zoom/text expansion:**
- **Localization/long labels:**

## 10. Verification plan

- **Automated tests:**
- **Direct consumers to regress:**
- **Tier/variant/state matrix:**
- **Responsive viewports:**
- **Visual specimens/screenshots:**
- **Keyboard/accessibility checks:**
- **Manual runtime steps:**
- **CI checks:**
- **Known limitations:**

## 11. Change record

- **Decision and rationale:**
- **Alternatives considered:**
- **Files expected to change:**
- **Files explicitly not to change:**
- **Risks and rollback/recovery:**
- **Evidence links:**
- **Review/approval:**
- **Last verified commit/date:**

## 12. Completion status

- [ ] Classification is supported by evidence.
- [ ] Existing designs and sources were searched before creating new ones.
- [ ] Canonical ownership and parent/child relationships are explicit.
- [ ] Global rules are linked, not copied.
- [ ] Exceptions are property-scoped and justified.
- [ ] Original tiers and composition reference tier are immutable where applicable.
- [ ] Tests and consumer regression are complete or explicitly pending.
- [ ] Visual, responsive, and accessibility evidence is accurately recorded.
- [ ] Documentation and indexes are reconciled.
- [ ] Prototype/production status is explicit.
