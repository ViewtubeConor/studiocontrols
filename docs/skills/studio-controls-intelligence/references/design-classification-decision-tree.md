# Design Classification Decision Tree

**Purpose:** Give agents a repeatable way to classify a requested design before choosing its source architecture.
**Authority:** This is a classification aid. The Global Source of Truth and specialist architecture references remain authoritative for implementation rules.

## 1. Classify identity before implementation

Do not classify something from its filename, CSS class, gallery location, visual size, or the fact that it is implemented as a React/JavaScript component. Classify it by purpose, independent meaning, behavior, reuse intent, and relationship to other designs.

A design can have several descriptors at once:
- One primary architectural classification.
- A reuse role (for example, building block).
- A parent family or composition relationship.
- A version lineage.
- Supported variants and runtime states.
- A canonical size tier or composition reference tier.
- One or more inspection specimens.

These are different dimensions. Do not collapse them into one label.

## 2. Decision sequence

### Question 1 — Is this only an inspection or demonstration artifact?

Examples: a gallery row, screenshot, standalone HTML demo, visual comparison, or test fixture.

- **Yes:** classify it as a specimen/reference artifact. Identify the design it demonstrates. Do not create a new production component merely because the specimen is interactive or visually complete.
- **No:** continue.

### Question 2 — Is it a task-oriented user experience?

A tool is organized around helping a user complete a meaningful task and may contain multiple modules, compositions, controls, and supporting information.

- **Yes:** classify the overall experience as a **Tool**. Classify its internal parts separately.
- **No:** continue.

### Question 3 — Is it a coordinated arrangement of multiple building blocks at the composition level?

A composition coordinates two or more independently meaningful Elements, primitives, components, modules, or compounds into an intentional layout or experience. Do not classify the internal anatomy of one complete control as a composition merely because that control is built from several Elements or DOM parts.

- **Yes:** classify the arrangement as a **Composition**. Its children may have different canonical tiers. Give the composition its own reference tier based on the structure's identity, not its largest child. Continue to the compound test only if the arrangement is exactly a two-component shared-perimeter assembly.
- **No:** continue.

### Question 4 — Is it exactly two existing same-tier components connected as one assembly with a shared continuous outer perimeter?

All conditions must be true:
1. Both component identities already exist independently.
2. Both are assigned the same canonical tier in the compound's reference configuration.
3. They connect directly as one assembly, not merely sit next to one another.
4. They share one continuous outer perimeter.
5. One explicit owner controls the shared perimeter and seam/divider.
6. Each component retains its own semantics and interaction contract unless a shared contract explicitly delegates a property.

- **Yes:** classify the assembly as a **Compound**. Keep the identities and source contracts of both components. A compound is a specific assembly pattern, not a synonym for every composition.
- **No:** do not call it a compound. Continue using the actual component, module, or composition classification.

A compound may itself be reused inside a larger composition.

### Question 5 — Is it a complete, independently meaningful control?

A primitive has its own semantic purpose, value or state model, interaction behavior, and accessibility contract. It can be understood and used without borrowing the task semantics of a parent.

- **Yes:** classify it as a **Primitive**. It may be implemented by one or more code components.
- **No:** continue.

### Question 6 — Is it a recurring design unit intended to be reused inside larger designs, rather than a complete standalone task control?

Examples may include labels, icon treatments, chevrons, rail sections, tooltips, and other recurring visual, structural, informational, or interaction features.

- **Yes:** classify it as an **Element**. Define its own reusable contract and canonical source; consuming controls retain their task semantics.
- **No:** continue.

### Question 7 — Is it a reusable functional grouping with its own module-level contract?

A module groups content or controls into a coherent reusable section. It may be used as a building block in a larger composition.

- **Yes:** classify it as a **Module**.
- **No:** continue.

### Question 8 — Is this an implementation of an already defined design contract?

A component is an implementation unit with a stable API, markup, lifecycle, or behavior. The term **Component** describes the implementation contract; it does not automatically determine whether the design identity is a primitive, Element, module, or composition.

