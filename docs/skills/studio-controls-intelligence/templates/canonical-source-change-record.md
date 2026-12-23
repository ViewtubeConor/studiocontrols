# Canonical source change record

Use when a shared token, style, behavior, configuration or import owner changes. This record supplements—not replaces—the code review and test evidence.

- Record ID:
- Date:
- Repository / branch / commit:
- Related PR / issue:
- Concern / contract:
- Previous canonical source and symbol:
- New canonical source and symbol:
- Reason for changing ownership:
- Verified consumers:
- Intentional exceptions:
- Duplicate/stale paths affected:
- Migration sequence:
- Compatibility and rollback plan:
- Focused tests / audits:
- Full test result:
- Browser / visual / responsive evidence:
- Accessibility evidence:
- Registry updated: yes / no / not applicable
- Unresolved risks:
- Reviewer / approval:

## Required checks

- [ ] Current source and all known consumers were read.
- [ ] One authoritative source remains for the shared contract.
- [ ] Consumers do not retain stale parallel defaults.
- [ ] No circular dependency or prototype-to-production dependency was introduced.
- [ ] Intentional specializations remain explicit.
- [ ] Verification claims match actual evidence.
