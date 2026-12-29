# Number Controls — Reference HTML

This domain preserves standalone HTML specimens for numeric controls and counter compositions.

## Reset counter layouts

- `reset-counter-layouts.html` — six interactive section arrangements:
  - Double-sided: `X L T R` and `L T R X`.
  - Side counter: `X U T`, `X T U`, `U T X`, and `T U X`.

**Primitive ownership**
- X — `StudioRailElements.createResetButton()`.
- L/R/U — `StudioChevronButtons.createRail()` with canonical left, right, up and down directions.
- T — the existing `.sc-number-face` value Element.

**Status:** reference specimen, not proof of production parity. Production implementation and automated tests are maintained in `number-controls.js`, `studio-controls.css`, and `tests/number-control-reset-variants.test.mjs`. Added on 2026-12-29 in PR #394.
