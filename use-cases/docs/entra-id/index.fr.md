---
title: Vue d’ensemble
---

# Microsoft Entra ID : accès conditionnel

**Décider, connexion par connexion, d’accorder, de bloquer ou de conditionner un accès.** L’accès conditionnel est le moteur de stratégies de Microsoft Entra ID : il évalue des signaux à chaque connexion et applique la décision que vous avez définie.

## Le problème métier

Un mot de passe valide ne doit pas suffire pour tout accès. L’organisation a besoin de règles cohérentes, appliquées de la même façon quelle que soit l’application ouverte, et d’une manière sûre de les déployer.

## Ce que la solution apporte

Des décisions d’accès fondées sur des signaux : bloquer, accorder ou exiger des contrôles supplémentaires, comme l’authentification multifacteur.

## Preuve à montrer

Les résultats par stratégie dans les journaux de connexion, et l’onglet *Couverture* de l’accès conditionnel.

## Cas d’usage

<div class="grid cards" markdown>

- **[Protéger les comptes d’administration](conditional-access/protect-admins.md)**

    ---

    Exiger l’authentification multifacteur pour les rôles d’administration.

- **[Déployer une nouvelle stratégie sans mauvaise surprise](report-only.md)**

    ---

    Mode rapport seul et outil What If, avant de passer une stratégie à *Activé*.

- **[Voir et combler les trous de couverture](coverage-gaps.md)**

    ---

    Repérer les applications qui n’ont aucune stratégie d’accès conditionnel.

- **[Garder la main en cas d’urgence](emergency-access.md)**

    ---

    Comptes d’accès d’urgence, exclus des stratégies qui bloquent la connexion.

</div>

## Sources

Toutes les pages sont sur Microsoft Learn.

- [Qu’est-ce que l’accès conditionnel ?](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/overview)
- [Créer une stratégie d’accès conditionnel](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/concept-conditional-access-policies)
- [Mode rapport seul et insights](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/concept-conditional-access-report-only)
- [Outil What If](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/what-if-tool)
- [Stratégies d’accès conditionnel courantes](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/concept-conditional-access-policy-common)
- [Gérer les comptes d’accès d’urgence](https://learn.microsoft.com/fr-fr/entra/identity/role-based-access-control/security-emergency-access)
