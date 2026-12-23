---
title: Gérer les notifications avec une Logic App
---

# Gérer les notifications avec une Logic App

*Azure · Logic Apps*

## Défi

Vous avez peut-être des Logic Apps qui surveillent ou analysent des charges de travail et envoient des notifications. Aujourd’hui, vous implémentez une action d’envoi de courriel dans chaque Logic App.

## Ce que fait la solution

Une Logic App peut appeler une **Logic App imbriquée**. Par exemple, si un secret ou un certificat de votre application est sur le point d’expirer ou a expiré, une Logic App peut notifier la partie prenante. L’objectif est d’appeler cette Logic App chaque fois que vous devez envoyer un courriel, pour ne pas avoir à implémenter l’envoi dans chaque Logic App.

Pour cela, la managed identity de la Logic App de notification a besoin de la permission **Mail.Send**, ce qui signifie qu’elle serait capable d’envoyer un courriel **au nom de n’importe qui**. Pour sécuriser cela, vous accordez cette permission avec **RBAC for Applications dans Exchange Online**, avec une étendue de ressources : seule cette managed identity peut envoyer un courriel, et seulement depuis une boîte aux lettres.

## Implémentation de la solution

### Étapes

#### Étape 1 : créer une Logic App de type Consommation

Déployez le template ARM dans votre souscription Azure : [Déployer dans Azure](https://portal.azure.com/#create/Microsoft.Template/uri/https%3A%2F%2Fraw.githubusercontent.com%2FMathiasMSFT%2FMyWiki%2Frefs%2Fheads%2Fmain%2FLogic-App%2FNotifications%2Fazuredeploy-notifications.json). Le template se trouve dans le [wiki de l’auteur](https://github.com/MathiasMSFT/MyWiki/tree/main/Logic-App/Notifications).

#### Étape 2 : noter les identifiants de la managed identity

Une **managed identity de type système** est créée. Notez son nom, son **appID** (ID d’application) et l’**ID d’objet** de son principal de service. Dans le centre d’administration Microsoft Entra, relevez ces valeurs dans la page **Applications d’entreprise**, et non dans Inscriptions d’applications, qui affiche d’autres valeurs.

!!! warning "N’accordez pas Mail.Send dans Microsoft Entra ID"
    N’affectez pas **Mail.Send** à cette managed identity dans Microsoft Entra ID (par exemple avec un script qui accorde le rôle d’application Graph). Les permissions attribuées avec RBAC for Applications s’appliquent **en plus** de celles accordées dans Microsoft Entra ID : un **Mail.Send** sans étendue accordé là annulerait l’effet de l’étendue de ressources. Si cette permission a déjà été accordée, retirez-la.

#### Étape 3 : créer le principal de service de la managed identity dans Exchange Online

Dans Exchange Online, le principal de service est un pointeur vers le principal de service existant dans Microsoft Entra ID : il ne peut pas être créé avec les seuls outils Exchange, et vous utilisez les identifiants notés à l’étape 2. Créez-le avec `New-ServicePrincipal`, en indiquant l’**AppId**, l’**ObjectId** et le **DisplayName**.

```powershell
# Install-Module ExchangeOnlineManagement
Connect-ExchangeOnline -UserPrincipalName <UserPrincipalName>

New-ServicePrincipal `
    -AppId <Application ID of the managed identity> `
    -ObjectId <Object ID of the service principal> `
    -DisplayName "IGA-Notifications"
```

#### Étape 4 : créer l’étendue de gestion

L’étendue définit les boîtes aux lettres que l’identité peut utiliser. Ici, elle cible la boîte aux lettres depuis laquelle les courriels seront envoyés, avec un filtre de destinataires sur son adresse de messagerie principale. Cette boîte aux lettres doit exister.

```powershell
New-ManagementScope `
    -Name "IGA-Notifications-Mailbox" `
    -RecipientRestrictionFilter "PrimarySmtpAddress -eq '<mailbox address>'"
```

#### Étape 5 : assigner le rôle Application Mail.Send avec l’étendue

Assignez le rôle **Application Mail.Send** au principal de service, limité à l’étendue de gestion. Ce rôle représente la permission Microsoft Graph **Mail.Send**.

```powershell
New-ManagementRoleAssignment `
    -Name "RBAC-IGA-Notifications-MailSend" `
    -App <Object ID of the service principal> `
    -Role "Application Mail.Send" `
    -CustomResourceScope "IGA-Notifications-Mailbox"
```

#### Étape 6 : tester l’autorisation

```powershell
Test-ServicePrincipalAuthorization -Identity <Object ID of the service principal> -Resource <mailbox address> | Format-Table
```

Le résultat montre l’étendue de ressources autorisée, et **InScope** vaut **True** si la permission s’applique à cette boîte aux lettres. Cette commande contourne le cache et n’inclut pas les permissions accordées séparément dans Microsoft Entra ID.

!!! info "Bon à savoir"
    - Les modifications des permissions d’application sont soumises à un cache qui varie **de 30 minutes à 2 heures**, selon l’utilisation récente de l’application.
    - Autodiscover n’est pas accessible quand vous utilisez des rôles d’application RBAC.
    - **Migration depuis une Application Access Policy ?** Microsoft indique que RBAC for Applications **remplace** les Application Access Policies. Les étapes de migration : créer une étendue de gestion qui pointe vers le groupe utilisé par la stratégie, créer le pointeur de principal de service, assigner le rôle avec l’étendue, retirer le consentement à la permission dans Microsoft Entra ID, puis supprimer l’Application Access Policy. Voir [Contrôle d’accès en fonction du rôle pour les applications dans Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac).

#### Étape 7 : appeler la Logic App depuis votre Logic App principale

Dans votre Logic App principale, ajoutez une action, recherchez **Logic App**, puis sélectionnez **Choose a Logic Apps workflow**.

![Panneau Add an action, avec la recherche Logic App et l’action Choose a Logic Apps workflow](images/call-logicapp-1.png){ loading=lazy }

Sélectionnez le workflow qui a un déclencheur **manual** (ici **IGA-Notifications**, avec le déclencheur *When_a_HTTP_request_is_received*), puis **Add action**.

![Panneau Select workflow with manual trigger, avec le workflow IGA-Notifications sélectionné](images/call-logicapp-2.png){ loading=lazy }

Renseignez ensuite les paramètres de l’action. Dans l’exemple de l’auteur, ce sont la boîte d’envoi (**MailFrom**), le destinataire (**SendTo**), l’**objet** (par exemple *Warning - Secrets/Certificates expiration*), le **corps** (**Body**) et **SaveToSentItems**.

## Résultat

Chaque Logic App qui doit envoyer un courriel appelle la Logic App de notification, au lieu d’implémenter l’envoi elle-même. La managed identity ne peut envoyer un courriel que depuis les boîtes aux lettres comprises dans l’étendue de son assignation de rôle : ici, la boîte aux lettres ciblée par l’étendue de gestion.

## En savoir plus

- [Contrôle d’accès en fonction du rôle pour les applications dans Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac)
- [Appeler, déclencher ou imbriquer des workflows avec des points de terminaison HTTP dans Azure Logic Apps](https://learn.microsoft.com/fr-fr/azure/logic-apps/logic-apps-http-endpoint)
- [Authentifier l’accès aux ressources Azure avec des identités managées dans Azure Logic Apps](https://learn.microsoft.com/fr-fr/azure/logic-apps/authenticate-with-managed-identity)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (wiki de l’auteur, qui utilise encore une Application Access Policy)
