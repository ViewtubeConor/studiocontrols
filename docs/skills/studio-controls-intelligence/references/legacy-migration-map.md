# Legacy skill migration map

## Donor system

The earlier creative system lives in ViewtubeConor/Viewtube under docs/domains/studio-controls/. The repository steward lives in .claude/skills/viewtube-studio-design/SKILL.md. The standalone skill system is the destination for repository-specific work in ViewtubeConor/studiocontrols.

The legacy source documents include:
- SKILL.md — studio-creative-designer role, creative dial and end-to-end concept process.
- system-dna.md — historical substrate snapshot; not current target-repository authority.
- building-blocks.md — reuse index and gap signals.
- creative-moves.md — move IDs, categories, recipes and wild-card rules.
- variant-protocol.md — DNA card, distance ladder, distinctness, accessibility and failure prompts.
- output-formats.md — variants schema, specimen page, lint, spec and handoff.
- studio-lab-integration-plan.md — lab/authority separation and promotion gates.

## Migration crosswalk

| Legacy capability | New destination |
|---|---|
| studio-creative-designer | Master skill operating modes and adaptive governance |
| System DNA substrate | system-dna-and-creative-moves.md + global-defaults.md |
| Building blocks | building-blocks.md |
| Creative dial S0/S1/S2 | system-dna-and-creative-moves.md |
| Creative Moves IDs | creative-moves-catalog.md |
| Move chains | system-dna-and-creative-moves.md |
| DNA card | building-blocks.md |
| Close/Mid/Far distance ladder | system-dna-and-creative-moves.md |
| Distinctness check | system-dna-and-creative-moves.md |
| Function-preservation and accessibility contract | building-blocks.md + variance-protocol.md |
| CONFIRMED-PARTS / EXTENDED / PROVISIONAL | variance-protocol.md |
| variants.json / specimen output | standalone-html-lab.md and templates |
| Specimen lint | standalone-html-lab.md; use a real available linter or report unavailable |
| What-would-break-it prompts | variant and prototype review templates |
| Creative-to-steward handoff | production-promotion.md |
| Studio Lab promotion boundary | production-promotion.md |
| Legacy stabilization skill | retained as specialist at docs/skills/studio-controls-stabilization/SKILL.md |

## Migration safeguards

- Preserve move IDs and distinctive process steps.
- Do not copy historical token values as current truth.
- Reconcile conflicting source claims against current local tokens, code, tests and the user's latest instructions.
- Do not import ViewTube runtime code or make this standalone project depend on the upstream repository.
- Keep the old skill files as donor/history until the user approves any retirement.
- Mark any capability not yet implemented in this skill as a migration gap, not as completed.