- **Yes:** record the implementation component under the primary design classification. If it is a group of related implementations with a shared task, anatomy, or behavior, identify the **Component Family**.
- **No:** return to the brief and gather evidence. Do not invent a category to fill the gap.

## 3. Canonical definitions and boundaries

| Term | Meaning | Do not confuse it with |
|---|---|---|
| **Primitive** | Complete semantic control with its own value/state, interaction, and accessibility contract | A decorative detail or an incomplete control fragment |
| **Element** | Recurring reusable design feature intended for use within larger designs | A complete task-oriented control or a gallery specimen |
| **Component** | Implemented unit with a stable API or structural/behavioral contract | A guaranteed taxonomy class |
| **Component Family** | Related components sharing a meaningful contract or canonical owner | A collection grouped only by visual resemblance |
| **Compound** | Exactly two existing same-tier components connected under one shared continuous perimeter | Any split control, adjacent pair, or multi-part composition by default |
| **Module** | Reusable functional/content grouping with a defined module contract | A decorative Element or the entire tool experience |
| **Composition** | Intentional arrangement of two or more building blocks | A new primitive created by wrapping existing controls |
| **Tool** | Task-oriented user experience assembled from system parts | A component or size tier |
| **Specimen** | Inspection, demonstration, or test artifact | Proof of production readiness |
| **Building block** | Contextual reuse role for an existing design used as part of something larger | A new taxonomy level or source identity |
| **Version** | Design lineage retaining the same essential function | A configuration toggle |
| **Variant** | Supported configuration within one stable contract | A redesign with materially different function |
| **State** | Runtime condition such as focus, selected, disabled, expanded, or error | A version, variant, or size tier |
| **Tier** | Canonical size setting for a design or immutable reference/origin metadata | A visual variant or composition layout mode |

## 4. Classification examples

| Request or design | Primary classification | Additional relationship |
|---|---|---|
| A reusable field label | Element | Consumed by text-field primitives/components |
| A complete text input with value, keyboard and accessibility behavior | Primitive | Implemented by a component; belongs to a field family |
| Two existing same-tier buttons joined with one shared perimeter | Compound | Preserves both component identities |
| A calendar arranged with navigation, date grid and action controls | Composition | Children may use different tiers |
| A standalone media upload section with its own contract | Module | May be used inside a composition |
| A page that helps a creator prepare and publish a video | Tool | Contains modules and compositions |
| A gallery row demonstrating an icon-button size | Specimen | References the canonical icon-button source |
| A new colorway supported by an existing button family | Variant | Does not create a new version |
| A redesign that retains the same essential action but changes its design lineage | Version | Requires migration/provenance record |

These examples illustrate classification, not proof that a specific implementation exists in the repository.

## 5. Required classification record

Before implementing a material new design, record:

- Primary classification and why it fits.
- Reuse role, if any.
- Parent family/module/composition, if any.
- Existing source identities it consumes.
- Whether each child remains independently meaningful.
- Whether the design is a specimen, prototype, approved design, or production implementation.
- Version lineage, supported variants, runtime states, and tier metadata as separate fields.
- Evidence that supports the classification.
- Competing classification considered and why it was rejected, when ambiguity existed.

## 6. Routing after classification

- **Element:** `element-architecture.md`, then the relevant Element specialist and Element QA reference.
- **Primitive:** `primitive-engineering.md`, then the relevant family and test references.
- **Component family:** `component-family-engineering.md`, plus the owning primitive/Element contract.
- **Compound:** `composition-ownership-and-layout.md` for shared perimeter/seam ownership, plus both component owners.
- **Composition:** `composition-architecture.md`, then blueprint/scaling, ownership/layout, resolver, and QA references as applicable.
- **Module:** the module-specific system reference and the global contract.
- **Tool:** the relevant module/composition references and product/task-flow requirements.
- **Specimen:** `standalone-html-lab.md` and `production-promotion.md` where applicable.

If a specialist document does not exist, record the gap and follow the closest canonical owner without fabricating a parallel authority.
