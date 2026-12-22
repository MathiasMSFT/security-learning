---
title: Get a TAP quickly and securely
---

# Get a TAP quickly and securely

*ID Governance*

## Challenge

Today, when a user joins the company, the organization has to communicate their username and password. That password may be known by several people, or travel insecurely.

## What the solution does

It lets a **manager** request a **Temporary Access Pass (TAP)** for the employee. The TAP is sent securely, in an encrypted email. The manager knows the employee better than the helpdesk does, so identity verification is easier.

No human, neither at the helpdesk nor among the managers, has the privilege required to generate a TAP.

## Solution implementation

### Prerequisites

- A **Microsoft Entra ID group**.
- Assign this group to the **Temporary Access Pass (TAP) authentication method**.
- An **ID Governance license**.
- An **Azure subscription**.

### Steps

!!! note "Coming soon"
    The steps are being written.

## Result

In less than one minute, the new employee can sign in with a TAP, then change their password, add MFA methods, and get to work.

!!! info "Good to know"
    - According to Microsoft Learn, a TAP lets you **register passwordless authentication methods**, such as a passkey (FIDO2). This is what allows the employee to add their own methods.
    - In the built-in authentication strengths, a TAP (one-time use or multiple use) satisfies the **Multifactor authentication** strength. It isn’t part of the **Passwordless MFA** or **Phishing-resistant MFA** strengths: it’s the methods it lets you register, such as a passkey (FIDO2), that can satisfy those strengths.

## Learn more

- [Configure a Temporary Access Pass](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass)
- [Conditional Access authentication strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
