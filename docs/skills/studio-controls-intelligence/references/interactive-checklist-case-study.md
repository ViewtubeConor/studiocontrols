# Interactive Checklist Composition — Intelligence Case Study

**Composition-system contract:** Composition Design, Size-Tier Scaling & Ratio System. This case study documents the current implementation and remains aligned with the source-specific composition contract.

## Canonical implementation map

- interactive-checklist.js — composition DOM, task creation, priority assignment, and progress state
- interactive-checklist.css — composition-owned layout
- interactive-checklist-sizing.js — opt-in proportional resolver for the subtitle
- app.js — StudioInputPrimitive factory and shared size metrics
- binary-controls.js — StudioXCheckbox
- spectrum-tags.js — StudioSpectrumTag factory and alphabetical spectrum identity

The subtitle must be created through StudioInputPrimitive.create. It is a single-line Text Input. Do not construct a raw textarea, reuse Text Area typography, or use Text Box styling.

## Composition anatomy

| Part | Canonical source | Standard reference assignment |
|---|---|---:|
| Module and header rails | Shared Studio module and rail elements | Standard · 44px |
| Task X-checkbox | StudioXCheckbox | **Standard · 44px** |
| Task title | Canonical split-right Text Input | Standard · 44px |
| Optional subtitle | StudioInputPrimitive Text Input | **Medium · 36px** |
| Priority badge | StudioSpectrumTag | Fixed 20px |
| Completion indicator | Checklist-specific progress element | 32px source height |

Starter and dynamically added task rows share one makeRow path. Each X-checkbox is created at Standard and carries Standard origin plus follow-base metadata. This guarantees matching checkbox geometry for every task.

## Priority behavior

The authoring dropdown uses the shared Studio dropdown trigger, listbox, option, keyboard, and dismissal behavior. Its options are None, High, Medium, Today, Urgent, and Neutral.

The selected option is read when a valid task is added:
- None produces no badge.
- A named priority produces the corresponding uppercase StudioSpectrumTag using the existing 20px tag factory and the same value as its spectrum key.
- A successful add resets the dropdown to None.
- Empty task titles do not create rows or reset the selection.
- Existing task badges and completion states are not rewritten.

## Eight-tier sizing

The composition reference is permanently Standard (44px). The checkbox is Standard-origin and follow-base, so its resolved tier is identical to the selected composition tier:

| Composition | Checkbox |
|---|---|
| Titanic | Titanic |
| Macro | Macro |
| Supreme | Supreme |
| Standard | Standard |
| Medium | Medium |
| Compact | Compact |
| Mini | Mini |
| Micro | Micro |

The subtitle remains Medium-origin and proportional. Its resolved tiers remain:
- Titanic → Macro
- Macro → Supreme
- Supreme → Standard
- Standard → Medium
- Medium → Compact
- Compact → Mini
- Mini → Mini
- Micro → Micro

Resolution always starts from immutable origins, never the previously resolved tier. Composition-owned row spacing, copy typography, and progress geometry remain governed by the Standard composition reference. Spectrum tags remain a fixed 20px exception.

## Verification

Run focused checklist and sizing tests, then the full repository suite. Inspect desktop and narrow/mobile output. Verify checkbox alignment at all eight tiers, subtitle parity with the canonical Text Input, all priority options, None behavior, selector reset, preservation of existing tasks, and progress updates.
