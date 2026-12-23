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
- An **ID Governance license**.
- An **Azure subscription**.
- An **Exchange mail flow rule** (transport rule) that **encrypts outgoing email**: the TAP is sent in an encrypted email.

### Steps

#### Step 1: assign the group to the TAP authentication method

Before users can sign in with a TAP, the method must be enabled in the Authentication methods policy, and you choose which users and groups can use it.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an **Authentication Policy Administrator**.
2. Browse to **Entra ID > Authentication methods > Policies**.
3. From the list of methods, select **Temporary Access Pass**.
4. Select **Enable**, then choose the users and groups to include: select your **Microsoft Entra ID group**.
5. (Optional) Select **Configure** to change the default TAP settings, then **Update**.
6. Select **Save** to apply the policy.

??? note "Configurable TAP settings (default values)"
    - **Minimum lifetime**: 1 hour (10 to 43,200 minutes, that is 30 days).
    - **Maximum lifetime**: 8 hours (10 to 43,200 minutes).
    - **Default lifetime**: 1 hour (10 to 43,200 minutes); an individual pass can override it, within the minimum and maximum lifetime.
    - **One-time use**: False by default. If you enforce it in the policy, all passes created in the tenant are one-time use.
    - **Length**: 8 characters by default (8 to 48).

#### Step 2: create a catalog for operational activities

A catalog is a container of resources and access packages. Create one to group what relates to these activities, for example **Operational activities**.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an **Identity Governance Administrator**.
2. Browse to **ID Governance > Catalogs**.
3. Select **New catalog**.
4. Enter a unique name, for example **Operational activities**, and a description.
5. Set **Enabled** to **Yes** if you want the access packages in the catalog to be available to request as soon as they’re created. Leave **Enabled for external users** set to **No** if the packages in this catalog only concern users already in the directory.
6. Select **Create**.

#### Step 3: create a custom extension in this catalog

A custom extension links an Azure Logic App to a catalog: it can then be called from the access package policies of this catalog. This feature requires a Microsoft Entra ID Governance or Microsoft Entra Suite license.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an **Identity Governance Administrator**. Least privilege roles also include Catalog owner and Resource group owner.
2. Browse to **ID Governance > Catalogs**, then select the **Operational activities** catalog.
3. In the left menu, select **Custom Extensions**, then **Add a Custom Extension**.
4. **Basics** tab: enter the name of the extension, which should be the name of the Logic App you’re linking, and a description of the workflow.
5. **Extension Type** tab: choose the type that matches the policy stage where the extension will be called.
    - ✅**Request workflow**: supports the stages *access package request is created*, *request is approved*, *assignment is granted*, and *assignment is removed*. This type supports *Launch and wait*.
    - **Pre-expiration workflow**: supports the stages *14 days before assignment expiry* and *1 day before expiration*. This type doesn’t support *Launch and wait*.
6. **Extension Configuration** tab: choose the behavior.
    - ✅**Launch and continue**: the policy action triggers the Logic App, then the access package process continues.
    - **Launch and wait**: the process is paused until the Logic App completes its task and a resume action is sent. If no response comes back within the defined wait time, the process is considered a failure.
7. **Details** tab: choose whether to create a new Logic App (default) or use an existing consumption plan Logic App. In both cases, provide:
    - an **Azure subscription**
    - a **resource group** that has Logic App resource creation permissions, if you create a new Logic App.
8. **Review and Create** tab: review the summary, then select **Create**.

The extension then appears in the **Custom Extensions** tab of the catalog, and you can call it in access package policies.

!!! info "Good to know"
    A new Logic App created from this wizard starts **blank**: you then need to edit its definition in the Logic App designer. The path `/subscriptions/{SubscriptionId}/resourceGroups/{RG Name}/providers/Microsoft.Logic/workflows/{Logicapp Name}` can’t exceed 150 characters.

#### The Logic App

Here is the flow of the Logic App linked to the custom extension.

![Logic App flow: manual trigger, initialize an HTML variable, condition, then get the manager’s mail, generate the TAP, build the HTML message, and send the TAP to the manager](images/secure-fast-tap-logic-app.png){ loading=lazy }

1. **manual**: the trigger of the Logic App.
2. **Initialize html**: initializes the variable that will hold the body of the email.
3. **Condition – If AP = IGA-TAP**: the flow only runs if the condition is true. Otherwise (**False**), no action runs.
4. If the condition is true (**True**):
    1. **HTTP – Get mail of manager**: gets the manager’s email address.
    2. **HTTP – Generate TAP – 1h**: generates the TAP, with a lifetime of 1 hour.
    3. **Append html** then **Append html – close**: build the HTML body of the message that contains the TAP.
    4. **HTTP – Send TAP to manager**: sends the TAP to the manager by email.

