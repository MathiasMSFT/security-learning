---
title: Overview
---

# Microsoft Entra ID: Conditional Access

**Decide, sign-in by sign-in, whether to grant, block, or add requirements to access.** Conditional Access is the policy engine of Microsoft Entra ID: it evaluates signals at each sign-in and applies the decision you defined.

## The business problem

A valid password shouldn’t be enough for every access. The organization needs consistent rules, applied the same way whatever application is opened, and a safe way to roll them out.

## What the solution brings

Access decisions based on signals: block, grant, or require additional controls such as multifactor authentication.

## Evidence to show

Per-policy results in the sign-in logs, and the *Coverage* tab of Conditional Access.

## Use cases

<div class="grid cards" markdown>

- **[Protect administrator accounts](conditional-access/protect-admins.md)**

    ---

    Require multifactor authentication for administrative roles.

- **[Roll out a new policy without nasty surprises](report-only.md)**

    ---

    Report-only mode and the What If tool, before switching a policy to *On*.

- **[See and close coverage gaps](coverage-gaps.md)**

    ---

    Find the applications that have no Conditional Access policy.

- **[Stay in control in an emergency](emergency-access.md)**

    ---

    Emergency access accounts, excluded from policies that block sign-in.

</div>

## Sources

All pages are on Microsoft Learn.

- [What is Conditional Access?](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [Build a Conditional Access policy](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policies)
- [Policy insights and report-only mode](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only)
- [The What If tool](https://learn.microsoft.com/en-us/entra/identity/conditional-access/what-if-tool)
- [Common Conditional Access policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common)
- [Manage emergency access admin accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
