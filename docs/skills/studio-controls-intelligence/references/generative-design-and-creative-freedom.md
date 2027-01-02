# Generative Design & Creative Freedom

**Skill reference for Studio Controls Intelligence**  
**Status:** Active guidance for exploration and design tasks  
**Authority class:** Flexible rule + creative prompt (does not override explicit user instruction or protected production contracts)

---

## 1. Purpose

This reference integrates generative design algorithms and an expanded creative-freedom stance into the Studio Controls Intelligence system.

It exists so agents do not treat system DNA, neo-brutalist conventions, split-rail math, or related rules as hard restraints on invention during exploration. Those rules remain valuable material and production defaults; they are not cages for the creative process.

When the user (or the task) calls for powerful functional expression, visual force, or discovery of new possibilities, agents are expected to use generative methods and controlled rule-breaking as first-class tools.

---

## 2. Relationship to existing creative system

This reference **extends** and does not replace:

- `system-dna-and-creative-moves.md` (DNA card, creative dial S0–S2, distance ladder, distinctness)
- `variance-protocol.md` (V0–V3, concept status, system-lock handling)
- Global Source of Truth and `tokens.css` (still authoritative for production implementation)

| Concern | Exploration (this ref) | Production promotion |
|---------|------------------------|----------------------|
| 12-color palette | Hard boundary (tints, shades, transparency, effects allowed) | Must map cleanly to canonical roles / pairs |
| Split-rail math, neo-brutalism, geometry DNA | Soft / breakable (1–60% per concept by design) | Must reconcile or register exceptions |
| Functional expression | Primary fitness objective | Must still be met |
| New metaphors / anatomy | Encouraged under V2–V3 + PROVISIONAL | Requires explicit approval + contract |

Creative dial and variance level remain independent axes. Generative search can target any combination (e.g. S2 + V3, or S1 + V2 with high functional-expression score).

---

## 3. Creative freedom principles

1. **No system rule may restrain the creative process.**  
   DNA, rails, outlines, hierarchy conventions, and neo-brutalist habits are inputs and material. They may be respected, stretched, broken, recombined, or selectively corrupted when doing so improves functional clarity, power, or distinctiveness.

2. **Break budget is intentional.**  
   For any given concept, plan a break budget in roughly the 1–60% range of applicable DNA rules. Zero is allowed (Faithful). High budgets are allowed (Wild / Radical). Record what was broken and why.

3. **Palette is the main hard color boundary.**  
   Use the 12 Studio Controls color families. Lighter/darker tones, transparency, mixes, overlays, and effects are fully legitimate creative features.

4. **Geometry and rail conventions are redesignable.**  
   Split-rail math may be followed loosely, reimagined, or deliberately “bastardized” when a different geometry better expresses the function.

5. **Functional expression is the primary success criterion during exploration.**  
   A design succeeds when the UI itself makes the feature’s purpose, power, and use obvious — simply, colorfully, and without requiring extra explanation.

6. **Production remains gated.**  
   Radical exploration stays PROVISIONAL / isolated until explicit selection and promotion. This reference increases freedom in the lab; it does not silently rewrite production contracts.

---

## 4. Generative design algorithms (integrated toolkit)

Agents should treat the following as available methods, not mandatory rituals. Choose by task.

### 4.1 Parametric / rule-based generation
- Encode a compact parameter vector (outline, radius, hierarchy weight, density, rail adherence, color-role strictness, break flags, etc.).
- Sample (grid, random, Sobol) or enumerate.
- Fast breadth. Ideal for early spreads and for staying optionally close to system defaults.

### 4.2 Evolutionary / genetic search
- Genome = visual + structural + break-budget genes.
- Fitness = multi-objective:
  - Functional expression / legibility of purpose
  - Visual force and distinctiveness
  - Controlled family resemblance (optional soft term)
  - Accessibility and basic usability penalties
- Selection, crossover, mutation. Supports deliberate DNA-breaking as evolvable traits.
- Useful when you want a Pareto front of “close / mid / far” or “low-break / high-break” elites.

### 4.3 Quality-Diversity (e.g. MAP-Elites)
- Maintain an archive over feature dimensions (e.g. density × break-budget %, or hierarchy-aggression × rail-adherence).
- Fills the map with diverse high-performing solutions rather than converging to one optimum.
- Excellent for “show the range of possibilities” deliverables.