!!! info "Security: an OAuth policy protects the Logic App"
    An **OAuth authorization policy** is defined on the Logic App trigger: only the **Entitlement Management application** can run it. Calls from Microsoft Entra ID Governance to a Logic App are authorized with **Microsoft Entra access tokens**; *proof-of-possession* (PoP) tokens are used by default for extensions created from the user interface. Microsoft also recommends **disabling the shared access signature (SAS) authorization scheme**: it’s disabled by default for Logic Apps created from the custom extensions wizard after April 29, 2024.

!!! info "Execution identity: a managed identity"
    The flow is run by a **managed identity**: there’s no secret or certificate to manage, and Microsoft recommends using a managed identity to authenticate the calls of a Logic App linked to a custom extension.

    To send an email, the managed identity needs the **Mail.Send** Microsoft Graph application permission, which would let it send an email **as anyone**. To limit this risk, an **Application Access Policy** in Exchange Online restricts this identity to **a single mailbox**, held by a mail-enabled security group.

    The guide [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (the author’s wiki) describes this setup: creating the Consumption Logic App and its system-assigned managed identity, granting **Mail.Send** by script, creating the mail-enabled security group with its mailbox, then creating the access policy (`New-ApplicationAccessPolicy` with `RestrictAccess`). Sending the email can also go through a dedicated notification Logic App, called by the other Logic Apps, so this configuration isn’t repeated.

    Microsoft states that **RBAC for Applications in Exchange Online replaces Application Access Policies**. For a new deployment, prefer that mechanism: see [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac).

!!! note "Details coming soon"
    The details of each action (HTTP calls, permissions, message content) are being written.

#### Step 4: create the "Request a TAP" access package

An access package must be in a catalog, and you can’t move it to another catalog after it’s created: create it directly in the **Operational activities** catalog.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an **Identity Governance Administrator**. Least privilege roles also include Catalog owner and Access package manager.
2. Browse to **ID Governance > Entitlement management > Access package**, then select **New access package**.
3. **Basics** tab: enter the name **Request a TAP** and a description (users see this information when they submit a request). In the **Catalog** list, select **Operational activities**, then **Next: Resource roles**.
4. **Resource roles** tab: select the **Groups and Teams** resource type, then, in the panel that appears, choose the **Microsoft Entra ID group created in the prerequisites and assigned to the TAP method in step 1**. In the **Role** list, select **Member**. Identities who request and receive the package thus become members of the group, which lets them use the TAP. Then select **Next: Requests**.
5. **Requests** tab: create the initial policy, which specifies who can request the package, with its approval and lifecycle settings.

    !!! tip "Rename the policy"
        **Initial Policy** is the name assigned by default to this first policy. It’s recommended to change it to **Self-Assignment**: it’s much more meaningful.

6. **Lifecycle** tab: enable expiration.
    - In the **Expiration** section, set **Access package assignments expire** to **Number of days**, then enter **1**.
    - Leave **Users can request specific timeline** set to **No**: the user can’t choose a period.
    - Select **Show advanced expiration settings** and leave **Allow users to extend access** set to **No**: the user can’t extend this access.

    The goal is to be able to remove this method offered to the employee: when the assignment expires, the access granted by the package is removed.

7. **Custom Extensions** tab: call the custom extension from the policy.
    - In the **Stage** menu, select **Request is created**.
    - In the **Custom Extension** menu, select the custom extension (Logic App) you created in step 3. It must be of the **Request workflow** type, the type that supports this stage.

Every access package must have at least one policy for identities to be assigned to it. You can then add more policies, add or remove resource roles, and change the hidden setting.

!!! note "Package settings coming soon"
    The request policy (who can request and for whom) is being written.

!!! note "Next steps coming soon"
    The next steps are being written.

## Result

In less than one minute, the new employee can sign in with a TAP, then change their password, add MFA methods, and get to work.

!!! info "Good to know"
    - According to Microsoft Learn, a TAP lets you **register passwordless authentication methods**, such as a passkey (FIDO2). This is what allows the employee to add their own methods.
    - In the built-in authentication strengths, a TAP (one-time use or multiple use) satisfies the **Multifactor authentication** strength. It isn’t part of the **Passwordless MFA** or **Phishing-resistant MFA** strengths: it’s the methods it lets you register, such as a passkey (FIDO2), that can satisfy those strengths.

## Learn more

- [Configure a Temporary Access Pass](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass)
- [Create and manage a catalog of resources in entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-catalog-create)
- [Trigger Logic Apps with custom extensions in entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-logic-apps-integration)
- [Create an access package in entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-create)
- [Change lifecycle settings for an access package](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-lifecycle-policy)
- [Define mail flow rules to encrypt email messages](https://learn.microsoft.com/en-us/purview/define-mail-flow-rules-to-encrypt-email)
- [Best practices for securing the custom extension extensibility to Azure Logic Apps](https://learn.microsoft.com/en-us/entra/id-governance/custom-extension-security)
- [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (the author’s wiki)
- [Conditional Access authentication strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
