# Optional third-party Agent Skills checkout

This directory is intentionally not a Git submodule and is not required by Studio Controls. The integration metadata and compatibility policy live in `docs/agent-skills/`.

When the creator or user explicitly enables the integration (an agent may not enable it on its own) and wants local skill files, clone the source at the reviewed, pinned revision:

```sh
git clone https://github.com/mblode/agent-skills.git optional/agent-skills-upstream
git -C optional/agent-skills-upstream checkout a9b041ecba47e8ee8aef5e65697a38f999d80b85
```

Do not run this unless the active mode permits it. The checkout is isolated from native skills and may be removed at any time. Do not commit local modifications or upstream content into the native Intelligence skill directory. Review the upstream MIT license and every selected skill's scripts/references before use.

A missing checkout is normal when mode is `disabled`, `catalog-only`, or when the user prefers remote/manual inspection. Native Studio Controls workflows must continue to work.
