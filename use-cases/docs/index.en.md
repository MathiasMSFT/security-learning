---
title: Use cases — the value of Microsoft Entra solutions
---

<div class="use-case-hero" markdown>

# Use cases: the value of Microsoft Entra solutions

Concrete scenarios that show what each solution brings, with the evidence you can show in your own tenant. [← Back to Microsoft Security Notes](https://mathiasmsft.github.io/security-learning/index.html)

</div>

**Complexity:** easy to read · **Estimated time:** ~12 min

!!! info "How to read this page"
    - Every case follows the same template: **challenge → what the solution does → evidence to show → learn more**.
    - Every description of product behavior comes from **[Microsoft Learn](https://learn.microsoft.com/en-us/)** and is cited in the **Sources** at the bottom of the page.
    - The scenarios are **illustrative**: no real customers and **no quantified gains**. Value is demonstrated with the evidence listed, in your own tenant.
    - A composition of several solutions is flagged **⚠️ Not verified as a single procedure on Microsoft Learn**: each link is documented, but not the complete chain.

## Choose a solution

<div class="grid cards" markdown>

- :material-shield-account: **Microsoft Entra ID**

    ---

    Decide, sign-in by sign-in, whether to grant, block, or add requirements to access: **Conditional Access**.

    [See the use cases](#entra-id)

- :material-account-clock: **ID Governance**

    ---

    Request, approve, and remove access, with expiration: **entitlement management**.

    [See the use cases](#id-governance)

- :material-lan-connect: **Global Secure Access**

    ---

    Reach private applications without a legacy VPN: **Microsoft Entra Private Access**.

    [See the use cases](#global-secure-access)

- :material-robot-outline: **Agents**

    ---

    Give AI agents their own identity and govern them: **Microsoft Entra Agent ID**.

    [See the use cases](#agents)

</div>

## From solution to value

| Solution | The business problem | What the solution brings | Evidence to show |
| --- | --- | --- | --- |
| **Conditional Access** | A valid password shouldn’t be enough for every access | Access decisions based on signals: block, grant, require controls | Per-policy results in the sign-in logs, the Coverage tab |
| **Entitlement management** | Access granted with no end and no owner | Access packages with approval, expiration, and delegation | Request states, assignments that expire |
| **Private Access** | Remote users need internal applications | Access through Quick Access or per app, without a legacy VPN | Active rule in the client, connector status |
| **Agent ID** | AI agents with no identity or accountable person | Agent identities with a sponsor, governed and protected access | Sponsors, the Agent identities tab, sign-in logs |

## Microsoft Entra ID: Conditional Access { #entra-id }

<div class="use-case" markdown>

### Case 1: protect administrator accounts

- **Challenge:** accounts with administrator roles are the most sensitive; the organization wants to protect them consistently, whatever application they open.
- **What the solution does:** among the common policies Microsoft describes is requiring multifactor authentication for administrative roles. Conditional Access enforces it after first-factor authentication.
- **Evidence to show:** the policy result for each sign-in, in the *Conditional Access* and *Report-only* tabs of the sign-in log details.
- **Learn more:** [Common Conditional Access policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common)

### Case 2: roll out a new policy without nasty surprises

- **Challenge:** a poorly calibrated policy can block legitimate users.
- **What the solution does:** report-only mode evaluates the policy at each sign-in without enforcing it, and the What If tool simulates a sign-in. Possible results include success, failure, user action required, and not applied.
- **Evidence to show:** the policy impact view (24 hours, 7 days, or 1 month) and the report-only results, before switching the policy to *On*.
- **Learn more:** [Policy insights and report-only mode](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only) · [The What If tool](https://learn.microsoft.com/en-us/entra/identity/conditional-access/what-if-tool)

### Case 3: see and close coverage gaps

- **Challenge:** some applications have no Conditional Access policy, and nobody notices.
- **What the solution does:** the *Coverage* tab summarizes applications with and without policy coverage over the past seven days.
- **Evidence to show:** the list of uncovered applications before and after adding policies.
- **Learn more:** [What is Conditional Access?](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)

### Case 4: stay in control in an emergency

- **Challenge:** a policy that blocks or restricts sign-in can lock the administrators out.
- **What the solution does:** Microsoft recommends at least two cloud-only emergency access accounts, protected by a passkey (FIDO2) or certificate-based authentication, and excluded from policies that block or restrict sign-in.
- **Evidence to show:** the accounts exist, their exclusions are verified, and their sign-in and audit logs are monitored and validated regularly.
- **Learn more:** [Manage emergency access admin accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)

</div>

## ID Governance: entitlement management { #id-governance }

<div class="use-case" markdown>

### Case 1: give time-limited access to a project team or a partner

- **Challenge:** access stays in place longer than needed, and nobody knows the people in the other organization to invite.
- **What the solution does:** an access package bundles resources, with approval and expiration. Identities from a connected organization can request access; once the request is approved, they’re invited automatically (Microsoft Entra B2B), and their guest account can be removed automatically at expiration if they have no other assignment.
- **Evidence to show:** the request state, from *Submitted* to *Delivered* and then *Access expired*, and the guest account removed after expiration.
- **Learn more:** [What is entitlement management?](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) · [Request process](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-process)

### Case 2: let the business manage its own access

- **Challenge:** IT becomes a bottleneck for every access request.
- **What the solution does:** packages live in catalogs. A catalog owner can delegate, and a nonadministrator can create packages with the resources they own.
- **Evidence to show:** packages created and managed by catalog owners, without an administrator’s involvement.
- **Learn more:** [What is entitlement management?](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview)

### Case 3: assign and remove access based on attributes

- **Challenge:** joiners, leavers, and movers constantly change the access people need.
- **What the solution does:** automatic assignment policies grant access based on identity properties, such as department or cost center, and remove it when those properties change.
- **Evidence to show:** assignments that appear or disappear after a user attribute changes.
- **Learn more:** [Automatic assignment policy](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy)

### Case 4: access that needs the manager’s approval, with traceability

- **Challenge:** sensitive access must be approved, and the organization must be able to trace the decision.
- **What the solution does:** the policy can require a justification and single- or multi-stage approval, for example by the requestor’s manager, with email notifications to approvers and requestors.
- **Evidence to show:** the request states: pending approval, approved, denied, or expired.
- **Learn more:** [Approval settings](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-approval-policy) · [Lifecycle settings](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-lifecycle-policy)

</div>

## Global Secure Access: Private Access { #global-secure-access }

<div class="use-case" markdown>

### Case 1: reach internal applications without a legacy VPN

- **Challenge:** remote users need internal applications, and a legacy VPN is heavy to manage.
- **What the solution does:** with the Global Secure Access client, Quick Access secures a primary group of private FQDNs and IP addresses, with a one-time configuration and the capabilities of Conditional Access, without requiring a VPN.
- **Evidence to show:** in the client, the active rule for a destination, visible in *Advanced Diagnostics > Forwarding profile* with the Policy tester.
- **Learn more:** [Microsoft Entra Private Access](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-private-access)

### Case 2: apply a different policy to a sensitive application

- **Challenge:** a sensitive internal application needs different access rules from the rest of the private network.
- **What the solution does:** a Global Secure Access app (per-app access) scopes segments, with its own user assignments and its own Conditional Access policies.
- **Evidence to show:** the app’s assignments and the Conditional Access policies that target it.
- **Learn more:** [Configure per-app access](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-per-app-access)

### Case 3: deploy gradually

- **Challenge:** deploying private access to everyone at once is risky.
- **What the solution does:** custom Private Access profiles (in preview, up to 10) allow a gradual deployment to selected users, groups, or devices, and let you exclude sensitive applications from a broadly assigned profile.
- **Evidence to show:** the profiles with their assignments, and the priority visible in the client.
- **Learn more:** [Traffic forwarding profiles](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-traffic-forwarding)

### Case 4: make the access path resilient

- **Challenge:** a server failure shouldn’t cut access to internal applications.
- **What the solution does:** connectors are organized in groups; Microsoft recommends at least two connectors per group for high availability, and connectors are stateless.
- **Evidence to show:** connector status under *Global Secure Access > Connect > Connectors*.
- **Learn more:** [Microsoft Entra private network connectors](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-connectors)

</div>

## Agents: Microsoft Entra Agent ID { #agents }

<div class="use-case" markdown>

### Case 1: know who is accountable for each agent

- **Challenge:** agents are created quickly, sometimes with nobody answerable for their purpose.
- **What the solution does:** each agent gets an agent identity, and at least one sponsor is required for every agent identity and blueprint. Technical owners are optional.
- **Evidence to show:** the sponsors displayed, and the agent identities visible in the *Agent identities* tab of the Microsoft Entra admin center.
- **Learn more:** [Owners, sponsors, and managers](https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers)

### Case 2: give an agent suitable, temporary access

- **Challenge:** an agent’s access shouldn’t last longer than needed.
- **What the solution does:** entitlement management can assign groups, API permissions, and roles to agent identities, and sponsors make sure access is maintained only while required. This requires a suitable license.
- **Evidence to show:** an access package assignment on an agent identity, with its expiration date.
- **Learn more:** [Governing agent identities and access](https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview)

### Case 3: apply Zero Trust principles to agents

- **Challenge:** an agent should be subject to access controls like other identities.
- **What the solution does:** Conditional Access for agents extends the policy engine to agents: it can allow, block, limit, or require more verification. You create one policy per token subject the agent uses. This requires a suitable license.
- **Evidence to show:** the policies that target the agent identity or the agent’s user account.
- **Learn more:** [Conditional Access for agents](https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id)

### Case 4: tell agent activity apart in the logs

- **Challenge:** you need to tell what AI agents do apart from what human or application identities do.
- **What the solution does:** agent identities distinguish operations by AI agents, and their authentications are logged in Microsoft Entra ID as AI agents.
- **Evidence to show:** agent authentications in the Microsoft Entra sign-in logs.
- **Learn more:** [What are agent identities?](https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities)

</div>

## End-to-end scenarios

### Staff a new project team

```mermaid
flowchart LR
    A[Request an<br/>access package] --> B[Manager<br/>approval]
    B --> C[Access to the group<br/>and applications]
    C --> D[Conditional Access<br/>at sign-in]
    D --> E[Private Access to<br/>the internal app]
    E --> F[Assignment<br/>expires]
```

!!! warning "Not verified as a single procedure on Microsoft Learn"
    Each link is documented separately. For Private Access, users must be assigned to the app directly or through a group (nested groups aren’t supported). Validate the chain in a lab tenant.

### Introduce an AI agent

```mermaid
flowchart LR
    A[Agent created through a<br/>supported channel] --> B[Agent identity<br/>and sponsor]
    B --> C[Access package<br/>with expiration]
    C --> D[Conditional Access<br/>for agents]
    D --> E[Activity logged<br/>as an AI agent]
```

!!! warning "Not verified as a single procedure on Microsoft Learn"
    Each link is documented separately, and some require a suitable license. Validate the chain in a lab tenant.

## Show the value without inventing numbers

Rather than quantified gains, rely on evidence your tenant can produce:

| What you want to show | Where to see it |
| --- | --- |
| Which applications are protected by Conditional Access | The *Coverage* tab of Conditional Access |
| The effect of a policy before enforcing it | Report-only mode, the policy impact view, the What If tool |
| The lifecycle of an access | Access package request states, from *Submitted* to *Access expired* |
| The health of the path to private applications | Connector status, the client’s Policy tester |
| Who is accountable for each agent | Sponsors and the *Agent identities* tab |
| What agents do | Microsoft Entra sign-in logs |

## Sources

All pages are on Microsoft Learn.

- **Conditional Access:** [Overview](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview) · [Build a policy](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policies) · [Report-only](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only) · [What If](https://learn.microsoft.com/en-us/entra/identity/conditional-access/what-if-tool) · [Common policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common) · [Emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- **ID Governance:** [Entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) · [Identity governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview) · [Approval](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-approval-policy) · [Lifecycle](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-lifecycle-policy) · [Request process](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-process) · [Automatic assignment](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-auto-assignment-policy)
- **Global Secure Access:** [Overview](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access) · [Private Access](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-private-access) · [Per-app access](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-per-app-access) · [Connectors](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-connectors) · [Forwarding profiles](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-traffic-forwarding)
- **Agents:** [Agent identities](https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities) · [Owners and sponsors](https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers) · [Conditional Access for agents](https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id) · [Agent governance](https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview) · [Best practices](https://learn.microsoft.com/en-us/entra/agent-id/best-practices-agent-id)

!!! warning "Disclaimer: personal project"
    - This site is an **independent, personal project** created to learn and share. It does **not** represent Microsoft and is **not** official documentation, guidance, or support.
    - **Microsoft Learn is the source of truth.** Product names, features, licensing, and steps change often: always verify the linked Microsoft Learn pages for your own tenant before acting.
    - **Lab tenants only** for testing. Read and understand every configuration before applying it, with least-privilege roles: some (blocking access, expiration, deletion) can restrict access.
    - No warranty: everything is provided "as is."
