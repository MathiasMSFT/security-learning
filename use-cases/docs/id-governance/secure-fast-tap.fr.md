---
title: Obtenir un TAP rapidement et de manière sécuritaire
---

# Obtenir un TAP rapidement et de manière sécuritaire

*ID Governance*

## Défi

Aujourd’hui, lorsqu’un utilisateur arrive dans l’entreprise, l’organisation doit lui communiquer son identifiant et son mot de passe. Ce mot de passe est peut-être connu de plusieurs personnes, ou transite de manière non sécuritaire.

## Ce que fait la solution

Elle permet à un **manager** de demander un **Temporary Access Pass (TAP)** pour l’employé. Le TAP est envoyé de manière sécuritaire, par un courriel chiffré. Le manager connaît mieux l’employé que le helpdesk : la vérification d’identité est donc plus facile.

Aucun humain, ni au helpdesk ni parmi les managers, n’a le privilège requis pour générer un TAP.

## Implémentation de la solution

### Prérequis

- Un **groupe Entra ID**.
- Une **licence ID Governance**.
- Une **souscription Azure**.
- Une **règle de flux de messagerie Exchange** (règle de transport) qui **chiffre le courriel sortant** : le TAP est envoyé par courriel chiffré.

### Étapes

#### Étape 1 : assigner le groupe à la méthode d’authentification TAP

Avant qu’un utilisateur puisse se connecter avec un TAP, la méthode doit être activée dans la stratégie des méthodes d’authentification, et vous choisissez quels utilisateurs et groupes peuvent s’en servir.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de la stratégie d’authentification**.
2. Allez dans **Entra ID > Méthodes d’authentification > Stratégies**.
3. Dans la liste des méthodes, sélectionnez **Temporary Access Pass**.
4. Sélectionnez **Activer**, puis choisissez les utilisateurs et groupes à inclure : sélectionnez votre **groupe Entra ID**.
5. (Facultatif) Sélectionnez **Configurer** pour modifier les paramètres par défaut du TAP, puis **Mettre à jour**.
6. Sélectionnez **Enregistrer** pour appliquer la stratégie.

??? note "Paramètres configurables du TAP (valeurs par défaut)"
    - **Durée de vie minimale** : 1 heure (de 10 à 43 200 minutes, soit 30 jours).
    - **Durée de vie maximale** : 8 heures (de 10 à 43 200 minutes).
    - **Durée de vie par défaut** : 1 heure (de 10 à 43 200 minutes) ; un TAP individuel peut la remplacer, dans les limites minimale et maximale.
    - **Usage unique** : Faux par défaut. Si vous l’imposez dans la stratégie, tous les TAP créés dans le tenant sont à usage unique.
    - **Longueur** : 8 caractères par défaut (de 8 à 48).

#### Étape 2 : créer un catalogue pour les activités opérationnelles

Un catalogue est un conteneur de ressources et de packages d’accès. Créez-en un pour regrouper ce qui relève de ces activités, par exemple **Activités opérationnelles**.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de la gouvernance des identités** (*Identity Governance Administrator*).
2. Allez dans **ID Governance > Catalogues**.
3. Sélectionnez **Nouveau catalogue**.
4. Saisissez un nom unique, par exemple **Activités opérationnelles**, et une description.
5. Réglez **Activé** sur **Oui** si vous voulez que les packages d’accès du catalogue puissent être demandés dès leur création. Laissez **Activé pour les utilisateurs externes** sur **Non** si les packages de ce catalogue ne concernent que des utilisateurs déjà dans l’annuaire.
6. Sélectionnez **Créer**.

#### Étape 3 : créer une custom extension dans ce catalogue

Une custom extension relie une Logic App Azure à un catalogue : elle pourra ensuite être appelée depuis les stratégies des packages d’accès de ce catalogue. Cette fonctionnalité exige une licence Microsoft Entra ID Governance ou Microsoft Entra Suite.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de la gouvernance des identités**. Les rôles à moindre privilège incluent aussi propriétaire du catalogue et propriétaire du groupe de ressources.
2. Allez dans **ID Governance > Catalogues**, puis sélectionnez le catalogue **Activités opérationnelles**.
3. Dans le menu de gauche, sélectionnez **Extensions personnalisées**, puis **Ajouter une extension personnalisée**.
4. Onglet **Informations de base** : saisissez le nom de l’extension, qui doit être le nom de la Logic App que vous liez, et une description du workflow.
5. Onglet **Type d’extension** : choisissez le type qui correspond à l’étape de la stratégie où l’extension sera appelée.
    - ✅**Workflow de demande** : prend en charge les étapes *la demande de package d’accès est créée*, *la demande est approuvée*, *l’affectation est accordée* et *l’affectation est supprimée*. Ce type prend en charge *Lancer et attendre*.
    - **Pré-expiration** : prend en charge les étapes *14 jours avant l’expiration de l’affectation* et *1 jour avant l’expiration*. Ce type ne prend pas en charge *Lancer et attendre*.
