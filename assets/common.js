'use strict';

const ui = {
  fr: {
    skip: 'Aller au contenu',
    navigation: 'Navigation principale',
    darkTheme: 'Thème sombre',
    home: 'Accueil',
    homeTitle: 'Décrypter Microsoft Security',
    intro: 'Des notes techniques pour comprendre ce que font les services de sécurité Microsoft, comment ils s’articulent et où s’arrêtent leurs responsabilités.',
    description: 'Notes et décryptages sur les identités, l’accès réseau et les agents IA dans l’écosystème Microsoft Security.',
    topics: 'Sujets',
    explore: 'Ouvrir le dossier',
    onThisPage: 'Dans cet article',
    architecture: 'Architecture simplifiée',
    diagramHint: 'Sélectionnez une étape pour comprendre son rôle.',
    distinctions: 'À ne pas confondre',
    example: 'Exemple illustratif',
    references: 'Sources Microsoft Learn',
    footer: 'Notes techniques indépendantes, fondées sur la documentation publique de Microsoft.',
    back: 'Retour en haut',
  },
  en: {
    skip: 'Skip to content',
    navigation: 'Main navigation',
    darkTheme: 'Dark theme',
    home: 'Home',
    homeTitle: 'Microsoft Security, explained',
    intro: 'Technical notes on what Microsoft security services do, how they fit together, and where their responsibilities end.',
    description: 'Technical notes on identity, network access, and AI agents in the Microsoft Security ecosystem.',
    topics: 'Topics',
    explore: 'Open the folder',
    onThisPage: 'On this page',
    architecture: 'Simplified architecture',
    diagramHint: 'Select a step to see what it does.',
    distinctions: 'Key distinction',
    example: 'Illustrative example',
    references: 'Microsoft Learn sources',
    footer: 'Independent technical notes based on public Microsoft documentation.',
    back: 'Back to top',
  },
};

// Each topic lives in its own folder, named after its id, at the site root.
const topics = [
  {
    id: 'entra-id',
    title: 'Microsoft Entra ID',
    tags: 'Identity / Zero Trust',
    fr: 'Authentification, accès conditionnel et décisions d’accès.',
    en: 'Authentication, Conditional Access, and access decisions.',
  },
  {
    id: 'id-governance',
    title: 'ID Governance',
    tags: 'Access lifecycle / Governance',
    fr: 'Demandes d’accès, approbations, expiration et cycle de vie.',
    en: 'Access requests, approvals, expiration, and the access lifecycle.',
  },
  {
    id: 'global-secure-access',
    title: 'Global Secure Access',
    tags: 'SSE / Private Access',
    fr: 'Accès réseau aux ressources privées et à Internet.',
    en: 'Network access to private resources and the internet.',
  },
  {
    id: 'agents',
    title: 'Agents',
    tags: 'AI agents / Entra Agent ID',
    fr: 'Identités d’agent, jetons et autorisations.',
    en: 'Agent identities, tokens, and authorization.',
  },
];
