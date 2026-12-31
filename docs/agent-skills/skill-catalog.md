# External Agent Skills Catalogue

This catalogue reflects the upstream README at pinned commit `a9b041ecba47e8ee8aef5e65697a38f999d80b85`. Descriptions are concise routing summaries, not a replacement for reviewing each full skill.

**Use rule:** All entries are opt-in. The default mode is disabled. Native Studio Controls references take precedence.

| Upstream skill | Suggested Studio Controls use | Integration treatment |
|---|---|---|
| `codebase-architecture` | Repository structure and architecture reviews | Adapt to existing source ownership; never reorganize by default |
| `agent-ready-repo` | Agent guardrails, verification and repository readiness | Audit first; preserve current workflow and no-runtime-dependency constraints |
| `scaffold-nextjs` | Only if a separately approved Next.js project is introduced | Normally out of scope for this standalone library |
| `scaffold-cli` | Only for an explicitly approved CLI subproject | Do not add a CLI/build system as a side effect |
| `multi-tenant-architecture` | Multi-tenant architecture research | Normally irrelevant to this repository |
| `product-design` | Product/task definition before implementation | Complement native DNA card and design classification |
| `ui-design` | Visual direction, design-system extraction and UI audit | Native Global Source of Truth and tokens remain authoritative |
| `ui-verification` | Browser probes and visual regression exploration | Complement, never replace, Studio verification gates |
| `app-verification` | Verification harness/doctor/feature map proposals | Requires explicit scope review; no unsolicited harness migration |
| `ui-animation` | Motion design and animation review | Respect native interaction and reduced-motion contracts |
| `presentation-creator` | Presentations and design reviews | Optional authoring aid |
| `narrative` | Story structure for presentations or explanatory artifacts | Optional writing aid |
| `eli5` | Clear explanations and handoffs | Preserve exact Studio terminology |
| `ghostwriter` | Drafting documentation, PRs and communications | Human review; do not overwrite canonical technical facts |
| `ax-audit` | Agentic workflow accessibility and escape-hatch review | Apply only to agent-facing experiences, not as a substitute for UI accessibility |
| `dx-audit` | Developer experience and package/API review | Scope to actual package/API surfaces |
| `agent-ready-site` | Public docs/site agent discoverability | Only for an explicit public-site task |
| `typography-audit` | Typography consistency review | Must defer to canonical Inter/formatting/tier rules |
| `seo` | SEO/AEO/GEO content work | Usually outside component-library engineering |
| `test-audit` | Explicit test-suite pruning campaign | Never prune tests as routine cleanup; preserve coverage and regression intent |
| `planning` | Evidence-based implementation plans | Complement native task routing and acceptance criteria |
| `tidy` | Diff/PR review and simplification | Report-only first; never apply broad changes without approval |
| `pr-creator` | PR drafting | Follow repository branch/base and PR conventions |
| `pr-babysitter` | Monitoring and responding to an open PR | No merge/close/retarget/rewrite without explicit authorization |
| `autoship` | Release automation | Not applicable unless an approved publishable package exists |
| `ci-speedup` | CI pipeline analysis | Diagnose first; do not install merge/revert automation without approval |
| `chat-history` | Recovering prior decisions from available local conversation archives | Do not imply access to ChatGPT history unless the environment provides it |
| `agents-md` | Cross-agent instruction-file audit | Native `AGENTS.md` remains canonical; no generated competing instruction wrappers |
| `agent-skills-creator` | Creating/auditing optional skills | New native skills must follow Studio Controls authority and validation contracts |
| `save-md` | Persisting a named source note | Use repository docs only when requested and correctly indexed |

## Selection guidance

High-value candidates for optional selective use are `product-design`, `ui-design`, `ui-verification`, `typography-audit`, `planning`, `tidy`, `agent-ready-repo`, `codebase-architecture`, `agent-skills-creator`, and `agents-md`. This is a recommendation, not an enablement list.

Avoid loading skills merely because their category matches. Load only when their unique method materially improves the requested task.
