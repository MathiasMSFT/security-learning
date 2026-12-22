---
title: Protect administrator accounts
---

# Protect administrator accounts

*Microsoft Entra ID · Conditional Access*

## Challenge

Accounts with administrator roles are the most sensitive; the organization wants to protect them consistently, whatever application they open.

## What the solution does

Among the common policies Microsoft describes is requiring multifactor authentication for administrative roles. Conditional Access enforces it after first-factor authentication.

## Evidence to show

The policy result for each sign-in, in the *Conditional Access* and *Report-only* tabs of the sign-in log details.

## Learn more

- [Common Conditional Access policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common)
