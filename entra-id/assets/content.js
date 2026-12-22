'use strict';

const pageCopy = {
  fr: {
    kicker: 'Microsoft Entra ID',
    title: 'Microsoft Entra ID',
    lede: 'Une page par sujet pour comprendre comment Microsoft Entra ID fonctionne, quels risques il faut connaître et quelles actions mener.',
    heading: 'Sujets',
    cta: 'Ouvrir la page',
  },
  en: {
    kicker: 'Microsoft Entra ID',
    title: 'Microsoft Entra ID',
    lede: 'One page per subject to understand how Microsoft Entra ID works, which risks to know, and which actions to take.',
    heading: 'Subjects',
    cta: 'Open the page',
  },
};

const pageCards = [
  {
    href: 'conditional-access/index.html',
    title: 'Conditional Access',
    tags: 'Zero Trust / Policy engine',
    fr: 'Comment les stratégies décident d’accorder, de bloquer ou de conditionner un accès.',
    en: 'How policies decide to grant, block, or add requirements to access.',
  },
  {
    href: 'oauth2-obo/index.html',
    title: 'OAuth 2.0 et OBO',
    titles: { fr: 'OAuth 2.0 et OBO', en: 'OAuth 2.0 and OBO' },
    tags: 'OAuth 2.0 / OIDC / On-Behalf-Of',
    fr: 'Rôles, jetons et flux : déroulez pas à pas un flux On-Behalf-Of avec des jetons fictifs.',
    en: 'Roles, tokens, and flows: walk step by step through an On-Behalf-Of flow with fictional tokens.',
  },
  {
    href: 'oauth2-pkce/index.html',
    title: 'OAuth 2.0 et Authorization Code + PKCE',
    titles: { fr: 'OAuth 2.0 et Authorization Code + PKCE', en: 'OAuth 2.0 and Authorization Code + PKCE' },
    tags: 'OAuth 2.0 / OIDC / PKCE',
    fr: 'Le flux des applications qui connectent un utilisateur : déroulez-le pas à pas, avec un vrai calcul PKCE.',
    en: 'The flow for apps that sign users in: walk through it step by step, with a real PKCE computation.',
  },
];
