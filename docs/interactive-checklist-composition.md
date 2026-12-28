# Interactive Checklist Composition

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
| Task checkbox | Production `StudioXCheckbox` | Standard · 44px |
| Task title | `StudioSplitRightTextInput` | Standard · 44px |
| Task subtitle | `StudioTextInput` | Compact · 28px |
| Spectrum badge | `StudioSpectrumTag` | 20px source exception |
| Task label typography | Inter, weight 1000 | 14.8px / .95 line-height |
| Task description typography | Inter, weight 500 | 12px / 1.2 line-height |
| Completion bar | Checklist-specific progress indicator | 32px high, 2px border, 6px radius |

The upstream checklist's original header uses `split="left"` with a ListChecks icon. The standalone catalog adaptation uses the requested double-split header while retaining the canonical shared split-shell rails and dividers. The checkbox remains Standard: the source explicitly passes `sizeVariant="standard"` and the row's checkbox column resolves to the 44px Studio control height.

The progress bar is a distinct element in the Elements group and is reused by the composition. It is not the existing `StudioProgressBar` number-control family member: the checklist bar has a full-width secondary-color completion fill and a centered `COMPLETION N%` label. Its background is secondary mixed at 16% with white; the fill is full secondary; the fill transition is 180ms ease-out.

The composition's checkbox state drives both the visible fill and the accessible progressbar value. The add-task action creates a new Standard row and accepts an optional Compact subtitle. Spectrum badge vocabulary is limited to HIGH, MEDIUM, TODAY, URGENT and NEUTRAL when used as task-priority tones.

All control widths remain full-row unless a source-defined exception applies. Header and checkbox geometry inherit the global Standard tier tokens; the subtitle field explicitly inherits Compact tokens. The progress bar's 32px height is the source-defined checklist-specific element size, not a new global tier.
