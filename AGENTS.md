# Agent instructions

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
