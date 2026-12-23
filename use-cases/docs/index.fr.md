---
title: Accueil
---

<div class="use-case-hero" markdown>

# Cas d’usage : la valeur des solutions Microsoft Entra

Des scénarios concrets qui montrent ce que chaque solution apporte, avec la preuve que vous pouvez en montrer dans votre propre tenant. [← Retour à Microsoft Security Notes](https://mathiasmsft.github.io/security-learning/index.html)

*Pensé par un humain, écrit par une IA, validé par un humain*

</div>

!!! info "Comment lire ce site"
    - Chaque solution a une **vue d’ensemble** et **une page par cas d’usage**. Chaque cas suit le même gabarit : **défi → ce que fait la solution → implémentation de la solution → résultat → en savoir plus**. Les cas qui n’ont pas encore été repris gardent l’ancien gabarit, où l’implémentation et le résultat sont remplacés par une **preuve à montrer**.
    - Toute description du comportement d’un produit vient de **[Microsoft Learn](https://learn.microsoft.com/fr-fr/)** et est citée dans les sections *En savoir plus* et *Sources* de chaque page.
    - Les scénarios sont **illustratifs** : aucun client réel, **aucun chiffre de gain** n’est avancé. La valeur se démontre avec les preuves listées, dans votre propre tenant.
    - Une composition de plusieurs solutions est marquée **⚠️ Non vérifié comme procédure unique sur Microsoft Learn** : chaque maillon est documenté, mais pas l’enchaînement complet.

## Choisir une solution

<div class="grid cards" markdown>

- :material-shield-account: **[Microsoft Entra ID](entra-id/index.md)**

    ---

    Décider, connexion par connexion, d’accorder, de bloquer ou de conditionner un accès : **l’accès conditionnel**.

    [Voir les cas d’usage](entra-id/index.md)

- :material-account-clock: **[ID Governance](id-governance/index.md)**

    ---

    Demander, approuver puis retirer des accès, avec expiration : **la gestion des droits d’accès**.

    [Voir les cas d’usage](id-governance/index.md)

- :material-lan-connect: **[Global Secure Access](global-secure-access/index.md)**

    ---

    Atteindre des applications privées sans VPN hérité : **Microsoft Entra Private Access**.

    [Voir les cas d’usage](global-secure-access/index.md)

- :material-robot-outline: **[Agents](agents/index.md)**

    ---

    Donner aux agents IA leur propre identité et les gouverner : **Microsoft Entra Agent ID**.

    [Voir les cas d’usage](agents/index.md)

- :material-microsoft-azure: **[Azure](azure/index.md)**

    ---

    Des scénarios de Logic App réutilisables, comme l’envoi de notifications depuis une seule Logic App.

    [Voir les cas d’usage](azure/index.md)

</div>

## De la solution à la valeur

| Solution | Le problème métier | Ce que la solution apporte | Preuve à montrer |
| --- | --- | --- | --- |
| **[Accès conditionnel](entra-id/conditional-access/index.md)** | Les comptes d’administration sont les plus sensibles et ne doivent pas dépendre d’un simple mot de passe | Une authentification multifacteur résistante à l’hameçonnage exigée pour les administrateurs, ciblés via un groupe de persona alimenté automatiquement | Résultat de la stratégie pour chaque connexion dans les journaux de connexion, mode rapport seul avant l’activation |
| **[ID Governance](id-governance/index.md)** | Communiquer un identifiant et un mot de passe à un nouvel employé expose le mot de passe | Un manager demande un TAP par un package d’accès ; une custom extension appelle une Logic App qui l’envoie par courriel chiffré ; l’accès expire | Historique de la demande, journaux d’exécution de la Logic App, affectation qui expire |
| **[Private Access](global-secure-access/index.md)** | Les utilisateurs distants ont besoin d’applications internes | Accès par Quick Access ou par application, sans VPN hérité | Règle active dans le client, état des connecteurs |
| **[Agent ID](agents/index.md)** | Des agents IA sans identité ni responsable | Identités d’agent avec sponsor, accès gouverné et protégé | Sponsors, onglet Identités d’agent, journaux de connexion |
| **[Azure](azure/index.md)** | Chaque Logic App implémente sa propre action d’envoi de courriel | Une Logic App de notification appelée par les autres, avec une managed identity limitée à une boîte aux lettres | Appels de la Logic App de notification, assignation de rôle RBAC for Applications qui restreint l’envoi |

## Scénarios de bout en bout

### Intégrer un nouvel employé avec un TAP

```mermaid
flowchart LR
    A[Le manager demande<br/>le package d’accès] --> B[Appel de la<br/>custom extension]
    B --> C[La Logic App génère le TAP<br/>et l’envoie au manager]
    C --> D[Courriel chiffré]
    D --> E[Le nouvel employé se<br/>connecte avec le TAP]
    E --> F[L’affectation expire<br/>après 1 jour]
```

!!! warning "Non vérifié comme procédure unique sur Microsoft Learn"
    Ce scénario est la conception de l’auteur : chaque maillon est documenté séparément (package d’accès, custom extension, Logic App, TAP, chiffrement Exchange), mais pas l’enchaînement complet. Validez-le dans un tenant de laboratoire.

### Introduire un agent IA

```mermaid
flowchart LR
    A[Agent créé via un canal<br/>pris en charge] --> B[Identité d’agent<br/>et sponsor]
    B --> C[Package d’accès<br/>avec expiration]
    C --> D[Accès conditionnel<br/>pour les agents]
    D --> E[Activité journalisée<br/>comme agent IA]
```

!!! warning "Non vérifié comme procédure unique sur Microsoft Learn"
    Chaque maillon est documenté séparément, et certains exigent une licence adaptée. Validez l’enchaînement dans un tenant de laboratoire.

## Montrer la valeur sans inventer de chiffres

Plutôt que des gains chiffrés, appuyez-vous sur des preuves que votre tenant peut produire :

| Ce que vous voulez montrer | Où le voir |
| --- | --- |
| Que la connexion des administrateurs est bien évaluée par la stratégie | Onglets *Accès conditionnel* et *Rapport seul* des détails du journal de connexion |
| L’effet d’une stratégie avant de l’appliquer | Mode rapport seul, vue d’impact des stratégies |
| Qu’un TAP a bien été demandé, livré puis retiré | Détails de l’historique de la demande du package d’accès, journaux d’exécution de la Logic App, affectation qui expire |
| La santé du chemin vers les applications privées | État des connecteurs, testeur de stratégie du client |
| Qui répond de chaque agent | Sponsors et onglet *Identités d’agent* |
| Ce que font les agents | Journaux de connexion Microsoft Entra |

!!! warning "Avertissement : projet personnel"
    - Ce site est un **projet personnel indépendant**, créé pour apprendre et partager. Il **ne représente pas Microsoft** et n’est **pas** une documentation, un conseil ou un support officiel.
    - **Microsoft Learn fait foi.** Les noms de produits, fonctionnalités, licences et étapes changent souvent : vérifiez toujours les pages Microsoft Learn liées, pour votre propre tenant, avant d’agir.
    - **Tenants de laboratoire uniquement** pour tester. Lisez et comprenez chaque configuration avant de l’appliquer, avec des rôles à moindre privilège : certaines (blocage d’accès, expiration, suppression) peuvent restreindre l’accès.
    - Aucun engagement de garantie : tout est fourni « en l’état ».
