---
title: Protect administrator accounts
---

# Protect administrator accounts

*Microsoft Entra ID · Conditional Access*

## Challenge

Accounts with administrator roles are the most sensitive, and attackers target them frequently. The organization wants to protect them consistently, whatever application they open.

## What the solution does

Microsoft recommends requiring **phishing-resistant multifactor authentication** for privileged administrator roles. Conditional Access enforces it after first-factor authentication, through a policy that targets directory roles and requires an authentication strength.

## Solution implementation

!!! warning "Before you start"
    Make sure your administrators have registered a suitable method, for example a passkey (FIDO2), or use a Temporary Access Pass to register passwordless methods. Enabling the policy without this step risks locking you out of your tenant.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a **Conditional Access Administrator**.
2. Browse to **Entra ID > Conditional Access > Policies**, then select **New policy** and give it a meaningful name.
3. Under **Assignments > Users or workload identities > Include**, select **Directory roles** and choose at least the roles Microsoft recommends (list below). Under **Exclude**, select **Users and groups** and choose your emergency access (break-glass) accounts.
4. Under **Target resources > Resources (formerly cloud apps) > Include**, select **All resources**.
5. Under **Access controls > Grant**, select **Grant access**, then **Require authentication strength** and the built-in **Phishing-resistant MFA strength**.
6. Set **Enable policy** to **Report-only** and select **Create**.
7. Review the results with the policy impact view or report-only mode, then move **Enable policy** from **Report-only** to **On**.

??? note "Roles Microsoft recommends at a minimum"
    Global Administrator, Application Administrator, Authentication Administrator, Billing Administrator, Cloud Application Administrator, Conditional Access Administrator, Exchange Administrator, Helpdesk Administrator, Password Administrator, Privileged Authentication Administrator, Privileged Role Administrator, Security Administrator, SharePoint Administrator, User Administrator. You can include or exclude roles based on your requirements.

!!! info "Good to know"
    - Conditional Access policies support **built-in roles**. They aren’t enforced for administrative unit-scoped roles or custom roles.
    - If you use external authentication methods, they’re currently incompatible with authentication strengths: use the **Require multifactor authentication** grant control instead.
    - The policy can be combined with Privileged Identity Management (PIM), which lets you require MFA for role activation.

## Result

- Sign-ins to the targeted administrator roles are granted only once the required authentication strength is satisfied.
- You can show it: the policy result for each sign-in appears in the *Conditional Access* and *Report-only* tabs of the sign-in log details.
- The scope is explicit and limited: built-in roles only, emergency access accounts excluded. Validate it in a lab tenant before enforcing it in production.

## Learn more

- [Require phishing-resistant MFA for Microsoft Entra administrator roles](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-admin-phish-resistant-mfa)
- [Require MFA for administrators (grant control)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-old-require-mfa-admin)
- [Authentication strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Temporary Access Pass](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass) · [Register a passkey (FIDO2)](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-register-passkey-with-security-key)
- [Policy insights and report-only mode](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only)
