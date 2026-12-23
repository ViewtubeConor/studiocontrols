# Standalone HTML Laboratory

## Purpose

Standalone HTML is the independent design and interaction laboratory for Studio Controls. Use it when a rendered comparison, interactive behavior or responsive experiment will materially improve a decision. Do not create a prototype for a text-only explanation or a tiny change that can be verified more directly.

## Modes

- **Faithful mode:** reproduce current local DNA and existing contracts accurately.
- **Exploration mode:** use DNA as a starting point and intentionally vary selected dimensions under the Variance Protocol.

State which mode is used. A prototype may combine faithful and exploratory sections if their boundaries are clear.

## File requirements

- Each concept must be self-contained or clearly identify local assets.
- Prefer no external dependencies; do not add runtime dependencies to the repository for a prototype.
- Scope CSS to the concept root. Avoid global selectors that leak into neighboring concepts.
- Use current palette and tier values in faithful mode.
- Label illustrative, guessed, unsupported or provisional values.
- Use semantic native controls where appropriate.
- Implement actual interaction for behavior being evaluated.
- Include accessible names, keyboard paths, visible focus and reduced-motion handling where applicable.
- Test narrow mobile and desktop layouts; do not assume a desktop layout merely shrunk will work.
- Keep production source and prototype source separate.

## Multi-concept structure

For larger explorations, use:

    experiments/<experiment-name>/
      README.md
      index.html
      concepts/
        concept-01.html
        concept-02.html
      assets/
      comparison/
      decisions/
        design-decisions.md

For a small task, one HTML file with clearly separated concepts is sufficient. Do not create folders just to satisfy a template.

## Interactive prototype checklist

Test the interactions the concept claims to demonstrate:
- Selection and deselection.
- Open/close and outside dismissal.
- Keyboard navigation and activation.
- Focus and disabled states.
- Value boundaries and invalid input.
- Responsive overflow and touch usability.
- Reduced-motion behavior.
- Long labels and empty states.

Do not add inert controls that look functional. Mark nonfunctional elements as illustrative.

## Comparison and handoff

For each concept record its name and thesis, DNA preserved, variance level and changed dimensions, main interaction and tested states, desktop/mobile findings, distinctness, strengths and failure cases, best practical and bravest options, production path, and unresolved questions.

A rendered HTML file is a specimen, not a production component or proof of browser parity. Provide the exact generated artifact when available; never invent a file link.
