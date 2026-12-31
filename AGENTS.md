# Agent instructions

## Required Studio Controls operating route

For any task that creates, edits, designs, audits, repairs, or reorganizes a Studio Controls primitive, Element, Compound, component, family, module, composition, tool, token, or reference specimen:

1. Read this file and `docs/skills/studio-controls-intelligence/SKILL.md`.
2. Follow `docs/skills/studio-controls-intelligence/references/agent-operating-manual.md` for the end-to-end working sequence.
3. Use `docs/STUDIO_CONTROLS_GLOBAL_SOURCE_OF_TRUTH.md` as the single normative authority for global design rules, settings, exceptions, taxonomy and import/load-graph rules; use `docs/skills/studio-controls-intelligence/references/global-defaults.md` as its navigation router and `tokens.css` as the executable token authority.
4. Use `docs/studio-controls-authoring-guide.md` for repository workflow.
5. Classify the design with `docs/skills/studio-controls-intelligence/references/design-classification-decision-tree.md`.
6. Load only the relevant specialist references, but always consult the canonical owner for every property or behavior being changed.
7. Use `docs/skills/studio-controls-intelligence/references/verification-gates.md` to select and report evidence.

The operating manual routes work; it does not replace the Global Source of Truth, executable source files, or specialist contracts. If authoritative sources conflict, stop the affected change and report the exact conflict rather than guessing or adding an override.


## Optional external Agent Skills

The third-party Agent Skills integration is optional and disabled by default. Do not load or invoke it unless the task/user/creator explicitly selects an allowed mode in `docs/agent-skills/agent-skills.config.json`. When enabled, follow `docs/skills/studio-controls-intelligence/references/external-agent-skills-bridge.md`; native Studio Controls instructions, canonical sources, and verification gates always take precedence. The native workflow must remain fully usable when the integration is absent or disabled.

## Studio Controls HTML reference artifacts

Whenever you create, redesign, reconstruct, or materially revise an HTML page or UI specimen using the Studio Controls visual system, preserve the standalone HTML artifact in this repository in addition to any production implementation.

### Required destination
- Save the HTML file under `reference-html/<domain>/`.
- For Vault work, use `reference-html/vault/`.
- Use a descriptive, stable, lowercase kebab-case filename. Do not overwrite an earlier iteration; add a version/date suffix when a distinct iteration must be retained.
- Keep each prototype self-contained and directly openable in a browser. Inline its CSS and JavaScript where practical; do not make the reference depend on a dev server, application runtime, private API, or unavailable local assets.
- Include a short HTML comment near the top recording the design purpose, source/issue/PR when known, creation or revision date, and whether the page is exploratory, approved, or superseded.

### Required handoff
- Update `reference-html/README.md` and the relevant domain index whenever an HTML artifact is added, renamed, or superseded.
- Preserve earlier source specimens when they explain design evolution or contain behavior not yet represented in production. Do not delete or silently replace reference artifacts during cleanup.
- Keep production components and reference HTML clearly separated. A saved prototype is evidence/reference material, not proof that the production implementation is complete.
- Before closing a task or PR, verify that every newly created or materially redesigned HTML page is committed and linked from the index. Mention its repository path in the handoff.
- If an upstream HTML file is unavailable, do not fabricate a substitute or claim it was imported. Record its exact known filename, source location, and retrieval blocker in the index/task notes.

These requirements apply to all agents and contributors, including future Studio Controls-style redesigns performed by coding agents.
