# Studio Controls Intelligence — Integration Note

**Date:** 2027-01-01  
**Change:** Integrate generative design algorithms and creative-freedom policy

## What was added

New reference:

`references/generative-design-and-creative-freedom.md`

## Effect on agents

During **exploration and design** tasks:

- System DNA, neo-brutalist conventions, split-rail math, and related rules are treated as **soft material**, not hard restraints.
- Agents may (and when useful, should) stretch, break, or reinvent those rules within a deliberate break budget (~1–60% per concept).
- The **12-color palette** remains the primary hard color boundary; tints, shades, transparency, and effects are encouraged.
- **Functional expression** (making purpose and power obvious through pure visual design) is the primary success criterion for exploratory concepts.
- Generative methods (parametric, evolutionary, quality-diversity, constraint-based, LLM+render loops, hybrids) are first-class tools.
- Production promotion remains fully gated; radical exploration stays PROVISIONAL until explicitly selected.

## Authority placement

- Class: Flexible rule + creative prompt.
- Does **not** override explicit user instructions or protected production contracts.
- Extends `system-dna-and-creative-moves.md` and `variance-protocol.md`; does not replace the Global Source of Truth or `tokens.css` for implementation.

## Suggested SKILL.md touchpoints

In the “Design-system foundation and creative intelligence” section, add a pointer:

> For open-ended exploration, functional-expression-first design, and controlled DNA-breaking, load `references/generative-design-and-creative-freedom.md`. Creative process must not be restrained by system conventions; use generative algorithms and deliberate break budgets when they improve clarity and power.

In the creative dial / variance guidance, note that generative search can target any dial × variance cell and that break budget is an explicit, recordable gene.

## Migration

No existing production contracts are changed by this addition. It only expands the exploration toolkit and clarifies that agents should not refuse stronger concepts solely for bending DNA.
