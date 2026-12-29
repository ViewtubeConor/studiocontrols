# Interactive Checklist Composition

**Composition-system contract:** [Studio Controls — Composition Design, Size-Tier Scaling & Ratio System](./COMPOSITION-DESIGN-AND-SCALING-SYSTEM.md).

This document is the source-specific anatomy and implementation case study. The linked system specification defines the general reference-blueprint, scaling, ownership, exception, resolver, and verification rules. If a general rule here conflicts with the system specification, reconcile the source-specific details rather than maintaining competing global rules.

The standalone library port is sourced from the ViewTube production implementation:

- `src/studio-ui/primitives/StudioInteractiveChecklist.tsx`
- `src/styles/studio-interactive-checklist.css`
- `src/studio-ui/primitives/StudioControls.tsx` for the shared top split module, X-checkbox, split-right task input and text input primitives
- `src/styles/studio-control-entry.css` and `src/styles/studio-control-system.css` for canonical tokens and split geometry

## Composition anatomy and sizing

| Part | Source primitive / behavior | Tier or size |
|---|---|---:|
| Outer top split module | `StudioTopSplitModule` | Standard · 44px |
| Header rails | Shared square split rails; this library version uses double split | Standard · 44px tier |
| Task checkbox | Production `StudioXCheckbox` | Supreme · 60px |
| Task title | `StudioSplitRightTextInput` | Standard · 44px |
| Task subtitle | `StudioTextInput` | **Medium · 36px** |
| Spectrum badge | `StudioSpectrumTag` | 20px source exception |
| Task label typography | Inter, weight 1000 | 14.8px / .95 line-height |
| Task description typography | Inter, weight 500 | 12px / 1.2 line-height |
| Completion bar | Checklist-specific progress indicator | 32px high, 2px border, 6px radius |

The upstream checklist's original header uses `split="left"` with a ListChecks icon. The standalone catalog adaptation uses the requested double-split header while retaining the canonical shared split-shell rails and dividers. The standalone checklist's intended reference design uses a Supreme X-checkbox (60px); this supersedes the earlier Standard checkbox setting in this document and the previous specimen implementation.

The progress bar is a distinct element in the Elements group and is reused by the composition. It is not the existing `StudioProgressBar` number-control family member: the checklist bar has a full-width secondary-color completion fill and a centered `COMPLETION N%` label. Its background is secondary mixed at 16% with white; the fill is full secondary; the fill transition is 180ms ease-out.

The first checklist row has an additional 8px top inset at the Standard reference size, scaled by the composition ratio; this separates it from the header's bottom divider without changing header or row geometry.

The composition's checkbox state drives both the visible fill and the accessible progressbar value. The add-task action creates a new row with a Supreme-origin checkbox and accepts an optional Medium-origin subtitle. Spectrum badge vocabulary is limited to HIGH, MEDIUM, TODAY, URGENT and NEUTRAL when used as task-priority tones.

## Eight-tier composition sizing

Interactive Checklist is explicitly registered as a composition with a permanent Standard reference tier (44px). Its composition tier is always the tier selected in the global size control; it is never inferred from the largest or most common child.

At the Standard reference size, the original child assignments are:

- Standard-origin structural elements, module, header, task title input, add-task input and add button follow the selected composition tier.
- The subtitle input starts at **Medium (36px)** and preserves its original ratio against the Standard 44px composition reference.
- The task checkbox starts at **Supreme (60px)** and preserves its original ratio against the Standard 44px composition reference.
- Spectrum tags remain a source-defined fixed 20px exception.
- Composition-owned row spacing, padding, typography and progress-indicator dimensions follow their declared composition scaling metrics.

The resolver uses immutable original tiers, the active composition tier, and the relevant canonical component-family metric. It selects the nearest of the eight canonical tiers using logarithmic proportional error. It never uses the last resolved tier as the next calculation baseline.

### Resolved child tiers at every global size

The table shows the resolved child tier for the subtitle and checkbox at each selected composition tier. Values are calculated from the original Medium subtitle (36px) and Supreme checkbox (60px), using the Standard reference (44px) and the canonical tier-height metric.

| Selected composition tier | Subtitle target | Subtitle tier | Checkbox target | Checkbox tier |
|---|---:|---|---:|---|
| Titanic · 92px | 75.27px | Macro · 76px | 125.45px | Titanic · 92px (clamped) |
| Macro · 76px | 62.18px | Supreme · 60px | 103.64px | Titanic · 92px (clamped) |
| Supreme · 60px | 49.09px | Standard · 44px | 81.82px | Macro · 76px |
| Standard · 44px | 36px | Medium · 36px | 60px | Supreme · 60px |
| Medium · 36px | 29.45px | Compact · 28px | 49.09px | Standard · 44px |
| Compact · 28px | 22.91px | Mini · 20px | 38.18px | Medium · 36px |
| Mini · 20px | 16.36px | Mini · 20px | 27.27px | Compact · 28px |
| Micro · 12px | 9.82px | Micro · 12px (clamped) | 16.36px | Mini · 20px |

The checkbox's upper values clamp to the largest canonical tier, Titanic. The subtitle's lowest target clamps to Micro. No intermediate or custom primitive sizes are created.

### Reversibility and isolation

- At Standard composition size, the original Medium subtitle and Supreme checkbox are restored exactly.
- Standard → Supreme → Standard and Standard → Compact → Standard must return to those exact original assignments.
- Every global tier transition recalculates from the Medium and Supreme origins, never from a previously resolved tier.
- The fixed 20px spectrum tag remains fixed while the other children scale according to their policies.
- The composition's proportional policy is opt-in and does not change legacy base-tier inference or offset behavior in other compositions.
- The composition's title/add-task controls continue to follow the selected composition tier.

## Verification

Verify all eight composition tiers using the expected mapping table above. Check subtitle input height, checkbox dimensions, row/checkbox alignment, progress behavior, dynamic task creation, and preservation of the fixed spectrum-tag exception. Inspect actual rendered desktop and mobile output; source-level resolver tests alone do not certify visual correctness.
