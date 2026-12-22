# Number Controls Family

## Design authority

The Number Controls family is the numeric counterpart to the confirmed Word Toggle family. It must preserve the existing Studio Controls visual contract rather than introduce a new visual language.

The implementation follows the geometry and state rules in:
- `word-toggles.js` — shared rail construction, word-control layouts and focus interaction.
- `studio-controls.css` — word toggle, split rail, double-side and chevron styling.
- `tokens.css` — the five global size tiers and shared geometry tokens.
- `docs/shared-word-toggle-and-bar-toggle.md` — documented rail, focus, color and motion contract.

## Included controls

1. **Left Side Number Counter** — stacked up/down rail on the left.
2. **Right Side Number Counter** — stacked up/down rail on the right.
3. **Arrow Number Counter** — horizontal left/right rails around a numeric value.
4. **Double Side Number Counter** — two independent numeric side controls; V1 retains the center divider and V2 omits it. Supports the existing right-side appearance options.
5. **Labeled Double Side Number Counter** — the same two independent side controls with a centered two-line label.

## Numeric behavior contract

- Values are finite numbers clamped to configurable `min` and `max`.
- The increment/decrement amount is configurable through `step`.
- Display precision is inferred from the bounds and step unless explicitly supplied; explicit precision is clamped to 0–8 decimal places.
- Lower and upper actions disable at their respective bounds.
- Keyboard arrows adjust by one step; Home and End move to the configured minimum and maximum.
- Press-and-hold starts repeating after 350ms and repeats every 100ms. Pointer release, cancellation, leave or lost capture stops repeat.
- Each actual change emits a bubbling `numberchange` event with current value, previous value and numeric configuration.
- Programmatic `setValue` clamps a finite number and returns false for non-numeric input.

## Visual contract

- Reuse the exact five global tiers: supreme, standard, compact, mini and micro.
- Use the global `--sc-split-rail-track` for divider-inclusive rail geometry; never substitute the visible-face token.
- Horizontal chevrons retain the existing 82%-of-tier sizing and 2.5 stroke. Stacked chevrons retain 41%-of-tier sizing and 5 stroke.
- Use the same primary/secondary pair, square rail, border, radius, typography, focus outline, 500ms focus transition, press pop and hold pulse as Word Toggle.
- Double-side counters retain the same divider and right-appearance model as Double Side Toggle.
- Reduced-motion settings disable counter transitions and animations.
- Do not change existing Word Toggle, Bar Toggle, binary-control or direct-primitive designs to accommodate this family.

## Acceptance criteria

- All five specimens render in the Number Controls section.
- All five size tiers and active palette pairs apply without local overrides.
- Numeric bounds, step, precision, keyboard, disabled and repeat behavior are covered by tests.
- Split rail and double-side geometry use the existing global tokens and shared styles.
- Existing suite remains green.
- Desktop and mobile screenshots are reviewed before claiming visual parity; source tests alone do not establish pixel parity.
