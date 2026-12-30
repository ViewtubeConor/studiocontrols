# Global Defaults — Intelligence Router

**Document role:** Navigation and task routing only. This file is not a second register of global values.

## Authoritative sources

- [Studio Controls Global Source of Truth](../../../STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md) — sole normative owner for global defaults, the canonical eight-tier ladder, geometry, appearance, interaction states, family defaults, composition-owned settings, and registered exceptions.
- `tokens.css` — executable owner for shared tokens and tier mappings.
- `studio-controls.css` — shared base geometry and styling, subject to the current cascade and source ownership.
- The canonical family/Element/Composition source — owner for its implementation, behavior, and explicitly scoped specialization.
- [Agent Operating Manual](./agent-operating-manual.md) — required workflow and authority-resolution sequence.

## How to use this router

1. Start with the Global Source of Truth for any shared design-system property.
2. Inspect `tokens.css` and the current target-branch implementation before claiming a value is implemented.
3. Identify the narrowest canonical owner for the requested property or behavior.
4. Read the relevant family, Element, primitive, or composition reference for local anatomy and supported behavior.
5. Record a scoped exception only when the owning contract permits it and the deviation is justified.
6. Verify affected consumers; update the Global Source of Truth only when a genuinely global rule changes.

## Boundaries

- This router summarizes where authority lives; it does not restate global metrics, palettes, typography values, or family exception tables.
- The eight-tier ladder is global, but individual families may support only a verified subset.
- A family exception does not become a global default.
- A composition may own layout, spacing, and explicitly delegated properties; it does not silently take ownership of a child's internal geometry, semantics, or behavior.
- Composition scaling is opt-in and remains governed by the existing reference blueprint, immutable child origins, follow-base / preserve-ratio / fixed-property-scoped policies, and canonical resolver.
- A specimen demonstrates a design; it does not become an implementation authority.

## Related references

- `building-blocks.md` — taxonomy and reuse classification.
- `unified-source-architecture.md` — canonical ownership and dependency direction.
- `source-registry-template.md` — source and relationship records.
- `composition-architecture.md` — composition task router.
- `task-routing-and-playbooks.md` — task-specific execution routes.
- `verification-gates.md` — evidence and acceptance checks.

When a source conflict is found, follow the Global Source of Truth's conflict-resolution process. Do not resolve the conflict by copying values into this router or adding an unowned override.
