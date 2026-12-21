'use strict';

const articleContent = {
  references: [
    ['id-governance/identity-governance-overview', 'Identity Governance overview', 'Vue d’ensemble de la gouvernance des identités'],
    ['id-governance/entitlement-management-overview', 'Entitlement management and access packages', 'Gestion des droits d’accès et packages d’accès'],
  ],
  fr: {
    headline: 'Ce qu’un package d’accès gère vraiment',
    summary: 'Demandes, approbations et expiration : comprendre le cycle de vie d’un accès et ses limites.',
    explanation: 'La gestion des droits d’accès de Microsoft Entra ID Governance regroupe des ressources dans des packages d’accès. Une stratégie de package définit notamment qui peut demander l’accès, les éventuelles approbations et la durée de l’affectation.',
    steps: [
      ['Demande', 'Une personne admissible demande un package qui regroupe les ressources nécessaires au projet.'],
      ['Approbation', 'Si la stratégie l’exige, les approbateurs désignés examinent la demande avant l’affectation.'],
      ['Expiration', 'Une affectation limitée dans le temps expire selon la stratégie. Cela ne supprime pas les droits détenus par ailleurs.'],
    ],
    distinction: ['Expiration d’une affectation ≠ retrait de tous les droits', 'Le package gère les accès liés à son affectation. Un droit indépendant, octroyé par exemple au moyen d’un autre groupe, doit être examiné séparément.'],
    example: 'Une consultante reçoit pour 30 jours un package qui donne accès à un site SharePoint de projet. Quand le package expire, elle peut toujours accéder au site si un autre groupe lui donne ce même accès.',
  },
  en: {
    headline: 'What an access package actually manages',
    summary: 'Requests, approvals, and expiration: how the access lifecycle works and where its scope ends.',
    explanation: 'Entitlement management in Microsoft Entra ID Governance groups resources into access packages. A package policy can define who can request access, whether approval is required, and how long the assignment lasts.',
    steps: [
      ['Request', 'An eligible person requests a package that bundles the resources needed for the project.'],
      ['Approval', 'If the policy requires it, designated approvers review the request before assignment.'],
      ['Expiration', 'A time-limited assignment expires according to the policy. Access granted independently can remain.'],
    ],
    distinction: ['An expired assignment does not revoke all access', 'The package governs access tied to its assignment. A separate grant, such as access through another group, must be reviewed independently.'],
    example: 'A contractor receives a 30-day package granting access to a project SharePoint site. After the package expires, the contractor can still reach the site if another group independently grants that access.',
  },
};
