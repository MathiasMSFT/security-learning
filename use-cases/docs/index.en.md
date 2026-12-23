---
title: Home
---

<div class="use-case-hero" markdown>

# Use cases: the value of Microsoft Entra solutions

Concrete scenarios that show what each solution brings, with the evidence you can show in your own tenant. [← Back to Microsoft Security Notes](https://mathiasmsft.github.io/security-learning/index.html)

*Designed by a human, written by an AI, validated by a human*

</div>

!!! info "How to read this site"
    - Each solution has an **overview** and **one page per use case**. Every case follows the same template: **challenge → what the solution does → solution implementation → result → learn more**. Cases that haven’t been reworked yet keep the older template, where the implementation and the result are replaced by an **evidence to show** section.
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

- :material-microsoft-azure: **[Azure](azure/index.md)**

    ---

    Reusable Logic App scenarios, such as sending notifications from a single Logic App.

    [See the use cases](azure/index.md)

</div>

## From solution to value

| Solution | The business problem | What the solution brings | Evidence to show |
| --- | --- | --- | --- |
| **[Conditional Access](entra-id/conditional-access/index.md)** | Administrator accounts are the most sensitive and shouldn’t rely on a simple password | Phishing-resistant multifactor authentication required for administrators, targeted through an automatically fed persona group | The policy result for each sign-in in the sign-in logs, report-only mode before enabling |
| **[ID Governance](id-governance/index.md)** | Communicating a username and password to a new employee exposes the password | A manager requests a TAP through an access package; a custom extension calls a Logic App that sends it in an encrypted email; the access expires | The request history, the Logic App run logs, the assignment that expires |
| **[Private Access](global-secure-access/index.md)** | Remote users need internal applications | Access through Quick Access or per app, without a legacy VPN | Active rule in the client, connector status |
| **[Agent ID](agents/index.md)** | AI agents with no identity or accountable person | Agent identities with a sponsor, governed and protected access | Sponsors, the Agent identities tab, sign-in logs |
| **[Azure](azure/index.md)** | Each Logic App implements its own send-email action | A notification Logic App called by the others, with a managed identity limited to one mailbox | Calls to the notification Logic App, the RBAC for Applications role assignment that restricts sending |

## End-to-end scenarios

### Onboard a new employee with a TAP

```mermaid
flowchart LR
    A[The manager requests<br/>the access package] --> B[Call to the<br/>custom extension]
    B --> C[The Logic App generates the TAP<br/>and sends it to the manager]
    C --> D[Encrypted email]
    D --> E[The new employee signs<br/>in with the TAP]
    E --> F[The assignment expires<br/>after 1 day]
```

!!! warning "Not verified as a single procedure on Microsoft Learn"
    This scenario is the author’s design: each link is documented separately (access package, custom extension, Logic App, TAP, Exchange encryption), but not the complete chain. Validate it in a lab tenant.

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
| That administrator sign-ins are evaluated by the policy | The *Conditional Access* and *Report-only* tabs of the sign-in log details |
| The effect of a policy before enforcing it | Report-only mode, the policy impact view |
| That a TAP was requested, delivered, then removed | The request history details of the access package, the Logic App run logs, the assignment that expires |
| The health of the path to private applications | Connector status, the client’s Policy tester |
| Who is accountable for each agent | Sponsors and the *Agent identities* tab |
| What agents do | Microsoft Entra sign-in logs |

!!! warning "Disclaimer: personal project"
    - This site is an **independent, personal project** created to learn and share. It does **not** represent Microsoft and is **not** official documentation, guidance, or support.
    - **Microsoft Learn is the source of truth.** Product names, features, licensing, and steps change often: always verify the linked Microsoft Learn pages for your own tenant before acting.
    - **Lab tenants only** for testing. Read and understand every configuration before applying it, with least-privilege roles: some (blocking access, expiration, deletion) can restrict access.
    - No warranty: everything is provided "as is."