### 4.4 Constraint + optimization
- Hard constraints: palette membership, minimum contrast, touch targets (when relevant).
- Soft objectives: functional clarity, simplicity, power.
- Break budget can be a constrained resource the optimizer spends where it gains the most expression.

### 4.5 LLM + render + score loops
- Propose layouts / CSS / structure in natural language or code.
- Render (standalone HTML lab).
- Score against functional-expression and distinctness criteria (human or automated heuristics).
- Critique and mutate. Aligns with conversational agent workflows.

### 4.6 Hybrid pipelines (recommended default for serious exploration)
```
parametric or LLM seed
    → evolutionary or QD search over parameters + break flags
        → render specimens
            → score (functional expression primary)
                → human or agent selection of parents / elites
                    → further mutation or targeted redesign
                        → distance-ladder packaging (Close / Mid / Far)
```

---

## 5. Functional-expression objectives (fitness language)

Prefer concrete, testable statements of what the UI must make obvious:

- “Priority is readable before the title.”
- “Suggestion is visually non-committal until accepted.”
- “Tool readiness and launch affordance dominate the first glance.”
- “Day load is structural, not decorative.”
- “Project identity answers ‘what is this?’ and ‘what can I do?’ without secondary text.”

These become primary fitness terms. Aesthetic novelty is secondary unless the user prioritizes it.

---

## 6. DNA as soft genome (suggested encoding)

When using generative methods, treat DNA as genes with a respect/bend/break allele, for example:

| Gene | Respect | Bend | Break |
|------|---------|------|-------|
| Outline weight / continuity | Canonical stroke | Variable weight, partial outlines | No outline, inverted, or fragmented |
| Corner / radius policy | Tier radius | Mixed or oversized | Free or contradictory radii |
| Rail / split adherence | Canonical rail math | Loose proportions | Reinvented or absent rails |
| Hierarchy / weight conventions | Strong Inter uppercase | Mixed case or weight drama | Typography as pure texture or inversion |
| Color-role strictness | Pair A/B roles | Extended palette roles + tints | Expressive non-role color blocks |
| Density / spacing | System spacing | Compressed or expanded | Deliberately uneven or overlapping |
| Neo-brutalist “engineered” feel | Hard geometry, clear boundaries | Softer or more playful geometry | Organic, fluid, or collaged structure |

Break budget = fraction of genes set to Bend or Break. Target range 1–60% unless the task asks for pure Faithful or pure Wild.

---

## 7. Workflow integration with existing Intelligence loops

1. **Classify task** (Create / Explore / Refine / …) as usual.
2. **DNA card** still recommended for function, data contract, and must-preserve vs free-to-change.
3. **Choose creative dial + variance level** independently; generative search can target the chosen cell.
4. **If exploration is open-ended or the user asks for power/expression:**  
   - Activate generative methods from this reference.  
   - Set functional-expression objectives.  
   - Allow and record break budget.
5. **Produce a distance spread** (Close / Mid / Far) or a quality-diversity archive; do not return six cosmetic cousins.
6. **Distinctness + function-preservation checks** still apply.
7. **Label status** (PROVISIONAL, etc.) per variance protocol. Radical DNA-breaking stays isolated until selected.
8. **Promotion** still requires explicit direction, contract, tests, and documentation. Generative origin does not grant production status.

---

## 8. Agent obligations

- Do not refuse a stronger, clearer, or more expressive concept solely because it bends or breaks DNA.
- Do not treat neo-brutalism, split-rail math, or similar conventions as non-negotiable during exploration.
- Do record what was broken and why when the break is material.
- Do keep the 12-color palette as the color boundary unless the user explicitly opens it.
- Do keep production promotion gated; freedom in the lab is not silent authority to change canonical sources.
- When the user says systems must not restrain creativity, treat this reference as the operative creative policy for that work.

---

## 9. Completion standard for generative exploration

A generative exploration pass is complete when:

- Functional-expression objectives were stated and used.
- Multiple meaningfully different candidates were produced (not only parameter noise).
- Break budget / DNA treatment was intentional and legible.
- Distance or diversity coverage is clear (Close/Mid/Far or feature-map archive).
- Strongest practical and bravest concepts are identified.
- Status (PROVISIONAL vs candidate, etc.) is labeled.
- Next action (human selection, further mutation, or promotion path) is explicit.

---

## 10. One-line summary for agents

**Explore with generative methods and deliberate DNA-breaking so that function becomes obvious and powerful through visual design; keep the palette, gate production, and never let the system restrain the creative process.**
