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
| Task subtitle | `StudioTextInput` | Compact · 28px |
| Spectrum badge | `StudioSpectrumTag` | 20px source exception |
| Task label typography | Inter, weight 1000 | 14.8px / .95 line-height |
| Task description typography | Inter, weight 500 | 12px / 1.2 line-height |
| Completion bar | Checklist-specific progress indicator | 32px high, 2px border, 6px radius |

The upstream checklist's original header uses `split="left"` with a ListChecks icon. The standalone catalog adaptation uses the requested double-split header while retaining the canonical shared split-shell rails and dividers. The standalone checklist's intended reference design uses a Supreme X-checkbox (60px); this supersedes the earlier Standard checkbox setting in this document and the previous specimen implementation.

The progress bar is a distinct element in the Elements group and is reused by the composition. It is not the existing `StudioProgressBar` number-control family member: the checklist bar has a full-width secondary-color completion fill and a centered `COMPLETION N%` label. Its background is secondary mixed at 16% with white; the fill is full secondary; the fill transition is 180ms ease-out.

The composition's checkbox state drives both the visible fill and the accessible progressbar value. The add-task action creates a new row with a Supreme-origin checkbox and accepts an optional Compact-origin subtitle. Spectrum badge vocabulary is limited to HIGH, MEDIUM, TODAY, URGENT and NEUTRAL when used as task-priority tones.

## Eight-tier composition sizing

Interactive Checklist is explicitly registered as a composition with a permanent Standard reference tier. Its composition tier is always the tier selected in the global size control; it is never inferred from the largest or most common child.

- Standard-origin structural elements, module, header, task title input, add-task input and add button follow the selected composition tier.
- The Supreme-origin checkbox and Compact-origin subtitle preserve their original height ratios against the Standard 44px reference. The resolver chooses the nearest of the eight canonical tiers using logarithmic proportional error and the relevant component-family metric.
- At Supreme composition size, the Compact subtitle resolves to Medium (36px), and the Supreme checkbox resolves to Macro (76px).
- At Standard composition size, the original Compact subtitle and Supreme checkbox are restored exactly.
- The resolver always starts from the recorded origin tier, so repeated global size changes cannot accumulate rounding or tier drift.
- Composition-owned row typography, spacing, and completion-indicator dimensions scale from the Standard composition reference according to their declared ownership and metrics. Spectrum tags remain a 20px source-defined exception.
- Every child tier remains one of Titanic, Macro, Supreme, Standard, Medium, Compact, Mini, or Micro. No intermediate primitive tiers are introduced.

The composition's proportional policy is opt-in and does not change the legacy base-tier inference or offset behavior of other compositions.

## Verification

Verify all eight composition tiers, including Standard → Supreme → Standard and Standard → Compact → Standard reversibility. Check the resolved checkbox and subtitle tiers, row/checkbox alignment, progress behavior, dynamic task creation, and preservation of the fixed spectrum-tag exception. Inspect actual rendered desktop and mobile output; source-level resolver tests alone do not certify visual correctness.
