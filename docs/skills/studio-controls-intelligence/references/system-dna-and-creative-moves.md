# System DNA and Creative Moves

## DNA is a substrate, not a template

System DNA identifies the characteristics that make a design belong to Studio Controls. It should create coherence without forcing every component into identical anatomy.

For production decisions, use the current local tokens.css, component code, styles and tests. Use upstream ViewTube source only as donor evidence and verify its current default branch. The summary in global-defaults.md records known local values and unresolved discrepancies.

## DNA card

Before exploring an existing component, capture:
- Component and source/export.
- Function: the job in one verb phrase.
- Purpose: why the UI needs it.
- Data contract: inputs, outputs, events, defaults and constraints.
- Anatomy: shell, faces, rails, labels, icons and ownership.
- States: rest, hover, active, focus, disabled, selected, error, open/closed.
- Tier support: supported, designed, untested, unsupported or unknown.
- Accessibility: role, accessible name, keyboard model, focus order and announcements.
- Pair behavior and selected-state semantics.
- Must-preserve characteristics.
- Free-to-change characteristics.
- Unknowns and evidence required.

Do not guess unknown API, state, tier, or accessibility behavior.

## Creative dial

| Dial | Mode | Use |
|---|---|---|
| S0 | Faithful | Reuse confirmed parts; change only composition, pair or supported tier choices |
| S1 | Bold | Explore new anatomy, value encoding, compositions and supported extensions |
| S2 | Wild | Explore unusual metaphors, hybrid families and convention-breaking compositions; label provisional ideas |

Default to S1 for open-ended variant requests unless wording clearly indicates production-faithful or radical exploration. Infer and state the dial; do not interrogate the user for preferences already clear from the task.

## Creative Moves process

A move is one deliberate transformation applied to a component or composition. A variant normally uses a lead move plus one to three support moves (two to four total). Moves are prompts, not obligations.

1. Build the DNA card.
2. Scan current building blocks and name the actual gap.
3. Select a spread of moves from different categories.
4. Give each variant a distinct lead move and a character/purpose.
5. Generate a Close / Mid / Far distance spread.
6. Test that each variant preserves the required function and data contract.
7. Run the distinctness check before rendering.
8. Identify the strongest practical concept and the bravest concept.
9. State what would break each and how it could be productionized.

The legacy move IDs are preserved in creative-moves-catalog.md. Retain IDs when referring to those moves. New moves receive the next free ID in their category, a dial tag, a concise description, and a “Watch” failure mode.

## Distance ladder

| Distance | Preserve | Explore | Test |
|---|---|---|---|
| Close / Tune | Anatomy, function and interaction contract | Pair, rail placement, tier composition, small value changes | Does it remain the same silhouette and use? |
| Mid / Remix | Function and data contract | Anatomy, value encoding, hierarchy and interaction details | Is the silhouette meaningfully different but behavior recognizable? |
| Far / Reinvent | Function, purpose and data contract | Metaphor, anatomy and interaction model | Does a different visual metaphor still solve the same job? |

For a typical six-concept spread, use two Close, two Mid and two Far. If the user asks for very unique concepts, bias toward Far and add a Wild Card. These are defaults, not mandatory counts.

## Distinctness check

Compare each pair of concepts across:
1. Anatomy.
2. Value encoding.
3. Interaction metaphor.
4. Pair and tier strategy.

Concepts should differ on at least two axes. Avoid six cosmetic cousins. Include at least one simplifying/reducing concept when it makes sense, not only additive designs.

## Function-preservation check

Can a user perform every required task with the same inputs and outputs? Does the keyboard and assistive-technology contract remain valid? If the data contract changes, label it as a different component or explicitly identify the requested contract change.

## Output per concept

Name, distance, lead/support moves, source parts reused, new elements, contract, tier support, accessibility, variance level, production status, and what would break it. Do not claim repo/browser verification for a concept-only specimen.
