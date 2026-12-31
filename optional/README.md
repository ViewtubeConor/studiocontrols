# Optional third-party Agent Skills checkout

This directory contains the optional upstream Agent Skills collection as a pinned Git submodule at `optional/agent-skills-upstream/`.

- Upstream: https://github.com/mblode/agent-skills
- Pinned commit: `a9b041ecba47e8ee8aef5e65697a38f999d80b85`
- License: MIT; retain the upstream `LICENSE.md` and attribution.
- Skill entrypoints: `optional/agent-skills-upstream/skills/<skill-name>/SKILL.md`

## Checkout behavior

The gitlink and `.gitmodules` declaration are present in the repository, but Git does not populate submodule working trees unless initialized. If the active integration mode permits local use, initialize only this submodule:

```sh
git submodule update --init -- optional/agent-skills-upstream
```

To leave it absent or remove its working tree while preserving the repository integration metadata:

```sh
git submodule deinit -f -- optional/agent-skills-upstream
```

Do not use the upstream README's global `npx skills add -g` installation command for Studio Controls. It changes agent-wide skill availability and defeats the isolation guarantee. Read selected skills directly from this isolated checkout; do not copy them into native skill directories or execute their scripts automatically.

The checkout is optional. A missing submodule working tree is normal when mode is `disabled`, `catalog-only`, or when the user prefers not to load third-party content. Native Studio Controls workflows must continue to work.
