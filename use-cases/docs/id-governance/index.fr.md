---
title: Vue d’ensemble
---

# ID Governance : gestion des droits d’accès

**Demander, approuver puis retirer des accès, avec expiration.** La gestion des droits d’accès regroupe des ressources dans des packages d’accès, avec approbation, expiration et délégation, pour qu’un accès ait une fin et un responsable.

## Le problème métier

Des accès sont accordés sans fin ni responsable, le service informatique devient un goulot d’étranglement pour chaque demande, et les arrivées, départs et mutations changent sans cesse les accès nécessaires.

## Ce que la solution apporte

Des packages d’accès avec approbation, expiration et délégation.

## Preuve à montrer

Les états des demandes, de *Soumise* à *Accès expiré*, et les affectations qui expirent.

## Cas d’usage

<div class="grid cards" markdown>

- **[Donner un accès limité dans le temps à une équipe projet ou à un partenaire](time-limited-access.md)**

    ---

    Packages d’accès avec approbation et expiration, y compris pour des organisations connectées.

- **[Laisser les métiers gérer leurs propres accès](delegate-to-business.md)**

    ---

    Catalogues et délégation, pour que le service informatique ne soit plus le goulot d’étranglement.

- **[Attribuer et retirer un accès selon les attributs](attribute-based-access.md)**

    ---

    Stratégies d’affectation automatique pilotées par les propriétés de l’identité.

- **[Un accès soumis à l’approbation du responsable, avec traçabilité](approval-traceability.md)**

    ---

    Justification, approbation en une ou plusieurs étapes, et états de la demande.

</div>

## Sources

Toutes les pages sont sur Microsoft Learn.

- [Qu’est-ce que la gestion des droits d’accès ?](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-overview)
- [Qu’est-ce que la gouvernance des identités ?](https://learn.microsoft.com/fr-fr/entra/id-governance/identity-governance-overview)
- [Paramètres d’approbation](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-approval-policy)
- [Paramètres de cycle de vie](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-lifecycle-policy)
- [Processus de demande](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-process)
- [Stratégie d’affectation automatique](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-auto-assignment-policy)
