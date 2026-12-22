---
title: Protéger les comptes d’administration
---

# Protéger les comptes d’administration

*Microsoft Entra ID · Accès conditionnel*

## Défi

Les comptes dotés de rôles d’administration sont les plus sensibles, et les attaquants les ciblent fréquemment. L’organisation veut les protéger de façon cohérente, quelle que soit l’application ouverte.

## Ce que fait la solution

Microsoft recommande d’exiger une **authentification multifacteur résistante à l’hameçonnage** pour les rôles d’administration privilégiés. L’accès conditionnel l’applique après l’authentification de premier facteur, au moyen d’une stratégie qui cible les administrateurs et exige une force d’authentification.

!!! tip "Bonne pratique : cibler un groupe d’administrateurs plutôt que les rôles"
    Il est préférable de cibler **tous les comptes d’administration** au moyen d’un **groupe de persona** (par exemple, un groupe qui rassemble tous les comptes d’administration) plutôt que de lister des rôles d’annuaire dans la stratégie. Microsoft peut ajouter de nouveaux rôles, et on peut oublier de les ajouter à la règle d’accès conditionnel : ces administrateurs ne seraient alors pas protégés. Avec un groupe, c’est l’appartenance au groupe qui décide de la protection, quel que soit le rôle attribué.

    Ce groupe devrait être alimenté par un **package d’accès (Access Package) à affectation automatique**, selon un ou plusieurs attributs de l’identité (*auto assignment*) : l’appartenance au groupe est alors attribuée, et retirée, sans intervention manuelle quand les attributs changent. Cela évite d’oublier d’ajouter un nouvel administrateur. Choisissez des attributs fiables, renseignés sur les identités et que les utilisateurs ne peuvent pas modifier eux-mêmes. Cette fonctionnalité de gestion des droits d’accès (ID Governance) exige une licence adaptée.

    Il s’agit d’une recommandation de conception de ce site, pas d’une instruction de Microsoft Learn, qui décrit la stratégie avec des rôles d’annuaire. Le groupe doit rester à jour : tout compte d’administration doit y être ajouté, et son appartenance doit être contrôlée.

## Implémentation de la solution

!!! warning "Avant de commencer"
    Vérifiez que vos administrateurs ont enregistré une méthode adaptée, par exemple une clé d’accès (FIDO2), ou utilisez un Temporary Access Pass pour enregistrer des méthodes sans mot de passe. Activer la stratégie sans cette étape risque de vous verrouiller hors de votre tenant.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de l’accès conditionnel**.
2. Allez dans **Entra ID > Accès conditionnel > Stratégies**, puis sélectionnez **Nouvelle stratégie** et donnez-lui un nom explicite.
3. Sous **Affectations > Utilisateurs ou identités de charge de travail > Inclure**, sélectionnez de préférence **Utilisateurs et groupes** et choisissez votre groupe de persona qui rassemble tous les comptes d’administration. Si vous ciblez des rôles à la place, sélectionnez **Rôles d’annuaire** et choisissez au moins les rôles recommandés par Microsoft (liste ci-dessous). Sous **Exclure**, sélectionnez **Utilisateurs et groupes** et choisissez vos comptes d’accès d’urgence (break-glass).
4. Sous **Ressources cibles > Ressources (anciennement applications cloud) > Inclure**, sélectionnez **Toutes les ressources**.
5. Sous **Contrôles d’accès > Octroi**, sélectionnez **Accorder l’accès**, puis **Exiger la force d’authentification** et la force intégrée **Authentification multifacteur résistante à l’hameçonnage**.
6. Réglez **Activer la stratégie** sur **Rapport seul** et sélectionnez **Créer**.
7. Examinez les résultats avec la vue d’impact des stratégies ou le mode rapport seul, puis faites passer **Activer la stratégie** de **Rapport seul** à **Activé**.

??? note "Rôles que Microsoft recommande au minimum"
    Administrateur général, Administrateur d’application, Administrateur d’authentification, Administrateur de facturation, Administrateur d’application cloud, Administrateur de l’accès conditionnel, Administrateur Exchange, Administrateur du support technique, Administrateur de mot de passe, Administrateur d’authentification privilégié, Administrateur de rôle privilégié, Administrateur de la sécurité, Administrateur SharePoint, Administrateur d’utilisateurs. Vous pouvez inclure ou exclure des rôles selon vos besoins.

!!! info "Bon à savoir"
    - Les stratégies d’accès conditionnel prennent en charge les **rôles intégrés**. Elles ne sont pas appliquées aux rôles délimités à une unité administrative ni aux rôles personnalisés.
    - Si vous utilisez des méthodes d’authentification externes, elles sont actuellement incompatibles avec les forces d’authentification : utilisez plutôt le contrôle d’octroi **Exiger l’authentification multifacteur**.
    - La stratégie peut être combinée avec Privileged Identity Management (PIM), qui permet d’exiger l’authentification multifacteur à l’activation d’un rôle.

## Résultat

- Les connexions aux rôles d’administration ciblés ne sont accordées qu’une fois la force d’authentification exigée satisfaite.
- Vous pouvez le montrer : le résultat de la stratégie pour chaque connexion apparaît dans les onglets *Accès conditionnel* et *Rapport seul* des détails du journal de connexion.
- Le périmètre est explicite : le groupe ciblé, avec les comptes d’accès d’urgence exclus. Si vous ciblez des rôles plutôt qu’un groupe, seuls les rôles intégrés sont pris en charge. Validez-le dans un tenant de laboratoire avant de l’appliquer en production.

## En savoir plus

- [Exiger une authentification multifacteur résistante à l’hameçonnage pour les rôles d’administrateur Microsoft Entra](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/policy-admin-phish-resistant-mfa)
- [Exiger l’authentification multifacteur pour les administrateurs (contrôle d’octroi)](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/policy-old-require-mfa-admin)
- [Forces d’authentification](https://learn.microsoft.com/fr-fr/entra/identity/authentication/concept-authentication-strengths)
- [Temporary Access Pass](https://learn.microsoft.com/fr-fr/entra/identity/authentication/howto-authentication-temporary-access-pass) · [Inscrire une clé d’accès (FIDO2)](https://learn.microsoft.com/fr-fr/entra/identity/authentication/how-to-register-passkey-with-security-key)
- [Mode rapport seul et insights](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/concept-conditional-access-report-only)
- [Stratégie d’affectation automatique d’un package d’accès](https://learn.microsoft.com/fr-fr/entra/id-governance/entitlement-management-access-package-auto-assignment-policy)
