# Global defaults and design-system contract

**Local source authority:** tokens.css plus the active implementation and tests.  
**Upstream donor:** ViewtubeConor/Viewtube; consult its current default branch when parity or provenance matters.  
**Rule:** This is a navigational summary. The current target-branch source wins; update this reference when ownership or values change.

## Shared tokens observed in tokens.css

| Concern | Current local definition |
|---|---|
| Font family | Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif |
| Font weight | 1000 |
| Text case | uppercase |
| Letter spacing | 0 |
| Line height | 1 |
| Primary | --pair-a, fallback #36e0f6 |
| Secondary | --pair-b, fallback #ff7f6b |
| Border | #000 |
| Face | Primary |
| Body | White |
| Accent tone | #ffda47 |
| Internal gap | 0 |
| External spacing unit | 4px |
| Rail face size | Control height minus two border strokes |
| Split rail track | Rail face plus one stroke |
| Focus ratio | .65 |
| Focus offset | 0 |
| Focus fade | 500ms |
| Focus hold | 1500ms |
| Resting field fill | 50% white / 50% primary |
| Focused field fill | 70% white / 30% primary |

These values are transcribed from the inspected local token file, not asserted as timeless. Verify the current branch before editing.

## Five named global tiers

The README identifies five global tiers. Their current token values are:

| Tier | Height | Stroke | Radius | Font | Text stroke | Icon stroke | Focus |
|---|---:|---:|---:|---:|---:|---:|---:|
| Micro | 12px | 1px | 2px | 10px | .4px | 1.5 | .65px |
| Mini | 20px | 1.5px | 3px | 17.5px | .4px | 1.6 | .975px |
| Compact | 28px | 2px | 4px | 24px | .5px | 2 | 1.3px |
| Standard | 44px | 3px | 6px | 38px | 1px | 1.9 | 1.95px |
| Supreme | 60px | 3px | 6px | 52px | 1px | 1.9 | 1.95px |

## Unresolved tier inventory mismatch

Current tokens.css additionally declares Medium (36px), Macro (76px), and Titanic (92px), and index.html exposes all eight values in its global size selector. README and rebuild docs describe five global tiers.

This is a documented mismatch, not permission to guess. Until the user or a current source contract resolves it:
- Treat the five README tiers as the named global design contract.
- Treat Medium, Macro, and Titanic as present implementation values with unverified governance status.
- Do not delete, promote, rename, or normalize these extra values as unrelated cleanup.
- Include the discrepancy in impact analysis when touching global sizing or the selector.

## Palette

The local 12-stop palette in app.js and index.html is:
Rose #FA618A, Coral #FF7F6B, Orange #FFA85C, Yellow #FFDA47, Lime #C0F240, Green #3FEE56, Teal #4EE4BE, Cyan #36E0F6, Royal #528FFA, Purple #A467F4, Magenta #F55EFC, Pink #FF7AC8.

Shared primary/secondary roles are --pair-a and --pair-b. Do not invent palette stops or duplicate the palette in another production source. If a family needs spectrum identity independent of the active pair, use its documented resolver/exception rather than redefining global pair semantics.

## Shared geometry and state principles

- Split rails are square relative to the control's inner height; the rail track includes its divider.
- Split sections are flush; internal gap is zero.
- External spacing uses the shared 4px unit where applicable.
- Reuse shared shell geometry only when the contract is genuinely the same.
- Resting/focus field behavior is defined by the current token and stylesheet contract; do not copy a different upstream snapshot without checking local implementation.
- Preserve current interaction, keyboard, ARIA, reduced-motion, focus and responsive behavior unless the task explicitly changes it.

## Named family exception

StudioSpectrumTag is a Vault-specific geometry exception, not a sixth global tier. Its documented 16px default and 20px expanded forms live in docs/studio-spectrum-tag-system.md. Do not force it into the five-tier ladder or use its values as global control defaults.

## Updating defaults

1. Change the canonical local token/source first.
2. Update consumers through existing import/inheritance paths.
3. Update tests that assert the contract; never weaken them to hide a mismatch.
4. Update this reference and README if the public contract changes.
5. Audit consumers and run relevant tests.
