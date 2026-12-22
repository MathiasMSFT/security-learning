'use strict';

const guideContent = {
  // Language-neutral rules of the fictional Private Access configuration used by the simulator.
  simulation: {
    defaults: { destination: 'perapp', assignment: 'assigned', connector: 'active', ca: 'none' },
    factors: [
      { id: 'destination', options: ['perapp', 'quick', 'unlisted'] },
      { id: 'assignment', options: ['assigned', 'notAssigned'] },
      { id: 'connector', options: ['active', 'none'] },
      { id: 'ca', options: ['none', 'mfa'] },
    ],
    policies: [
      { id: 'forward', when: { destination: ['perapp', 'quick'] }, requires: [] },
      { id: 'assignment', when: { destination: ['perapp', 'quick'] }, requires: ['assignment'] },
      { id: 'connector', when: { destination: ['perapp', 'quick'] }, requires: ['connector'] },
      { id: 'conditionalAccess', when: { destination: ['perapp', 'quick'], ca: ['mfa'] }, requires: ['mfa'] },
    ],
    requirements: {
      assignment: { met: { assignment: ['assigned'] } },
      connector: { met: { connector: ['active'] } },
      mfa: {},
    },
    requirementOrder: ['assignment', 'connector', 'mfa'],
  },

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['global-secure-access/overview-what-is-global-secure-access', 'What is Global Secure Access?', 'Qu’est-ce que Global Secure Access ?',
      'Internet Access, Private Access, and licensing.', 'Internet Access, Private Access et licences.'],
    ['global-secure-access/concept-private-access', 'Learn about Microsoft Entra Private Access', 'En savoir plus sur Microsoft Entra Private Access',
      'Quick Access and Global Secure Access apps.', 'Quick Access et applications Global Secure Access.'],
    ['global-secure-access/how-to-configure-per-app-access', 'Configure per-app access', 'Configurer l’accès par application',
      'Connector groups, application segments, assignments.', 'Groupes de connecteurs, segments d’application, affectations.'],
    ['global-secure-access/concept-connectors', 'Microsoft Entra private network connectors', 'Connecteurs de réseau privé Microsoft Entra',
      'How connectors work, groups, and maintenance.', 'Fonctionnement des connecteurs, groupes et maintenance.'],
    ['global-secure-access/concept-traffic-forwarding', 'Traffic forwarding profiles', 'Profils de transfert du trafic',
      'How the client evaluates and forwards traffic.', 'Comment le client évalue et transfère le trafic.'],
    ['global-secure-access/how-to-configure-connectors', 'Configure private network connectors', 'Configurer les connecteurs de réseau privé',
      'Installing and registering a connector.', 'Installer et inscrire un connecteur.'],
  ],

  fr: {
    brandTitle: 'Private Access',
    brandSub: 'Global Secure Access · notes',
    kicker: 'Global Secure Access · Microsoft Entra Private Access',
    title: 'Private Access, décodé',
    lede: 'Microsoft Entra Private Access permet aux utilisateurs d’atteindre des applications privées avec le client Global Secure Access, sans VPN hérité. Voyez comment le trafic passe d’un appareil à une ressource interne, ce qui peut mal tourner et comment le déployer prudemment.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 21 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'Microsoft Entra Private Access offre à vos utilisateurs, au bureau ou à distance, un accès sécurisé à vos ressources d’entreprise privées. Il s’appuie sur Microsoft Entra application proxy et étend l’accès à toute ressource, tout port et tout protocole privés, sans exiger de VPN. Il propose un accès adaptatif par application, fondé sur l’accès conditionnel.'],
        ['Ce que ce n’est pas', 'Global Secure Access regroupe deux produits : Microsoft Entra Internet Access, qui protège l’accès à Internet et aux applications SaaS, et Microsoft Entra Private Access, pour les ressources privées. Cette page ne traite que de Private Access.'],
        ['Où le trouver', 'Dans le centre d’administration Microsoft Entra, sous Global Secure Access. Les applications se trouvent dans Applications > Applications d’entreprise, les connecteurs dans Connect > Connecteurs. Configurer une application demande les rôles Global Secure Access Administrator et Application Administrator, et une licence (Microsoft Entra Private Access ou Microsoft Entra Suite).'],
        ['Deux façons de définir les ressources', 'Quick Access est le groupe principal de noms de domaine complets (FQDN) et d’adresses IP que vous voulez toujours sécuriser. Une application Global Secure Access (accès par application) délimite un sous-ensemble de ressources, avec ses propres affectations et stratégies.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Le schéma suit le trajet d’une connexion vers une ressource privée, avec le client Global Secure Access, une application Private Access et un connecteur. Sélectionnez une étape.',
      steps: [
        ['Le client capte le trafic', 'Le client Global Secure Access évalue le trafic par rapport aux profils de transfert : profil Microsoft, puis profil Private access, puis profil Internet access. Le trafic qui ne correspond à aucun de ces types de profil n’est pas transféré à Global Secure Access. Les ressources privées proviennent de Quick Access et des applications d’entreprise Private Access.'],
        ['Le service vérifie l’application', 'Pour le trafic qui correspond à un segment d’application, le service applique les affectations et les stratégies d’accès conditionnel de l’application (Quick Access ou application Global Secure Access). Les utilisateurs doivent être affectés à l’application.'],
        ['Le connecteur établit la connexion', 'Le connecteur de réseau privé, installé sur un Windows Server dans votre réseau, établit des connexions sortantes vers le service et atteint la ressource interne. Les connecteurs d’un groupe agissent comme une seule unité pour la haute disponibilité et l’équilibrage de charge, et l’application est associée à un groupe de connecteurs.'],
        ['La ressource répond', 'La demande atteint la ressource interne. Avec l’accès par application, le client route vers l’application interne sans pouvoir se connecter à d’autres ressources de votre réseau : seuls les segments définis dans l’application sont concernés.'],
      ],
      anatomy: [
        ['Quick Access', [
          ['Rôle', 'le groupe principal de FQDN, d’adresses IP et de plages d’adresses toujours acheminés par le service.'],
          ['Usage', 'une configuration unique et simple pour remplacer un VPN, avec les capacités de l’accès conditionnel.'],
        ]],
        ['Application Global Secure Access', [
          ['Contenu', 'un nom, un groupe de connecteurs et des segments d’application (destination, port, protocole).'],
          ['Destinations', 'FQDN (jokers inclus), adresse IP, plage CIDR ou plage d’IP à IP ; jusqu’à 500 segments.'],
          ['Quand l’utiliser', 'pour appliquer d’autres stratégies d’accès conditionnel à un sous-ensemble d’utilisateurs, sécuriser quelques ressources avec des stratégies différentes, ou sécuriser des ressources pour une période donnée.'],
        ]],
        ['Connecteurs et groupes', [
          ['Connecteur', 'agent léger installé sur Windows Server ; connexions sortantes vers le service ; sans état.'],
          ['Prérequis réseau', 'ports sortants 80 et 443 ouverts et accès aux URL requises du service et de Microsoft Entra ID.'],
          ['Groupes', 'au moins deux connecteurs par groupe pour la haute disponibilité ; routage aléatoire par défaut, persistance de session possible via Microsoft Graph.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'Le trafic est évalué dans cet ordre : profil Microsoft, profil Private access, profil Internet access.',
        'Un segment d’application est défini par une destination, un port et un protocole ; les segments ne peuvent pas se chevaucher entre les applications Private Access.',
        'Quand un segment d’une application Global Secure Access chevauche un segment Quick Access, celui de l’application est prioritaire : ce trafic est évalué selon les affectations et les stratégies d’accès conditionnel de l’application.',
        'Une application d’accès par application exige un groupe de connecteurs avec au moins un connecteur actif.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Des utilisateurs bloqués après le déplacement d’un segment', 'Les affectations ne sont pas transférées automatiquement à une nouvelle application d’entreprise, même si un segment qui se chevauche existe dans Quick Access : des utilisateurs qui atteignaient l’application via Quick Access sont bloqués tant qu’ils ne sont pas affectés à l’application d’entreprise.', 'Affectez les utilisateurs et les groupes à l’application avant de déplacer le segment, et prévoyez 15 minutes pour la synchronisation avec les clients.'],
        ['Des segments qui se chevauchent', 'Aucun segment d’application ne peut chevaucher des FQDN, adresses IP ou plages d’un autre segment, dans une application ou entre applications Private Access (seule exception : le chevauchement avec Quick Access).', 'Retirez de Quick Access les segments définis dans des applications d’entreprise, en découpant les sous-réseaux en plages plus petites pour permettre l’exclusion.'],
        ['Un connecteur unique, un point de défaillance unique', 'Une application ne peut pas être créée sans connecteur actif, et un serveur de connecteur peut tomber en panne.', 'Utilisez au moins deux connecteurs par groupe. En cas de panne, retirez les serveurs touchés du groupe, ajoutez des serveurs sains et redémarrez les serveurs touchés pour vider les connexions existantes.'],
        ['Les groupes imbriqués ne sont pas pris en charge', 'Les utilisateurs doivent être affectés directement à l’application ou via un groupe affecté à l’application ; les groupes imbriqués ne sont pas pris en charge.', 'Affectez directement à l’application les groupes qui contiennent les utilisateurs.'],
        ['Le trafic non correspondant n’est pas transféré', 'Le trafic qui ne correspond à aucun profil n’est pas transféré à Global Secure Access ; il ne bénéficie donc pas des stratégies de l’application.', 'Définissez chaque destination privée à couvrir dans Quick Access ou dans un segment d’application, et vérifiez la règle active dans le client (Diagnostics avancés > Profil de transfert, avec le testeur de stratégie).'],
        ['Des connecteurs obsolètes', 'Private Access exige la version 1.5.3417.0 du connecteur au minimum ; il faut réinstaller un connecteur plus ancien. Toutes les versions ne sont pas mises à jour automatiquement.', 'Gardez les deux services Windows (connecteur et programme de mise à jour) en cours d’exécution et surveillez l’historique des versions.'],
      ],
    },

    simulation: {
      heading: 'Suivez une connexion vers une destination privée',
      intro: 'Choisissez la destination, l’affectation de l’utilisateur, l’état du connecteur et l’exigence d’accès conditionnel. Le simulateur suit le trajet décrit plus haut et indique ce qui se passe à chaque étape.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice s’exécute dans votre navigateur avec une configuration inventée. Il ne se connecte à aucun tenant et ne reproduit ni le DNS, ni les ports et protocoles, ni les chevauchements de segments, ni tous les paramètres de Global Secure Access. Pour voir un comportement réel, testez avec le client et le testeur de stratégie dans votre propre environnement.',
      policiesLabel: 'Étapes du trajet évaluées',
      footnote: 'Pour une destination définie à la fois dans une application et dans Quick Access, c’est l’application qui est prioritaire ; ce cas n’est pas modélisé ici.',
      factors: {
        destination: { label: 'Quelle destination ?', name: 'Destination', options: { perapp: 'Segment défini dans une application Global Secure Access', quick: 'Plage définie uniquement dans Quick Access', unlisted: 'Destination non définie dans Private Access' } },
        assignment: { label: 'Affectation de l’utilisateur', name: 'Affectation', options: { assigned: 'Utilisateur affecté à l’application', notAssigned: 'Utilisateur non affecté à l’application' } },
        connector: { label: 'Connecteur', name: 'Connecteur', options: { active: 'Au moins un connecteur actif dans le groupe', none: 'Aucun connecteur actif' } },
        ca: { label: 'Accès conditionnel sur l’application', name: 'Accès conditionnel', options: { none: 'Aucune exigence', mfa: 'Authentification multifacteur exigée' } },
      },
      policies: {
        forward: { name: 'Le client transfère le trafic', scope: 'Le trafic correspond à un segment d’application.', effect: 'Le client transfère ce trafic au service.' },
        assignment: { name: 'L’utilisateur est affecté à l’application', scope: 'Les utilisateurs doivent être affectés à l’application qui définit la destination.' },
        connector: { name: 'Un connecteur actif relaie la connexion', scope: 'Le groupe de connecteurs de l’application doit avoir au moins un connecteur actif.' },
        conditionalAccess: { name: 'Stratégie d’accès conditionnel de l’application', scope: 'Une stratégie fictive exige l’authentification multifacteur pour l’application.' },
      },
      requirements: { assignment: 'affectation de l’utilisateur à l’application', connector: 'connecteur actif dans le groupe', mfa: 'authentification multifacteur' },
      requirementState: { met: 'satisfaite', prompt: 'action de l’utilisateur requise', unmet: 'non satisfaite' },
      results: {
        applies: 'S’applique',
        notApplied: 'Ne s’applique pas',
        condition: 'Condition non remplie ({name} : {value}).',
        excluded: 'Exclu ({name} : {value}).',
        block: 'Bloque la connexion.',
        requires: 'Exige : {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Connexion bloquée', body: 'Une étape du trajet bloque cette connexion.' },
        unmet: { title: 'La connexion ne peut pas être établie', body: 'Une exigence n’est pas satisfaite : {controls}.' },
        prompt: { title: 'Connexion avec vérification supplémentaire', body: 'L’utilisateur devrait satisfaire : {controls}. Une fois la vérification réussie, la connexion peut se poursuivre.' },
        granted: { title: 'Le trafic atteint la ressource privée', body: 'Le client transfère le trafic, l’utilisateur est affecté à l’application et un connecteur actif établit la connexion vers la ressource.' },
        none: { title: 'Trafic non transféré', body: 'Cette destination ne correspond à aucun segment Quick Access ni à aucun segment d’application : elle n’est pas transférée à Global Secure Access et ne bénéficie d’aucune de ces étapes.' },
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour déployer Private Access en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre processus de changement et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'Recensez les noms de domaine complets (FQDN, jokers possibles), adresses IP, plages CIDR ou plages d’IP à IP, et les ports des ressources privées (par exemple 22 pour SSH, 80 et 443 pour HTTP et HTTPS, 445 pour SMB, 3389 pour RDP).',
            'Décidez de ce qui doit toujours passer par le service : c’est le groupe principal de FQDN et d’adresses IP de **Quick Access**.',
            'Réservez l’accès par application aux cas qui l’exigent : appliquer d’autres stratégies d’accès conditionnel à un sous-ensemble d’utilisateurs, sécuriser quelques ressources avec des stratégies différentes, ou les sécuriser pour une période donnée.',
          ],
          note: 'Une application peut avoir jusqu’à 500 segments, et aucun segment ne peut chevaucher un autre entre applications Private Access (seule exception : le chevauchement avec Quick Access, où le segment de l’application est prioritaire). NetBIOS n’est pas pris en charge : utilisez `contoso.local/app1`, pas `contoso/app1`.',
          links: [
            ['global-secure-access/concept-private-access', 'Microsoft Entra Private Access'],
            ['global-secure-access/how-to-configure-per-app-access', 'Configurer l’accès par application'],
          ],
        },
        {
          steps: [
            'Ouvrez les ports sortants 80 et 443 et autorisez l’accès aux URL requises du service et de Microsoft Entra ID.',
            'Connectez-vous au centre d’administration Microsoft Entra et exécutez l’installateur du connecteur sur un Windows Server de votre réseau.',
            'Utilisez la version 1.5.3417.0 ou plus récente. Pour mettre à jour un ancien connecteur, désinstallez-le et supprimez ses dossiers avant de le réinstaller.',
            'Créez un groupe de connecteurs (rôle Application Administrator et licence Microsoft Entra ID P1 ou P2) et utilisez au moins deux connecteurs par groupe pour la haute disponibilité.',
            'Vérifiez l’état dans **Global Secure Access** > **Connect** > **Connectors** et assurez-vous que les deux services Windows (le connecteur et le programme de mise à jour) s’exécutent.',
          ],
          links: [
            ['global-secure-access/how-to-configure-connectors', 'Configurer les connecteurs de réseau privé'],
            ['global-secure-access/concept-connectors', 'Connecteurs de réseau privé Microsoft Entra'],
          ],
        },
        {
          steps: [
            'Connectez-vous avec les rôles Global Secure Access Administrator et Application Administrator.',
            'Allez dans **Global Secure Access** > **Applications** > **Enterprise applications** > **New application**.',
            'Saisissez un nom et choisissez un groupe de connecteurs (il faut au moins un connecteur actif).',
            'Sélectionnez **Add application segment**, choisissez le type de destination (**IP address**, **Fully qualified domain name**, **IP address range (CIDR)** ou **IP address range (IP to IP)**), renseignez les détails et les ports, puis **Apply**. Séparez les ports par des virgules et indiquez les plages avec un trait d’union, par exemple `400-500, 80, 443`.',
            'Sélectionnez **Save**. Vous pouvez ajouter ou modifier des segments plus tard, dans **Network access properties**.',
          ],
          links: [['global-secure-access/how-to-configure-per-app-access', 'Configurer l’accès par application']],
        },
        {
          steps: [
            'Dans **Global Secure Access** > **Applications** > **Enterprise applications**, ouvrez votre application, puis **Users and groups**, et ajoutez des utilisateurs et des groupes. Les groupes imbriqués ne sont pas pris en charge.',
            'Créez les stratégies d’accès conditionnel de l’application : depuis l’application, menu **Conditional Access**, ou depuis **Microsoft Entra ID** > **Conditional Access** > **Policies** > **Create new policy**.',
            'Prévoyez 15 minutes pour que la configuration soit synchronisée avec les clients Global Secure Access.',
          ],
          note: 'Les affectations ne sont pas transférées automatiquement à une nouvelle application d’entreprise, même si un segment qui se chevauche existe dans Quick Access : des utilisateurs qui atteignaient la ressource via Quick Access peuvent être bloqués tant qu’ils ne sont pas affectés à l’application.',
          links: [
            ['global-secure-access/how-to-configure-per-app-access', 'Configurer l’accès par application'],
            ['global-secure-access/how-to-target-resource-private-access-apps', 'Appliquer l’accès conditionnel aux applications Private Access'],
          ],
        },
        {
          steps: [
            'Quand l’application, les ressources et les utilisateurs sont configurés, allez dans **Global Secure Access** > **Connect** > **Traffic forwarding** et activez le **Private access profile**.',
            'Installez le client Global Secure Access sur les appareils des utilisateurs.',
            'Les requêtes réseau envoyées par un appareil avec le client vers un segment de l’application sont captées et acheminées vers l’application interne, sans accès aux autres ressources de votre réseau.',
            'Dans le client, la case d’accès à l’application est cochée par défaut ; si on la décoche, les FQDN et adresses IP de ses segments ne passent plus par le service.',
          ],
          links: [
            ['global-secure-access/concept-traffic-forwarding', 'Profils de transfert du trafic'],
            ['global-secure-access/how-to-install-windows-client', 'Installer le client Global Secure Access pour Windows'],
          ],
        },
        {
          steps: [
            'Sur l’appareil de l’utilisateur, ouvrez le client Global Secure Access.',
            'Allez dans **Advanced Diagnostics** > **Forwarding profile**.',
            'Lisez les règles actives dans l’onglet : la colonne **Priority** indique la priorité, et la plus petite valeur l’emporte.',
            'Pour savoir quelle règle s’applique à une destination précise, utilisez **Policy tester**.',
          ],
          links: [['global-secure-access/how-to-configure-per-app-access', 'Configurer l’accès par application']],
        },
      ],
      items: [
        ['Listez vos destinations privées', 'Recensez les FQDN, adresses IP, plages et ports dont vos utilisateurs ont besoin, puis décidez ce qui doit toujours passer par le service (Quick Access) et ce qui mérite un accès par application.'],
        ['Préparez les connecteurs', 'Installez les connecteurs de réseau privé sur Windows Server dans votre réseau, avec les ports sortants 80 et 443 ouverts et les URL requises accessibles ; utilisez au moins deux connecteurs par groupe, en version 1.5.3417.0 ou plus récente.'],
        ['Créez l’application et ajoutez les segments', 'Dans Global Secure Access > Applications > Applications d’entreprise, créez une application Global Secure Access, choisissez un groupe de connecteurs et ajoutez les segments d’application.'],
        ['Affectez les utilisateurs et l’accès conditionnel', 'Affectez des utilisateurs et des groupes à l’application (sans groupes imbriqués), puis configurez les stratégies d’accès conditionnel pour cette application. Prévoyez 15 minutes pour la synchronisation avec les clients.'],
        ['Activez Private Access et déployez le client', 'Activez Microsoft Entra Private Access et assurez-vous que les appareils des utilisateurs exécutent le client Global Secure Access.'],
        ['Vérifiez la règle active', 'Dans le client Global Secure Access, ouvrez Diagnostics avancés > Profil de transfert et utilisez le testeur de stratégie pour confirmer quelle règle est active pour une destination.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'Private Access',
    brandSub: 'Global Secure Access · notes',
    kicker: 'Global Secure Access · Microsoft Entra Private Access',
    title: 'Private Access, decoded',
    lede: 'Microsoft Entra Private Access lets users reach private applications through the Global Secure Access client, without a legacy VPN. See how traffic gets from a device to an internal resource, what can go wrong, and how to roll it out safely.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 21, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'Microsoft Entra Private Access gives your users, in the office or remote, secured access to your private corporate resources. It builds on Microsoft Entra application proxy and extends access to any private resource, port, and protocol, without requiring a VPN. It offers per-app adaptive access based on Conditional Access.'],
        ['What it is not', 'Global Secure Access includes two products: Microsoft Entra Internet Access, which protects access to the internet and SaaS apps, and Microsoft Entra Private Access, for private resources. This page covers Private Access only.'],
        ['Where to find it', 'In the Microsoft Entra admin center, under Global Secure Access. Applications are under Applications > Enterprise applications, connectors under Connect > Connectors. Configuring an app requires the Global Secure Access Administrator and Application Administrator roles, and a license (Microsoft Entra Private Access or Microsoft Entra Suite).'],
        ['Two ways to define resources', 'Quick Access is the primary group of fully qualified domain names (FQDNs) and IP addresses you always want to secure. A Global Secure Access app (per-app access) scopes a subset of resources, with its own assignments and policies.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'The diagram follows a connection to a private resource through the Global Secure Access client, a Private Access app, and a connector. Select a step.',
      steps: [
        ['The client acquires traffic', 'The Global Secure Access client evaluates traffic against forwarding profiles: the Microsoft access profile, then the Private access profile, then the Internet access profile. Traffic that doesn’t match these profile types isn’t forwarded to Global Secure Access. Private resources come from Quick Access and Private Access enterprise applications.'],
        ['The service checks the app', 'For traffic that matches an application segment, the service applies the app’s assignments and Conditional Access policies (Quick Access or a Global Secure Access app). Users must be assigned to the app.'],
        ['The connector brokers the connection', 'The private network connector, installed on Windows Server inside your network, makes outbound connections to the service and reaches the internal resource. Connectors in a group act as a single unit for high availability and load balancing, and the app is mapped to a connector group.'],
        ['The resource responds', 'The request reaches the internal resource. With per-app access, the client routes to the internal app without any ability to connect to other resources on your network: only the segments defined in the app are in scope.'],
      ],
      anatomy: [
        ['Quick Access', [
          ['Role', 'the primary group of FQDNs, IP addresses, and ranges always tunneled through the service.'],
          ['Use', 'a one-time, easy configuration to replace a VPN, using Conditional Access capabilities.'],
        ]],
        ['Global Secure Access app', [
          ['Contents', 'a name, a connector group, and application segments (destination, port, protocol).'],
          ['Destinations', 'FQDN (including wildcards), IP address, CIDR range, or IP-to-IP range; up to 500 segments.'],
          ['When to use it', 'to apply different Conditional Access policies to a subset of users, secure a few resources with different policies, or secure resources for a specific time frame.'],
        ]],
        ['Connectors and groups', [
          ['Connector', 'lightweight agent installed on Windows Server; outbound connections to the service; stateless.'],
          ['Network prerequisites', 'outbound ports 80 and 443 open and access to the required service and Microsoft Entra ID URLs.'],
          ['Groups', 'at least two connectors per group for high availability; random routing by default, session persistence possible through Microsoft Graph.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'Traffic is evaluated in this order: Microsoft access profile, Private access profile, Internet access profile.',
        'An application segment is defined by a destination, a port, and a protocol; segments can’t overlap between Private Access apps.',
        'When a segment on a Global Secure Access app overlaps a Quick Access segment, the app’s segment takes priority: that traffic is evaluated per the app’s assignments and Conditional Access policies.',
        'A per-app app requires a connector group with at least one active connector.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Users blocked after a segment moves', 'Assignments aren’t automatically transferred to a new enterprise app, even when an overlapping segment exists in Quick Access: users who reached the app through Quick Access are blocked until they’re assigned to the enterprise app.', 'Assign users and groups to the app before moving the segment, and allow 15 minutes for the change to sync to clients.'],
        ['Overlapping segments', 'No application segment can overlap FQDNs, IP addresses, or ranges within or between Private Access apps (the one exception is overlap with Quick Access).', 'Remove segments you define in enterprise apps from Quick Access, breaking subnets into smaller ranges so the exclusion is possible.'],
        ['One connector, one point of failure', 'An app can’t be created without an active connector, and a connector server can go down.', 'Use at least two connectors per group. If servers are down, remove the affected ones from the group, add healthy ones, and restart the affected servers to drain existing connections.'],
        ['Nested groups aren’t supported', 'Users must be assigned directly to the app or through a group assigned to the app; nested groups aren’t supported.', 'Assign the groups that contain the users directly to the app.'],
        ['Unmatched traffic isn’t forwarded', 'Traffic that doesn’t match a profile isn’t forwarded to Global Secure Access, so it doesn’t get the app’s policies.', 'Define every private destination you intend to cover in Quick Access or an app segment, and check the active rule in the client (Advanced Diagnostics > Forwarding profile, with the Policy tester).'],
        ['Outdated connectors', 'Private Access requires connector version 1.5.3417.0 or later; an older connector must be reinstalled. Not every release is updated automatically.', 'Keep both Windows services (the connector and the updater) running, and monitor the version history.'],
      ],
    },

    simulation: {
      heading: 'Follow a connection to a private destination',
      intro: 'Choose the destination, the user’s assignment, the connector state, and the Conditional Access requirement. The simulator follows the path described above and shows what happens at each step.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise runs in your browser with an invented configuration. It doesn’t connect to any tenant and doesn’t reproduce DNS, ports and protocols, overlapping segments, or every Global Secure Access setting. To see real behavior, test with the client and the Policy tester in your own environment.',
      policiesLabel: 'Path steps evaluated',
      footnote: 'For a destination defined in both an app and Quick Access, the app takes priority; that case isn’t modeled here.',
      factors: {
        destination: { label: 'Which destination?', name: 'Destination', options: { perapp: 'Segment defined in a Global Secure Access app', quick: 'Range defined only in Quick Access', unlisted: 'Destination not defined in Private Access' } },
        assignment: { label: 'User assignment', name: 'Assignment', options: { assigned: 'User assigned to the app', notAssigned: 'User not assigned to the app' } },
        connector: { label: 'Connector', name: 'Connector', options: { active: 'At least one active connector in the group', none: 'No active connector' } },
        ca: { label: 'Conditional Access on the app', name: 'Conditional Access', options: { none: 'No requirement', mfa: 'Multifactor authentication required' } },
      },
      policies: {
        forward: { name: 'The client forwards the traffic', scope: 'The traffic matches an application segment.', effect: 'The client forwards this traffic to the service.' },
        assignment: { name: 'The user is assigned to the app', scope: 'Users must be assigned to the app that defines the destination.' },
        connector: { name: 'An active connector brokers the connection', scope: 'The app’s connector group must have at least one active connector.' },
        conditionalAccess: { name: 'The app’s Conditional Access policy', scope: 'A fictional policy requires multifactor authentication for the app.' },
      },
      requirements: { assignment: 'user assignment to the app', connector: 'active connector in the group', mfa: 'multifactor authentication' },
      requirementState: { met: 'satisfied', prompt: 'user action required', unmet: 'not satisfied' },
      results: {
        applies: 'Applies',
        notApplied: 'Doesn’t apply',
        condition: 'Condition not met ({name}: {value}).',
        excluded: 'Excluded ({name}: {value}).',
        block: 'Blocks the connection.',
        requires: 'Requires: {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Connection blocked', body: 'A step of the path blocks this connection.' },
        unmet: { title: 'The connection can’t be established', body: 'A requirement isn’t satisfied: {controls}.' },
        prompt: { title: 'Connection with extra verification', body: 'The user would need to satisfy: {controls}. Once the verification succeeds, the connection can proceed.' },
        granted: { title: 'Traffic reaches the private resource', body: 'The client forwards the traffic, the user is assigned to the app, and an active connector brokers the connection to the resource.' },
        none: { title: 'Traffic not forwarded', body: 'This destination matches no Quick Access segment and no application segment: it isn’t forwarded to Global Secure Access and gets none of these steps.' },
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to roll out Private Access while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your change process, and validate them against the current Microsoft Learn documentation before any production rollout.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'List the fully qualified domain names (FQDNs, wildcards allowed), IP addresses, CIDR ranges or IP-to-IP ranges, and the ports of the private resources (for example 22 for SSH, 80 and 443 for HTTP and HTTPS, 445 for SMB, 3389 for RDP).',
            'Decide what should always go through the service: that’s the primary group of FQDNs and IP addresses in **Quick Access**.',
            'Keep per-app access for cases that call for it: applying different Conditional Access policies to a subset of users, securing a few resources with different policies, or securing them for a specific time frame.',
          ],
          note: 'An app can have up to 500 segments, and no segment can overlap another across Private Access apps (the one exception is overlap with Quick Access, where the app’s segment takes priority). NetBIOS isn’t supported: use `contoso.local/app1`, not `contoso/app1`.',
          links: [
            ['global-secure-access/concept-private-access', 'Microsoft Entra Private Access'],
            ['global-secure-access/how-to-configure-per-app-access', 'Configure per-app access'],
          ],
        },
        {
          steps: [
            'Open outbound ports 80 and 443 and allow access to the required service and Microsoft Entra ID URLs.',
            'Sign in to the Microsoft Entra admin center and run the connector installer on a Windows Server inside your network.',
            'Use version 1.5.3417.0 or later. To update an older connector, uninstall it and delete its folders before reinstalling.',
            'Create a connector group (Application Administrator role and a Microsoft Entra ID P1 or P2 license) and use at least two connectors per group for high availability.',
            'Check the status under **Global Secure Access** > **Connect** > **Connectors**, and make sure both Windows services (the connector and the updater) are running.',
          ],
          links: [
            ['global-secure-access/how-to-configure-connectors', 'Configure private network connectors'],
            ['global-secure-access/concept-connectors', 'Microsoft Entra private network connectors'],
          ],
        },
        {
          steps: [
            'Sign in with the Global Secure Access Administrator and Application Administrator roles.',
            'Go to **Global Secure Access** > **Applications** > **Enterprise applications** > **New application**.',
            'Enter a name and select a connector group (you need at least one active connector).',
            'Select **Add application segment**, choose the destination type (**IP address**, **Fully qualified domain name**, **IP address range (CIDR)**, or **IP address range (IP to IP)**), fill in the details and ports, then **Apply**. Separate ports with commas and write ranges with a hyphen, for example `400-500, 80, 443`.',
            'Select **Save**. You can add or edit segments later, under **Network access properties**.',
          ],
          links: [['global-secure-access/how-to-configure-per-app-access', 'Configure per-app access']],
        },
        {
          steps: [
            'In **Global Secure Access** > **Applications** > **Enterprise applications**, open your application, then **Users and groups**, and add users and groups. Nested groups aren’t supported.',
            'Create the app’s Conditional Access policies: from the app, the **Conditional Access** menu, or from **Microsoft Entra ID** > **Conditional Access** > **Policies** > **Create new policy**.',
            'Allow 15 minutes for the configuration to sync to Global Secure Access clients.',
          ],
          note: 'Assignments aren’t automatically transferred to a new enterprise app, even when an overlapping segment exists in Quick Access: users who reached the resource through Quick Access can be blocked until they’re assigned to the app.',
          links: [
            ['global-secure-access/how-to-configure-per-app-access', 'Configure per-app access'],
            ['global-secure-access/how-to-target-resource-private-access-apps', 'Apply Conditional Access policies to Private Access apps'],
          ],
        },
        {
          steps: [
            'Once the app, the resources, and the users are configured, go to **Global Secure Access** > **Connect** > **Traffic forwarding** and turn on the **Private access profile**.',
            'Install the Global Secure Access client on users’ devices.',
            'Network requests sent from a device with the client to an app segment are acquired and routed to the internal app, with no ability to connect to other resources on your network.',
            'In the client, the access checkbox for the app is selected by default; if it’s cleared, the FQDNs and IP addresses in its segments aren’t tunneled through the service.',
          ],
          links: [
            ['global-secure-access/concept-traffic-forwarding', 'Traffic forwarding profiles'],
            ['global-secure-access/how-to-install-windows-client', 'Install the Global Secure Access client for Windows'],
          ],
        },
        {
          steps: [
            'On the user’s device, open the Global Secure Access client.',
            'Go to **Advanced Diagnostics** > **Forwarding profile**.',
            'Read the active rules on the tab: the **Priority** column shows the priority, and the smaller value wins.',
            'To find out which rule applies to a specific destination, use **Policy tester**.',
          ],
          links: [['global-secure-access/how-to-configure-per-app-access', 'Configure per-app access']],
        },
      ],
      items: [
        ['List your private destinations', 'Inventory the FQDNs, IP addresses, ranges, and ports your users need, then decide what should always go through the service (Quick Access) and what deserves per-app access.'],
        ['Prepare the connectors', 'Install private network connectors on Windows Server inside your network, with outbound ports 80 and 443 open and the required URLs reachable; use at least two connectors per group, at version 1.5.3417.0 or later.'],
        ['Create the app and add segments', 'In Global Secure Access > Applications > Enterprise applications, create a Global Secure Access app, choose a connector group, and add application segments.'],
        ['Assign users and Conditional Access', 'Assign users and groups to the app (no nested groups), then configure Conditional Access policies for it. Allow 15 minutes for clients to sync.'],
        ['Enable Private Access and deploy the client', 'Enable Microsoft Entra Private Access, and make sure users’ devices run the Global Secure Access client.'],
        ['Verify the active rule', 'In the Global Secure Access client, open Advanced Diagnostics > Forwarding profile and use the Policy tester to confirm which rule is active for a destination.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