6. Onglet **Configuration de l’extension** : choisissez le comportement.
    - ✅**Lancer et continuer** : l’action de la stratégie déclenche la Logic App, puis le processus du package d’accès continue.
    - **Lancer et attendre** : le processus est suspendu jusqu’à ce que la Logic App termine sa tâche et qu’une action de reprise soit envoyée. Sans réponse pendant le délai défini, le processus est considéré comme un échec.
7. Onglet **Détails** : choisissez de créer une nouvelle Logic App (valeur par défaut) ou d’utiliser une Logic App existante de type plan Consommation. Dans les deux cas, indiquez :
    - une **souscription Azure**
    - un **groupe de ressources** qui dispose des autorisations de création de ressources Logic App, si vous créez une nouvelle Logic App.
8. Onglet **Vérifier + créer** : contrôlez le résumé, puis sélectionnez **Créer**.

L’extension apparaît alors dans l’onglet **Extensions personnalisées** du catalogue, et vous pouvez l’appeler dans les stratégies des packages d’accès.

!!! info "Bon à savoir"
    Une nouvelle Logic App créée depuis cet assistant démarre **vide** : il faut ensuite modifier sa définition dans le concepteur de Logic App. Le chemin `/subscriptions/{SubscriptionId}/resourceGroups/{RG Name}/providers/Microsoft.Logic/workflows/{Logicapp Name}` ne peut pas dépasser 150 caractères.

#### La Logic App

Voici le flux de la Logic App liée à la custom extension.

![Flux de la Logic App : déclencheur manuel, initialisation d’une variable HTML, condition, puis récupération du courriel du manager, génération du TAP, construction du message HTML et envoi du TAP au manager](images/secure-fast-tap-logic-app.png){ loading=lazy }

1. **manual** : le déclencheur de la Logic App.
2. **Initialize html** : initialise la variable qui contiendra le corps du courriel.
3. **Condition – If AP = IGA-TAP** : le flux ne s’exécute que si la condition est vraie. Dans le cas contraire (**False**), aucune action n’est exécutée.
4. Si la condition est vraie (**True**) :
    1. **HTTP – Get mail of manager** : récupère l’adresse de courriel du manager.
    2. **HTTP – Generate TAP – 1h** : génère le TAP, avec une durée de vie de 1 heure.
    3. **Append html** puis **Append html – close** : construisent le corps HTML du message qui contient le TAP.
    4. **HTTP – Send TAP to manager** : envoie le TAP au manager, par courriel.

!!! info "Sécurité : une stratégie OAuth protège la Logic App"
    Une **stratégie d’autorisation OAuth** est définie sur le déclencheur de la Logic App : seule l’**application Entitlement Management** peut l’exécuter. Les appels de Microsoft Entra ID Governance vers une Logic App sont autorisés avec des **jetons d’accès Microsoft Entra** ; les jetons de type *proof-of-possession* (PoP) sont utilisés par défaut pour les extensions créées depuis l’interface. Microsoft recommande aussi de **désactiver l’autorisation par signature d’accès partagé (SAS)** : elle est désactivée par défaut pour les Logic Apps créées depuis l’assistant des extensions personnalisées après le 29 avril 2024.

