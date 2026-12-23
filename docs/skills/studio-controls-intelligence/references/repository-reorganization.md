# Repository reorganization

## Goal
Improve discoverability and ownership without creating unnecessary folders, import churn, or breaking the standalone browser entry.

## Classification before movement
Classify each root file by its actual responsibility:
- Entry/page composition.
- Shared tokens/foundation.
- Core primitive renderer.
- Family behavior.
- Family styles.
- Shared utilities/configuration.
- Tests and tooling.
- Documentation/research.
- Experiments and generated evidence.

Do not classify from filename alone. Read imports, script/style tags, exports, tests and references.

## Two-stage approach
**Stage 1 — presentation and navigation:** reorganize what the user sees (catalog sections, family order, labels and documentation navigation) without moving source files. This tests the proposed taxonomy while minimizing risk.

**Stage 2 — source organization:** move or group files one logical group at a time, preferably one PR per group. Each PR must update all script/style references, relative imports, test paths, docs, workflows and tooling that depend on old paths.

This two-stage order is the default because a flat repository can be reorganized safely only after its logical groups are validated.

## Group ownership
Every group needs:
- One clear responsibility.
- A canonical entry/source where appropriate.
- Defined internal and external consumers.
- No circular dependency with another group.
- A documented boundary.
- A migration plan and rollback path.

Avoid folders that merely collect files with no shared responsibility. Avoid moving files solely for visual neatness.

## Move protocol
1. Inspect repository state, default branch, open PRs and current consumers.
2. Build a proposed file-to-group map.
3. Validate the map against imports, load order, tests, README and deployment assumptions.
4. Make presentation-only changes first.
5. Obtain review/approval of taxonomy when it changes user-facing organization.
6. Move one group at a time.
7. Update references atomically within the same PR.
8. Run path, parse, behavior and full regression tests.
9. Compare browser loading and visual behavior.
10. Update repository map and canonical source registry.

## Guardrails
- Do not move active root files in a broad all-at-once sweep.
- Do not combine a large file move with behavior redesign.
- Do not create wrapper entry files solely to preserve a path unless there is a deliberate compatibility contract.
- Do not claim an organizational refactor is behavior-preserving without test evidence.
- Keep unrelated PRs and in-progress work intact.
