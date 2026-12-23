---
title: Manage notifications with a Logic App
---

# Manage notifications with a Logic App

*Azure · Logic Apps*

## Challenge

You may have Logic Apps that monitor or analyze workloads and send notifications. Today, you implement an action to send an email in each Logic App.

## What the solution does

A Logic App can call a **nested Logic App**. For example, if a secret or certificate of your application is expiring or has expired, a Logic App can notify the relevant party. The goal is to call this Logic App whenever you need to send an email, so you don’t have to implement the sending in each Logic App.

For this, the managed identity of the notification Logic App needs the **Mail.Send** permission, which means it would be able to send an email **as anyone**. To secure this, you use an **Application Access Policy** in Exchange Online to allow only this managed identity to send an email, and only from one mailbox.

## Solution implementation

### Steps

#### Step 1: create a Consumption Logic App

Deploy the ARM template to your Azure subscription: [Deploy to Azure](https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2FMathiasMSFT%2FMyWiki%2Frefs%2Fheads%2Fmain%2FLogic-App%2FNotifications%2Fazuredeploy-notifications.json). The template is in the [author’s wiki](https://github.com/MathiasMSFT/MyWiki/tree/main/Logic-App/Notifications).

#### Step 2: note the managed identity

A **system-assigned managed identity** is created. Note down its name and its **appID** (not the objectID).

#### Step 3: assign the Mail.Send permission to the managed identity

Use this script:

```powershell
$TenantID = "<your tenantid>"
$GraphAppId = "00000003-0000-0000-c000-000000000000"
$DisplayNameMI = "<name of Logic App>"
$GraphPermission = "Mail.Send"

Connect-MgGraph -Scopes Application.Read.All,AppRoleAssignment.ReadWrite.All -TenantId $TenantID

$IdMI = Get-MgServicePrincipal -Filter "DisplayName eq '$DisplayNameMI'"

## Get assigned roles
Get-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $IdMI.Id

## Get Graph roles
$GraphServicePrincipal = Get-MgServicePrincipal -Filter "appId eq '$GraphAppId'"
$AppRole = $GraphServicePrincipal.AppRoles | Where-Object {$_.Value -eq $GraphPermission -and $_.AllowedMemberTypes -contains "Application"}

$AppRole

$params = @{
	principalId = $IdMI.Id
	resourceId = $GraphAppId
    appRoleId = $($AppRole.Id)
}

## Add permission to Managed Identity
New-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $IdMI.Id -ResourceId $GraphServicePrincipal.Id -PrincipalId $IdMI.Id -AppRoleId $AppRole.Id

## Get assigned roles
Get-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $IdMI.Id
```

#### Step 4: create a mail-enabled security group and a mailbox

Create an email account and add it to a **mail-enabled security group**. You can create the group in the Microsoft 365 admin center, under **Teams & groups > Active teams & groups > Security groups > Add a mail-enabled security group**.

![Microsoft 365 admin center, Active teams and groups page, Security groups tab, with the Add a mail-enabled security group button](images/create-mail-enabledsg.png){ loading=lazy }

#### Step 5: create the Application Access Policy

Create an Application Access Policy in Exchange Online with:

- **AppId**: the application ID of your managed identity;
- **PolicyScopeGroupId**: the email address of your mail-enabled security group.

```powershell
# Install-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName <UserPrincipalName>

New-ApplicationAccessPolicy `
    -AppId <AppId Of MI> `
    -PolicyScopeGroupId <emailaddress of mail-enabled security group> `
    -AccessRight RestrictAccess `
    -Description "Restrict IGA-Notifications managed identity"
```

!!! info "Good to know"
    - The script above grants a **Microsoft Graph application permission**: that’s why the access policy in step 5 matters, to limit the identity to a single mailbox.
    - Microsoft states that **RBAC for Applications in Exchange Online replaces Application Access Policies**. For a new deployment, prefer that mechanism: see [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac).

#### Step 6: call the Logic App from your main Logic App

In your main Logic App, add an action, search for **Logic App**, then select **Choose a Logic Apps workflow**.

![Add an action pane, with the search for Logic App and the Choose a Logic Apps workflow action](images/call-logicapp-1.png){ loading=lazy }

Select the workflow that has a **manual** trigger (here **IGA-Notifications**, with the trigger *When_a_HTTP_request_is_received*), then **Add action**.

![Select workflow with manual trigger pane, with the IGA-Notifications workflow selected](images/call-logicapp-2.png){ loading=lazy }

Then fill in the parameters of the action. In the author’s example, they are the sender mailbox (**MailFrom**), the recipient (**SendTo**), the **Subject** (for example *Warning - Secrets/Certificates expiration*), the **Body**, and **SaveToSentItems**.

## Result

Every Logic App that needs to send an email calls the notification Logic App, instead of implementing the sending itself. The managed identity can only send an email from the mailbox in the scope of the Application Access Policy.

## Learn more

- [Call, trigger, or nest workflows with HTTP endpoints in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-http-endpoint)
- [Authenticate access to Azure resources with managed identities in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity)
- [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (the author’s wiki)