!!! info "Identité d’exécution : une managed identity"
    Le flux est exécuté par une **managed identity** (identité managée) : il n’y a ni secret ni certificat à gérer, et Microsoft recommande d’utiliser une identité managée pour authentifier les appels d’une Logic App liée à une custom extension.

    Pour envoyer un courriel, l’identité managée a besoin de la permission d’application Microsoft Graph **Mail.Send**, qui lui permettrait d’envoyer un courriel **au nom de n’importe qui**. Pour limiter ce risque, une **Application Access Policy** dans Exchange Online restreint cette identité à **une seule boîte aux lettres**, portée par un groupe de sécurité à extension messagerie.

    Le guide [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (wiki de l’auteur) décrit cette mise en place : création de la Logic App Consommation et de son identité managée système, attribution de **Mail.Send** par script, création du groupe de sécurité à extension messagerie avec sa boîte aux lettres, puis création de la stratégie d’accès (`New-ApplicationAccessPolicy` avec `RestrictAccess`). L’envoi du courriel peut aussi passer par une Logic App de notification dédiée, appelée par les autres Logic Apps, pour ne pas répéter cette configuration.

    Microsoft indique que **RBAC for Applications in Exchange Online remplace les Application Access Policies**. Pour un nouveau déploiement, privilégiez ce mécanisme : voir [Role Based Access Control for Applications in Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac).

!!! note "Détails à venir"
    Les détails de chaque action (appels HTTP, permissions, contenu du message) sont en cours de rédaction.

#### Étape 4 : créer le package d’accès « Request a TAP »

Un package d’accès doit être dans un catalogue, et il n’est pas possible de le déplacer vers un autre catalogue après sa création : créez-le donc directement dans le catalogue **Activités opérationnelles**.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de la gouvernance des identités**. Les rôles à moindre privilège incluent aussi propriétaire du catalogue et gestionnaire de packages d’accès.
2. Allez dans **ID Governance > Gestion des droits d’accès > Package d’accès**, puis sélectionnez **Nouveau package d’accès**.
3. Onglet **Informations de base** : saisissez le nom **Request a TAP** et une description (les utilisateurs voient ces informations quand ils soumettent une demande). Dans la liste **Catalogue**, sélectionnez **Activités opérationnelles**, puis **Suivant : Rôles de ressource**.
4. Onglet **Rôles de ressource** : sélectionnez le type de ressource **Groupes et Teams**, puis, dans le panneau qui s’affiche, choisissez le **groupe Entra ID créé aux prérequis et assigné à la méthode TAP à l’étape 1**. Dans la liste **Rôle**, sélectionnez **Membre**. Les identités qui demandent et reçoivent le package deviennent ainsi membres du groupe, ce qui leur permet d’utiliser le TAP. Sélectionnez ensuite **Suivant : Demandes**.
5. Onglet **Demandes** : créez la première stratégie, qui précise qui peut demander le package, avec ses paramètres d’approbation et de cycle de vie.

    !!! tip "Renommez la stratégie"
        **Initial Policy** est le nom attribué par défaut à cette première stratégie. Il est recommandé de le changer pour **Self-Assignment** : c’est beaucoup plus parlant.

6. Onglet **Cycle de vie** : activez l’expiration.
    - Dans la section **Expiration**, réglez **Les affectations de package d’accès expirent** sur **Nombre de jours**, puis saisissez **1**.
    - Laissez **Les utilisateurs peuvent demander une chronologie spécifique** sur **Non** : l’utilisateur ne peut pas choisir de période.
    - Sélectionnez **Afficher les paramètres d’expiration avancés** et laissez **Autoriser les utilisateurs à étendre l’accès** sur **Non** : l’utilisateur ne peut pas étendre cet accès.

    L’objectif est de pouvoir retirer cette méthode offerte à l’employé : à l’expiration de l’affectation, l’accès accordé par le package est retiré.

7. Onglet **Extensions personnalisées** : appelez la custom extension depuis la stratégie.
    - Dans le menu **Étape**, sélectionnez **La demande est créée** (*Request is created*).
    - Dans le menu **Extension personnalisée**, sélectionnez la custom extension (Logic App) que vous avez créée à l’étape 3. Elle doit être de type **Workflow de demande**, le type qui prend en charge cette étape.

Tout package d’accès doit avoir au moins une stratégie pour que des identités puissent y être affectées. Vous pourrez ensuite ajouter d’autres stratégies, ajouter ou retirer des rôles de ressource et modifier le paramètre « masqué ».

!!! note "Paramètres du package à venir"
    La stratégie de demande (qui peut demander et pour qui) est en cours de rédaction.

!!! note "Étapes suivantes à venir"
    Les étapes suivantes sont en cours de rédaction.

## Résultat

En moins d’une minute, le nouvel employé peut se connecter avec un TAP, puis changer son mot de passe, ajouter des méthodes MFA et travailler.

!!! info "Bon à savoir"
    - Selon Microsoft Learn, un TAP permet d’**enregistrer des méthodes d’authentification sans mot de passe**, comme une clé d’accès (FIDO2). C’est ce qui permet à l’employé d’ajouter ses propres méthodes.
    - Dans les forces d’authentification intégrées, un TAP (à usage unique ou multiple) satisfait la force **Authentification multifacteur**. Il ne fait **pas** partie des forces **Sans mot de passe** ni **Résistante à l’hameçonnage** : ce sont les méthodes qu’il permet d’enregistrer, comme une clé d’accès (FIDO2), qui peuvent satisfaire ces forces.

## En savoir plus

- [Configurer un Temporary Access Pass](https://learn.microsoft.com/fr-fr/entra/identity/authentication/howto-authentication-temporary-access-pass)
- [Créer et gérer un catalogue de ressources dans la gestion des droits d’accès](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-catalog-create)
- [Déclencher des Logic Apps avec des extensions personnalisées dans la gestion des droits d’accès](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-logic-apps-integration)
- [Créer un package d’accès dans la gestion des droits d’accès](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-create)
- [Modifier les paramètres de cycle de vie d’un package d’accès](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-lifecycle-policy)
- [Définir des règles de flux de messagerie pour chiffrer les messages électroniques](https://learn.microsoft.com/fr-fr/purview/define-mail-flow-rules-to-encrypt-email)
- [Bonnes pratiques pour sécuriser l’extensibilité des extensions personnalisées vers Azure Logic Apps](https://learn.microsoft.com/fr-fr/entra/id-governance/custom-extension-security)
- [Contrôle d’accès en fonction du rôle pour les applications dans Exchange Online](https://learn.microsoft.com/fr-fr/exchange/permissions-exo/application-rbac)
- [How to manage notification with Logic App](https://github.com/MathiasMSFT/MyWiki/blob/main/Logic-App/Notifications/README.md) (wiki de l’auteur)
- [Forces d’authentification de l’accès conditionnel](https://learn.microsoft.com/fr-fr/entra/identity/authentication/concept-authentication-strengths)
