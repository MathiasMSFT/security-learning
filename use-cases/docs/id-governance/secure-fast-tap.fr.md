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
- Assigner ce groupe à la **méthode d’authentification Temporary Access Pass (TAP)**.
- Une **licence ID Governance**.
- Une **souscription Azure**.

### Étapes

!!! note "À venir"
    Les étapes sont en cours de rédaction.

## Résultat

En moins d’une minute, le nouvel employé peut se connecter avec un TAP, puis changer son mot de passe, ajouter des méthodes MFA et travailler.

!!! info "Bon à savoir"
    - Selon Microsoft Learn, un TAP permet d’**enregistrer des méthodes d’authentification sans mot de passe**, comme une clé d’accès (FIDO2). C’est ce qui permet à l’employé d’ajouter ses propres méthodes.
    - Dans les forces d’authentification intégrées, un TAP (à usage unique ou multiple) satisfait la force **Authentification multifacteur**. Il ne fait **pas** partie des forces **Sans mot de passe** ni **Résistante à l’hameçonnage** : ce sont les méthodes qu’il permet d’enregistrer, comme une clé d’accès (FIDO2), qui peuvent satisfaire ces forces.

## En savoir plus

- [Configurer un Temporary Access Pass](https://learn.microsoft.com/fr-fr/entra/identity/authentication/howto-authentication-temporary-access-pass)
- [Forces d’authentification de l’accès conditionnel](https://learn.microsoft.com/fr-fr/entra/identity/authentication/concept-authentication-strengths)
