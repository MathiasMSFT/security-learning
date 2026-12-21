'use strict';

const articleContent = {
  references: [
    ['fundamentals/what-is-entra', 'What is Microsoft Entra?', 'Qu’est-ce que Microsoft Entra ?'],
    ['identity/conditional-access/overview', 'Conditional Access overview', 'Vue d’ensemble de l’accès conditionnel'],
  ],
  fr: {
    headline: 'Pourquoi une connexion réussie ne suffit pas',
    summary: 'De l’authentification à l’accès conditionnel : ce que Microsoft Entra vérifie avant de laisser passer une demande.',
    explanation: 'L’accès conditionnel combine des signaux, comme l’identité, l’application et l’état de l’appareil, avec les stratégies configurées. Il est appliqué après l’authentification de premier facteur. Un contrôle peut bloquer l’accès ou exiger certaines conditions pour l’accorder.',
    steps: [
      ['Connexion', 'L’utilisateur termine le premier facteur d’authentification avant l’application des stratégies d’accès conditionnel.'],
      ['Évaluation', 'Microsoft Entra évalue les stratégies applicables selon les signaux et la ressource demandée.'],
      ['Contrôles', 'Les stratégies peuvent bloquer l’accès ou exiger un contrôle d’octroi, par exemple un appareil marqué comme conforme.'],
    ],
    distinction: ['Authentification ≠ accès accordé', 'L’authentification vérifie l’identité. Une stratégie d’accès conditionnel peut imposer d’autres exigences pour la ressource demandée, comme un appareil marqué comme conforme.'],
    example: 'Une personne saisit le bon mot de passe sur un appareil personnel. Si une stratégie applicable exige un appareil conforme et que celui-ci ne l’est pas, le mot de passe valide ne suffit pas à satisfaire ce contrôle.',
  },
  en: {
    headline: 'Why signing in is not the same as getting access',
    summary: 'From authentication to Conditional Access: what Microsoft Entra checks before a request can proceed.',
    explanation: 'Conditional Access combines signals such as identity, application, and device state with configured policies. It is enforced after first-factor authentication. A control can block access or require certain conditions before granting it.',
    steps: [
      ['Sign-in', 'The user completes first-factor authentication before Conditional Access policies are enforced.'],
      ['Evaluation', 'Microsoft Entra evaluates applicable policies based on signals and the requested resource.'],
      ['Controls', 'Policies can block access or require a grant control, such as a device marked as compliant.'],
    ],
    distinction: ['Authentication is not an access grant', 'Authentication verifies identity. A Conditional Access policy can impose additional requirements for the requested resource, such as a device marked as compliant.'],
    example: 'Someone enters the correct password on a personal device. If an applicable policy requires a compliant device and this device is not compliant, the valid password does not satisfy that control.',
  },
};
