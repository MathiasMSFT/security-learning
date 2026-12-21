'use strict';

const articleContent = {
  references: [
    ['global-secure-access/overview-what-is-global-secure-access', 'Global Secure Access overview', 'Vue d’ensemble de Global Secure Access'],
    ['global-secure-access/concept-private-access', 'Microsoft Entra Private Access', 'Microsoft Entra Private Access'],
  ],
  fr: {
    headline: 'Le trajet vers une application privée',
    summary: 'Distinguer Internet Access et Private Access, puis suivre le trajet du client à la ressource interne.',
    explanation: 'Global Secure Access regroupe Microsoft Entra Internet Access et Microsoft Entra Private Access. Le schéma ci-dessous illustre uniquement Private Access, avec le client Global Secure Access et une configuration par application pour une ressource interne.',
    steps: [
      ['Client Global Secure Access', 'Dans ce parcours, le client transmet au service le trafic qui correspond à la configuration Private Access.'],
      ['Application Private Access', 'La configuration par application délimite les ressources privées. Les administrateurs peuvent attribuer l’application à des utilisateurs ou groupes et appliquer l’accès conditionnel.'],
      ['Connecteur réseau privé', 'Le connecteur relaie la connexion entre le service et la ressource interne.'],
    ],
    distinction: ['Internet Access et Private Access ne protègent pas le même trajet', 'Internet Access vise l’accès sortant aux destinations Internet. Private Access vise l’accès aux ressources privées et s’appuie sur des connecteurs réseau privés dans le trajet présenté ici.'],
    example: 'Une équipe distante a besoin d’une application interne de gestion des stocks. Une configuration Private Access par application permet de délimiter cette ressource et de lui appliquer des règles distinctes de celles d’autres applications privées.',
  },
  en: {
    headline: 'Tracing the path to a private application',
    summary: 'Distinguish Internet Access from Private Access, then follow the path from the client to an internal resource.',
    explanation: 'Global Secure Access includes Microsoft Entra Internet Access and Microsoft Entra Private Access. This diagram shows only Private Access, using the Global Secure Access client and a per-app configuration for an internal resource.',
    steps: [
      ['Global Secure Access client', 'In this flow, the client forwards traffic matching the Private Access configuration to the service.'],
      ['Private Access application', 'The per-app configuration scopes the private resources. Administrators can assign users or groups and apply Conditional Access.'],
      ['Private network connector', 'The connector brokers the connection between the service and the internal resource.'],
    ],
    distinction: ['Internet Access and Private Access cover different paths', 'Internet Access addresses outbound access to internet destinations. Private Access addresses access to private resources and uses private network connectors in the flow shown here.'],
    example: 'A remote team needs an internal inventory application. A per-app Private Access configuration can scope that resource and give it access rules distinct from those of other private applications.',
  },
};
