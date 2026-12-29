# Interactive Checklist Composition

**Composition-system contract:** Studio Controls Composition Design, Size-Tier Scaling & Ratio System.

This document records the source-specific anatomy and implementation contract. The global composition specification governs reference blueprints, scaling, ownership, exceptions, and resolver behavior.

The standalone library port is sourced from the ViewTube production implementation:
- src/studio-ui/primitives/StudioInteractiveChecklist.tsx
- src/styles/studio-interactive-checklist.css
- src/studio-ui/primitives/StudioControls.tsx for shared module, X-checkbox, split-right task input, and Text Input primitives
- src/styles/studio-control-entry.css and src/styles/studio-control-system.css for canonical tokens and split geometry

## Composition anatomy and sizing

| Part | Source primitive / behavior | Tier or size |
|---|---|---:|
| Outer top split module | StudioTopSplitModule | Standard · 44px |
| Header rails | Shared square split rails; standalone adaptation uses double split | Standard · 44px |
| Task checkbox | Production StudioXCheckbox | **Standard · 44px** |
| Task title | StudioSplitRightTextInput | Standard · 44px |
| Task subtitle | StudioInputPrimitive Text Input | **Medium · 36px** |
| Spectrum badge | StudioSpectrumTag | 20px source exception |
| Task label typography | Inter, weight 1000 | 14.8px / .95 line-height |
| Task description typography | Inter, weight 500 | 12px / 1.2 line-height |
| Completion bar | Checklist-specific progress indicator | 32px high, 2px border, 6px radius |

The upstream checklist uses a left split header. The standalone catalog adaptation uses the requested double-split header while retaining canonical shared split-shell rails and dividers.

The task checkbox is Standard-origin (44px), matching the composition reference tier. Every row, including dynamically added rows, uses the same StudioXCheckbox factory and follow-base scaling metadata. The checkbox therefore matches the selected composition tier at every global size.

The subtitle is created with StudioInputPrimitive.create. It is a pure single-line Text Input, not a Text Area or Text Box. It remains Medium-origin (36px) and preserves its proportional sizing policy.

The add-task authoring area includes a priority dropdown with None, High, Medium, Today, Urgent, and Neutral. A selected priority creates the matching 20px StudioSpectrumTag. None creates no badge. After a successful add, the selector resets to None; existing task badges and checked states remain unchanged.

The progress bar is a distinct element in the Elements group and is reused by the composition. It is not the StudioProgressBar number-control family member: it uses a full-width secondary-color completion fill and centered COMPLETION N% label. Its background is secondary mixed at 16% with white; fill is full secondary; transition is 180ms ease-out.

The first checklist row has an additional 8px top inset at the Standard reference size, scaled by the composition ratio. Checkbox state drives both the visible fill and accessible progressbar value.

## Eight-tier composition sizing

Interactive Checklist has a permanent Standard reference tier (44px). Its composition tier always follows the global size selection and is never inferred from its children.

At the Standard reference size:
- Standard-origin structural elements, module, header, task title, add-task input, add button, and priority dropdown follow the selected composition tier.
- The subtitle starts at Medium (36px) and preserves its original ratio against the Standard 44px reference.
- The checkbox starts at Standard (44px) and follows the selected composition tier directly.
- Spectrum tags remain a fixed 20px source-defined exception.
- Composition-owned row spacing, padding, typography, and progress-indicator dimensions scale from the Standard reference.

### Resolved child tiers at every global size

The subtitle is calculated from its original Medium (36px) tier. The Standard-origin checkbox follows the selected composition tier directly.

| Selected composition tier | Subtitle target | Subtitle tier | Checkbox size | Checkbox tier |
|---|---:|---|---:|---|
| Titanic · 92px | 75.27px | Macro · 76px | 92px | Titanic · 92px |
| Macro · 76px | 62.18px | Supreme · 60px | 76px | Macro · 76px |
| Supreme · 60px | 49.09px | Standard · 44px | 60px | Supreme · 60px |
| Standard · 44px | 36px | Medium · 36px | 44px | Standard · 44px |
| Medium · 36px | 29.45px | Compact · 28px | 36px | Medium · 36px |
| Compact · 28px | 22.91px | Mini · 20px | 28px | Compact · 28px |
| Mini · 20px | 16.36px | Mini · 20px | 20px | Mini · 20px |
| Micro · 12px | 9.82px | Micro · 12px (clamped) | 12px | Micro · 12px |

The subtitle's lowest target clamps to Micro. The checkbox always resolves to the selected canonical composition tier. No intermediate or custom primitive sizes are created.

### Reversibility and isolation

- At Standard composition size, the Medium subtitle and Standard checkbox are restored exactly.
- Standard → Supreme → Standard and Standard → Compact → Standard return to the same original assignments.
- Subtitle resolution always starts from its immutable Medium origin, never the last resolved value.
- The checkbox uses follow-base behavior and always matches the selected composition tier.
- The fixed 20px Spectrum Tag exception remains unchanged.
- The proportional subtitle policy is opt-in and does not change legacy sizing behavior in other compositions.

## Verification

Verify all eight tiers. Check subtitle input height and single-line behavior, checkbox dimensions and row alignment, all six priority choices, None behavior, selector reset, existing badge preservation, dynamic task creation, progress updates, and the fixed Spectrum Tag exception. Inspect desktop and mobile rendering; source-level tests alone do not certify visual correctness.
