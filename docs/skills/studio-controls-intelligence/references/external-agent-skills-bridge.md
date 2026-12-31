# Optional External Agent Skills Bridge

**Role:** Discovery and compatibility bridge from Studio Controls Intelligence to the independently managed third-party Agent Skills catalogue.  
**Authority:** Non-normative router only. The external integration is disabled by default.

See [Optional External Agent Skills](../../../agent-skills/README.md), [configuration](../../../agent-skills/agent-skills.config.json), and [catalogue](../../../agent-skills/skill-catalog.md).

## Routing contract

- Check `defaultMode` and any task-level override before discovering or loading an external skill.
- If mode is `disabled`, do not invoke this bridge further. Continue with native Intelligence references.
- In `catalog-only`, show available candidates but do not load their instructions.
- In `selective`, load only user-selected or clearly task-relevant skills.
- In `integrated`, recommend or load a relevant skill only after checking for overlap and compatibility.
- In `isolated`, keep the external workflow separate and reconcile its output at the native authority boundary.
- A user/creator/agent may opt out at any point. Never argue that an external skill is required.

## Capability boundaries

The native Intelligence System owns Studio Controls-specific task classification, canonical source selection, design DNA, global defaults, eight-tier sizing, component taxonomy, source architecture, composition policies, repository rules, and evidence gates.

External skills may contribute scoped methods for architecture review, product design, UI verification, typography auditing, planning, diff review, documentation, and other capabilities listed in the external catalogue.

An external skill cannot:
- change a canonical value or protected rule;
- establish a new primitive/family/composition taxonomy;
- change source ownership or imports without native review;
- authorize a runtime dependency, framework, build step, deploy, release, merge, or destructive action;
- waive tests, accessibility, visual inspection, or PR reconciliation;
- claim verification that was not actually performed.

## Minimal task record

When material, record:

```md
External skill mode: selective
External skill: ui-verification
Source: mblode/agent-skills@a9b041ecba47e8ee8aef5e65697a38f999d80b85
Reason selected: browser probes add evidence beyond source tests
Adaptations: retained Studio Controls verification gates and canonical tier rules
```

Do not create administrative overhead for a trivial task. If no external skill is used, no record is required.
