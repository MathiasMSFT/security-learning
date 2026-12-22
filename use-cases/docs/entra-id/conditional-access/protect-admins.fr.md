---
title: Protéger les comptes d’administration
---

# Protéger les comptes d’administration

*Microsoft Entra ID · Accès conditionnel*

## Défi

Les comptes dotés de rôles d’administration sont les plus sensibles, et les attaquants les ciblent fréquemment. L’organisation veut les protéger de façon cohérente, quelle que soit l’application ouverte.

## Ce que fait la solution

Microsoft recommande d’exiger une **authentification multifacteur résistante à l’hameçonnage** pour les rôles d’administration privilégiés. L’accès conditionnel l’applique après l’authentification de premier facteur, au moyen d’une stratégie qui cible des rôles d’annuaire et exige une force d’authentification.

## Implémentation de la solution

!!! warning "Avant de commencer"
    Vérifiez que vos administrateurs ont enregistré une méthode adaptée, par exemple une clé d’accès (FIDO2), ou utilisez un Temporary Access Pass pour enregistrer des méthodes sans mot de passe. Activer la stratégie sans cette étape risque de vous verrouiller hors de votre tenant.

1. Connectez-vous au [centre d’administration Microsoft Entra](https://entra.microsoft.com) avec au moins le rôle **Administrateur de l’accès conditionnel**.
2. Allez dans **Entra ID > Accès conditionnel > Stratégies**, puis sélectionnez **Nouvelle stratégie** et donnez-lui un nom explicite.
3. Sous **Affectations > Utilisateurs ou identités de charge de travail > Inclure**, sélectionnez **Rôles d’annuaire** et choisissez au moins les rôles recommandés par Microsoft (liste ci-dessous). Sous **Exclure**, sélectionnez **Utilisateurs et groupes** et choisissez vos comptes d’accès d’urgence (break-glass).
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
- Le périmètre est explicite et limité : rôles intégrés uniquement, comptes d’accès d’urgence exclus. Validez-le dans un tenant de laboratoire avant de l’appliquer en production.

## En savoir plus

- [Exiger une authentification multifacteur résistante à l’hameçonnage pour les rôles d’administrateur Microsoft Entra](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/policy-admin-phish-resistant-mfa)
- [Exiger l’authentification multifacteur pour les administrateurs (contrôle d’octroi)](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/policy-old-require-mfa-admin)
- [Forces d’authentification](https://learn.microsoft.com/fr-fr/entra/identity/authentication/concept-authentication-strengths)
- [Temporary Access Pass](https://learn.microsoft.com/fr-fr/entra/identity/authentication/howto-authentication-temporary-access-pass) · [Inscrire une clé d’accès (FIDO2)](https://learn.microsoft.com/fr-fr/entra/identity/authentication/how-to-register-passkey-with-security-key)
- [Mode rapport seul et insights](https://learn.microsoft.com/fr-fr/entra/identity/conditional-access/concept-conditional-access-report-only)
