---
title: Accueil
---

<div class="use-case-hero" markdown>

# Cas d’usage : la valeur des solutions Microsoft Entra

Des scénarios concrets qui montrent ce que chaque solution apporte, avec la preuve que vous pouvez en montrer dans votre propre tenant. [← Retour à Microsoft Security Notes](https://mathiasmsft.github.io/security-learning/index.html)

</div>

!!! info "Comment lire ce site"
    - Chaque solution a une **vue d’ensemble** et **une page par cas d’usage**. Chaque cas suit le même gabarit : **défi → ce que fait la solution → preuve à montrer → en savoir plus**.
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

</div>

## De la solution à la valeur

| Solution | Le problème métier | Ce que la solution apporte | Preuve à montrer |
| --- | --- | --- | --- |
| **[Accès conditionnel](entra-id/index.md)** | Un mot de passe valide ne doit pas suffire pour tout accès | Des décisions d’accès fondées sur des signaux : bloquer, accorder, exiger des contrôles | Résultats par stratégie dans les journaux de connexion, onglet Couverture |
| **[Gestion des droits d’accès](id-governance/index.md)** | Des accès accordés sans fin ni responsable | Packages d’accès avec approbation, expiration et délégation | États des demandes, affectations qui expirent |
| **[Private Access](global-secure-access/index.md)** | Les utilisateurs distants ont besoin d’applications internes | Accès par Quick Access ou par application, sans VPN hérité | Règle active dans le client, état des connecteurs |
| **[Agent ID](agents/index.md)** | Des agents IA sans identité ni responsable | Identités d’agent avec sponsor, accès gouverné et protégé | Sponsors, onglet Identités d’agent, journaux de connexion |

## Scénarios de bout en bout

### Constituer une équipe projet

```mermaid
flowchart LR
    A[Demande d’un<br/>package d’accès] --> B[Approbation<br/>du responsable]
    B --> C[Accès au groupe<br/>et aux applications]
    C --> D[Accès conditionnel<br/>à la connexion]
    D --> E[Private Access vers<br/>l’application interne]
    E --> F[Expiration de<br/>l’affectation]
```

!!! warning "Non vérifié comme procédure unique sur Microsoft Learn"
    Chaque maillon est documenté séparément. Pour Private Access, les utilisateurs doivent être affectés à l’application directement ou via un groupe (les groupes imbriqués ne sont pas pris en charge). Validez l’enchaînement dans un tenant de laboratoire.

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
| Quelles applications sont protégées par l’accès conditionnel | Onglet *Couverture* de l’accès conditionnel |
| L’effet d’une stratégie avant de l’appliquer | Mode rapport seul, vue d’impact des stratégies, outil What If |
| Le cycle de vie d’un accès | États de la demande d’un package d’accès, de *Soumise* à *Accès expiré* |
| La santé du chemin vers les applications privées | État des connecteurs, testeur de stratégie du client |
| Qui répond de chaque agent | Sponsors et onglet *Identités d’agent* |
| Ce que font les agents | Journaux de connexion Microsoft Entra |

!!! warning "Avertissement : projet personnel"
    - Ce site est un **projet personnel indépendant**, créé pour apprendre et partager. Il **ne représente pas Microsoft** et n’est **pas** une documentation, un conseil ou un support officiel.
    - **Microsoft Learn fait foi.** Les noms de produits, fonctionnalités, licences et étapes changent souvent : vérifiez toujours les pages Microsoft Learn liées, pour votre propre tenant, avant d’agir.
    - **Tenants de laboratoire uniquement** pour tester. Lisez et comprenez chaque configuration avant de l’appliquer, avec des rôles à moindre privilège : certaines (blocage d’accès, expiration, suppression) peuvent restreindre l’accès.
    - Aucun engagement de garantie : tout est fourni « en l’état ».
