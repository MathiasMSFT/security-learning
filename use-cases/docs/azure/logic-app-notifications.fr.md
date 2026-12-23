---
title: Gérer les notifications avec une Logic App
---

# Gérer les notifications avec une Logic App

*Azure · Logic Apps*

## Défi

Vous avez peut-être des Logic Apps qui surveillent ou analysent des charges de travail et envoient des notifications. Aujourd’hui, vous implémentez une action d’envoi de courriel dans chaque Logic App.

## Ce que fait la solution

Une Logic App peut appeler une **Logic App imbriquée**. Par exemple, si un secret ou un certificat de votre application est sur le point d’expirer ou a expiré, une Logic App peut notifier la partie prenante. L’objectif est d’appeler cette Logic App chaque fois que vous devez envoyer un courriel, pour ne pas avoir à implémenter l’envoi dans chaque Logic App.

Pour cela, la managed identity de la Logic App de notification a besoin de la permission **Mail.Send**, ce qui signifie qu’elle serait capable d’envoyer un courriel **au nom de n’importe qui**. Pour sécuriser cela, vous utilisez une **Application Access Policy** dans Exchange Online afin d’autoriser uniquement cette managed identity à envoyer un courriel, et seulement depuis une boîte aux lettres.

## Implémentation de la solution

### Étapes

#### Étape 1 : créer une Logic App de type Consommation

Déployez le template ARM dans votre souscription Azure : [Déployer dans Azure](https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2FMathiasMSFT%2FMyWiki%2Frefs%2Fheads%2Fmain%2FLogic-App%2FNotifications%2Fazuredeploy-notifications.json). Le template se trouve dans le [wiki de l’auteur](https://github.com/MathiasMSFT/MyWiki/tree/main/Logic-App/Notifications).

#### Étape 2 : noter la managed identity

Une **managed identity de type système** est créée. Notez son nom et son **appID** (pas l’objectID).

#### Étape 3 : assigner la permission Mail.Send à la managed identity

Utilisez ce script :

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

#### Étape 4 : créer un groupe de sécurité à extension messagerie et une boîte aux lettres

Créez un compte de messagerie et ajoutez-le à un **groupe de sécurité à extension messagerie**. Vous pouvez créer le groupe dans le centre d’administration Microsoft 365, sous **Équipes et groupes > Équipes et groupes actifs > Groupes de sécurité > Ajouter un groupe de sécurité à extension messagerie**.

![Centre d’administration Microsoft 365, page Équipes et groupes actifs, onglet Groupes de sécurité, avec le bouton Ajouter un groupe de sécurité à extension messagerie](images/create-mail-enabledsg.png){ loading=lazy }

#### Étape 5 : créer l’Application Access Policy

Créez une Application Access Policy dans Exchange Online avec :

- **AppId** : l’ID d’application de votre managed identity ;
- **PolicyScopeGroupId** : l’adresse de messagerie de votre groupe de sécurité à extension messagerie.

```powershell
# Install-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName <UserPrincipalName>

New-ApplicationAccessPolicy `
    -AppId <AppId Of MI> `
    -PolicyScopeGroupId <emailaddress of mail-enabled security group> `
    -AccessRight RestrictAccess `
    -Description "Restrict IGA-Notifications managed identity"
```

!!! info "Bon à savoir"
    - Le script ci-dessus accorde une **permission d’application Microsoft Graph** : c’est pourquoi la stratégie d’accès de l’étape 5 est importante, pour limiter l’identité à une seule boîte aux lettres.
    - Microsoft indique que **RBAC for Applications in Exchange Online remplace les Application Access Policies**. Pour un nouveau déploiement, privilégiez ce mécanisme : voir [Contrôle d’accès en fonction du rôle pour les applications dans Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac).

#### Étape 6 : appeler la Logic App depuis votre Logic App principale

Dans votre Logic App principale, ajoutez une action, recherchez **Logic App**, puis sélectionnez **Choose a Logic Apps workflow**.

![Panneau Add an action, avec la recherche Logic App et l’action Choose a Logic Apps workflow](images/call-logicapp-1.png){ loading=lazy }

Sélectionnez le workflow qui a un déclencheur **manual** (ici **IGA-Notifications**, avec le déclencheur *When_a_HTTP_request_is_received*), puis **Add action**.

![Panneau Select workflow with manual trigger, avec le workflow IGA-Notifications sélectionné](images/call-logicapp-2.png){ loading=lazy }

Renseignez ensuite les paramètres de l’action. Dans l’exemple de l’auteur, ce sont la boîte d’envoi (**MailFrom**), le destinataire (**SendTo**), l’**objet** (par exemple *Warning - Secrets/Certificates expiration*), le **corps** (**Body**) et **SaveToSentItems**.

## Résultat

Chaque Logic App qui doit envoyer un courriel appelle la Logic App de notification, au lieu d’implémenter l’envoi elle-même. La managed identity ne peut envoyer un courriel que depuis la boîte aux lettres comprise dans le périmètre de l’Application Access Policy.

## En savoir plus

- [Appeler, déclencher ou imbriquer des workflows avec des points de terminaison HTTP dans Azure Logic Apps](https://learn.microsoft.com/fr-fr/azure/logic-apps/logic-apps-http-endpoint)
- [Authentifier l’accès aux ressources Azure avec des identités managées dans Azure Logic Apps](https://learn.microsoft.com/fr-fr/azure/logic-apps/authenticate-with-managed-identity)
- [Contrôle d’accès en fonction du rôle pour les applications dans Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (wiki de l’auteur)
