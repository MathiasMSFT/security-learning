---
title: Manage notifications with a Logic App
---

# Manage notifications with a Logic App

*Azure · Logic Apps*

## Challenge

You may have Logic Apps that monitor or analyze workloads and send notifications. Today, you implement an action to send an email in each Logic App.

## What the solution does

A Logic App can call a **nested Logic App**. For example, if a secret or certificate of your application is expiring or has expired, a Logic App can notify the relevant party. The goal is to call this Logic App whenever you need to send an email, so you don’t have to implement the sending in each Logic App.

For this, the managed identity of the notification Logic App needs the **Mail.Send** permission, which means it would be able to send an email **as anyone**. To secure this, you grant this permission with **RBAC for Applications in Exchange Online**, with a resource scope: only this managed identity can send an email, and only from one mailbox.

## Solution implementation

### Steps

#### Step 1: create a Consumption Logic App

Deploy the ARM template to your Azure subscription: [Deploy to Azure](https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2FMathiasMSFT%2FMyWiki%2Frefs%2Fheads%2Fmain%2FLogic-App%2FNotifications%2Fazuredeploy-notifications.json). The template is in the [author’s wiki](https://github.com/MathiasMSFT/MyWiki/tree/main/Logic-App/Notifications).

#### Step 2: note the identifiers of the managed identity

A **system-assigned managed identity** is created. Note down its name, its **appID** (Application ID) and the **Object ID** of its service principal. In the Microsoft Entra admin center, take these values from the **Enterprise applications** page, not from App registrations, which show different values.

!!! warning "Don’t grant Mail.Send in Microsoft Entra ID"
    Don’t assign **Mail.Send** to this managed identity in Microsoft Entra ID (for example with a script that grants the Graph application role). Permissions assigned with RBAC for Applications act **in addition to** those granted in Microsoft Entra ID: an unscoped **Mail.Send** there would cancel the effect of the resource scope. If this permission was already granted, remove it.

#### Step 3: create the service principal of the managed identity in Exchange Online

In Exchange Online, the service principal is a pointer to the existing service principal in Microsoft Entra ID: it can’t be created with Exchange tools alone, and you use the identifiers noted in step 2. Create it with `New-ServicePrincipal`, providing the **AppId**, the **ObjectId**, and the **DisplayName**.

```powershell
# Install-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName <UserPrincipalName>

New-ServicePrincipal `
    -AppId <Application ID of the managed identity> `
    -ObjectId <Object ID of the service principal> `
    -DisplayName "IGA-Notifications"
```

#### Step 4: create the management scope

The scope defines the mailboxes the identity can use. Here, it targets the mailbox from which emails will be sent, with a recipient filter on its primary email address. This mailbox must exist.

```powershell
New-ManagementScope `
    -Name "IGA-Notifications-Mailbox" `
    -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<mailbox address>'"
```

#### Step 5: assign the Application Mail.Send role with the scope

Assign the **Application Mail.Send** role to the service principal, restricted to the management scope. This role represents the **Mail.Send** Microsoft Graph permission.

```powershell
New-ManagementRoleAssignment `
    -Name "RBAC-IGA-Notifications-MailSend" `
    -App <Object ID of the service principal> `
    -Role "Application Mail.Send" `
    -CustomResourceScope "IGA-Notifications-Mailbox"
```

#### Step 6: test the authorization

```powershell
Test-ServicePrincipalAuthorization -Identity <Object ID of the service principal> -Resource <mailbox address> | Format-Table
```

The result shows the allowed resource scope, and **InScope** is **True** if the permission applies to this mailbox. This command bypasses the cache and doesn’t include permissions granted separately in Microsoft Entra ID.

!!! info "Good to know"
    - Changes to application permissions are subject to a cache that varies between **30 minutes and 2 hours**, depending on the recent usage of the application.
    - Autodiscover isn’t accessible when you use RBAC application roles.
    - **Migrating from an Application Access Policy?** Microsoft states that RBAC for Applications **replaces** Application Access Policies. The migration steps are: create a management scope that points to the group used by the policy, create the service principal pointer, assign the role with the scope, remove the consent to the permission in Microsoft Entra ID, then remove the Application Access Policy. See [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac).

#### Step 7: call the Logic App from your main Logic App

In your main Logic App, add an action, search for **Logic App**, then select **Choose a Logic Apps workflow**.

![Add an action pane, with the search for Logic App and the Choose a Logic Apps workflow action](images/call-logicapp-1.png){ loading=lazy }

Select the workflow that has a **manual** trigger (here **IGA-Notifications**, with the trigger *When_a_HTTP_request_is_received*), then **Add action**.

![Select workflow with manual trigger pane, with the IGA-Notifications workflow selected](images/call-logicapp-2.png){ loading=lazy }

Then fill in the parameters of the action. In the author’s example, they are the sender mailbox (**MailFrom**), the recipient (**SendTo**), the **Subject** (for example *Warning - Secrets/Certificates expiration*), the **Body**, and **SaveToSentItems**.

## Result

Every Logic App that needs to send an email calls the notification Logic App, instead of implementing the sending itself. The managed identity can only send an email from the mailboxes in the scope of its role assignment: here, the mailbox targeted by the management scope.

## Learn more

- [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [Call, trigger, or nest workflows with HTTP endpoints in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-http-endpoint)
- [Authenticate access to Azure resources with managed identities in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (the author’s wiki, which still uses an Application Access Policy)
