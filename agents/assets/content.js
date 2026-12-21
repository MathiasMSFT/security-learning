'use strict';

const articleContent = {
  references: [
    ['agent-id/', 'Microsoft Entra Agent ID documentation', 'Documentation Microsoft Entra Agent ID'],
    ['agent-id/what-are-agent-identities', 'What are agent identities?', 'Que sont les identités d’agent ?'],
  ],
  fr: {
    headline: 'Une identité d’agent ne donne pas carte blanche',
    summary: 'Identité, jeton et autorisation : séparer qui est l’agent de ce qu’il peut faire.',
    explanation: 'Microsoft Entra Agent ID permet d’identifier et d’authentifier des agents IA. Les agents peuvent recevoir des droits directs pour agir de façon autonome ou utiliser des droits délégués pour agir au nom d’une personne. Le schéma illustre un accès autonome à une API protégée par Microsoft Entra.',
    steps: [
      ['Identité d’agent', 'Une identité distincte identifie l’agent. Ses droits sont à dimensionner selon le besoin réel.'],
      ['Jeton d’accès', 'Dans ce parcours, l’agent demande à Microsoft Entra un jeton d’accès pour l’API cible.'],
      ['Autorisation de l’API', 'L’API valide le jeton et vérifie que les droits permettent l’opération demandée. Un jeton valide ne suffit pas pour autoriser toute opération.'],
    ],
    distinction: ['Identité d’agent ≠ permission d’API', 'L’identité permet de reconnaître l’agent. L’API doit encore vérifier que les droits accordés permettent l’opération demandée. Donner une identité à un agent ne lui donne pas automatiquement accès aux données.'],
    example: 'Un agent de rapport lit les données d’une API interne. Si cette API expose une permission d’application de lecture adaptée, l’agent peut recevoir ce droit sans privilège d’écriture ni rôle d’administration.',
  },
  en: {
    headline: 'An agent identity is not a blank check',
    summary: 'Identity, tokens, and authorization: separate who the agent is from what it can do.',
    explanation: 'Microsoft Entra Agent ID enables identification and authentication for AI agents. Agents can receive direct rights to act autonomously or use delegated rights to act on behalf of a person. This diagram shows autonomous access to an API protected by Microsoft Entra.',
    steps: [
      ['Agent identity', 'A distinct identity identifies the agent. Its rights should be scoped to what it needs.'],
      ['Access token', 'In this flow, the agent requests an access token from Microsoft Entra for the target API.'],
      ['API authorization', 'The API validates the token and checks whether the granted rights allow the operation. A valid token does not authorize every operation.'],
    ],
    distinction: ['Agent identity is not an API permission', 'An identity lets the system recognize the agent. The API still has to check whether the granted rights allow the requested operation. Giving an agent an identity does not automatically grant data access.'],
    example: 'A reporting agent reads data from an internal API. If the API exposes an appropriate read-only application permission, the agent can receive that permission without write access or an administrative role.',
  },
};
