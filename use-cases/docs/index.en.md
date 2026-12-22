---
title: Home
---

<div class="use-case-hero" markdown>

# Use cases: the value of Microsoft Entra solutions

Concrete scenarios that show what each solution brings, with the evidence you can show in your own tenant. [← Back to Microsoft Security Notes](https://mathiasmsft.github.io/security-learning/index.html)

</div>

!!! info "How to read this site"
    - Each solution has an **overview** and **one page per use case**. Every case follows the same template: **challenge → what the solution does → evidence to show → learn more**.
    - Every description of product behavior comes from **[Microsoft Learn](https://learn.microsoft.com/en-us/)** and is cited in the *Learn more* and *Sources* sections of each page.
    - The scenarios are **illustrative**: no real customers and **no quantified gains**. Value is demonstrated with the evidence listed, in your own tenant.
    - A composition of several solutions is flagged **⚠️ Not verified as a single procedure on Microsoft Learn**: each link is documented, but not the complete chain.

## Choose a solution

<div class="grid cards" markdown>

- :material-shield-account: **[Microsoft Entra ID](entra-id/index.md)**

    ---

    Decide, sign-in by sign-in, whether to grant, block, or add requirements to access: **Conditional Access**.

    [See the use cases](entra-id/index.md)

- :material-account-clock: **[ID Governance](id-governance/index.md)**

    ---

    Request, approve, and remove access, with expiration: **entitlement management**.

    [See the use cases](id-governance/index.md)

- :material-lan-connect: **[Global Secure Access](global-secure-access/index.md)**

    ---

    Reach private applications without a legacy VPN: **Microsoft Entra Private Access**.

    [See the use cases](global-secure-access/index.md)

- :material-robot-outline: **[Agents](agents/index.md)**

    ---

    Give AI agents their own identity and govern them: **Microsoft Entra Agent ID**.

    [See the use cases](agents/index.md)

</div>

## From solution to value

| Solution | The business problem | What the solution brings | Evidence to show |
| --- | --- | --- | --- |
| **[Conditional Access](entra-id/index.md)** | A valid password shouldn’t be enough for every access | Access decisions based on signals: block, grant, require controls | Per-policy results in the sign-in logs, the Coverage tab |
| **[Entitlement management](id-governance/index.md)** | Access granted with no end and no owner | Access packages with approval, expiration, and delegation | Request states, assignments that expire |
| **[Private Access](global-secure-access/index.md)** | Remote users need internal applications | Access through Quick Access or per app, without a legacy VPN | Active rule in the client, connector status |
| **[Agent ID](agents/index.md)** | AI agents with no identity or accountable person | Agent identities with a sponsor, governed and protected access | Sponsors, the Agent identities tab, sign-in logs |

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

!!! warning "Disclaimer: personal project"
    - This site is an **independent, personal project** created to learn and share. It does **not** represent Microsoft and is **not** official documentation, guidance, or support.
    - **Microsoft Learn is the source of truth.** Product names, features, licensing, and steps change often: always verify the linked Microsoft Learn pages for your own tenant before acting.
    - **Lab tenants only** for testing. Read and understand every configuration before applying it, with least-privilege roles: some (blocking access, expiration, deletion) can restrict access.
    - No warranty: everything is provided "as is."
