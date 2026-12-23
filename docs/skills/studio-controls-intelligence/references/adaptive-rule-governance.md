# Adaptive rule and reference governance

## Principle

Rules provide direction. The agent exercises judgment. System integrity comes first.

Agents may follow, adapt, combine, or ignore flexible rules and references at their discretion when doing so benefits the task. This is not permission to bypass explicit user instructions or protected contracts.

## Authority classes

| Class | Meaning | Agent discretion |
|---|---|---|
| Explicit user instruction | Direct task scope, constraints and outcome | Must follow; ask only when contradictory or impossible |
| Protected contract / system lock | Value or behavior designated as protected by current source, tests or user | Preserve unless explicitly authorized to change |
| Canonical source | Authoritative owner for a particular concern | Must consult when that concern is in scope |
| Default standard | Normal preferred approach | May deviate with a reason |
| Flexible rule | Helpful practice, not absolute | May adapt or skip when beneficial |
| Reference guidance | Context for relevant decisions | Load only when materially useful |
| Creative prompt | Idea generator or provocation | Optional; select what helps |
| Experimental proposal | Unapproved design or architecture | Isolate, label and do not silently promote |
| Historical record | Past decision, snapshot or superseded guidance | Preserve context; verify before treating as current |

## Decision protocol

1. Is there an explicit user instruction?
2. Is the relevant contract currently protected?
3. Does a canonical source own the concern?
4. Is the reference applicable to this assignment?
5. Would following it improve the result or create unnecessary friction?
6. Can an alternative preserve the contract while improving the outcome?

Choose:
- **FOLLOW:** relevant and beneficial.
- **ADAPT:** change the method while preserving its intent.
- **SKIP:** irrelevant or disproportionate; no explanation needed for trivial skips.
- **DEVIATE:** depart from a default/flexible rule; record material reasons and consequences.
- **CHALLENGE:** explore a different approach in an isolated experiment.

A reference may be skipped if irrelevant. A canonical source may not be skipped when changing the concern it owns. If two canonical sources conflict, stop and report the conflict rather than arbitrarily selecting one.

## Non-negotiable safeguards

- Never override an explicit user constraint by appealing to creativity.
- Never change a protected production contract silently.
- Never use an experimental prototype as production authority.
- Never misrepresent source evidence, tests, screenshots or PR status.
- Never ignore security, data integrity, accessibility or user-safety concerns.
- Never convert a flexible suggestion into a new mandatory rule without evidence and review.

## Recording material deviations

For a meaningful deviation, record the guidance and authority class, what was followed/adapted/skipped/challenged, reason and expected benefit, affected files/components, risks and verification, and whether the decision is temporary, experimental, approved, or canonical. Do not create paperwork for trivial choices; scale the record to the risk.
