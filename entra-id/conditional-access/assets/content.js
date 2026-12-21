'use strict';

const guideContent = {
  // Language-neutral rules of the fictional policies used by the simulator.
  simulation: {
    defaults: { who: 'user', app: 'm365', client: 'modern', device: 'compliant', mode: 'on' },
    factors: [
      { id: 'who', options: ['user', 'admin', 'emergency'] },
      { id: 'app', options: ['m365', 'finance'] },
      { id: 'client', options: ['modern', 'legacy'] },
      { id: 'device', options: ['compliant', 'other'] },
      { id: 'mode', options: ['on', 'report'] },
    ],
    policies: [
      { id: 'mfaAdmins', when: { who: ['admin'] }, requires: ['mfa'] },
      { id: 'blockLegacy', when: { client: ['legacy'] }, unless: { who: ['emergency'] }, block: true },
      { id: 'deviceFinance', when: { app: ['finance'] }, unless: { who: ['emergency'] }, requires: ['compliant'] },
    ],
    requirements: {
      mfa: {},
      compliant: { met: { device: ['compliant'] } },
    },
    requirementOrder: ['mfa', 'compliant'],
  },

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['identity/conditional-access/overview', 'What is Conditional Access?', 'Qu’est-ce que l’accès conditionnel ?',
      'Signals, decisions, and the admin experience.', 'Signaux, décisions et expérience d’administration.'],
    ['identity/conditional-access/concept-conditional-access-policies', 'Build a Conditional Access policy', 'Créer une stratégie d’accès conditionnel',
      'Assignments, access controls, and the two enforcement phases.', 'Affectations, contrôles d’accès et les deux phases d’application.'],
    ['identity/conditional-access/concept-conditional-access-report-only', 'Policy insights and report-only mode', 'Insights de stratégie et mode rapport seul',
      'Evaluation results and how to review them.', 'Résultats d’évaluation et façon de les examiner.'],
    ['identity/conditional-access/what-if-tool', 'The Conditional Access What If tool', 'L’outil What If de l’accès conditionnel',
      'Simulate a sign-in against your real policies.', 'Simuler une connexion par rapport à vos stratégies réelles.'],
    ['identity/role-based-access-control/security-emergency-access', 'Manage emergency access admin accounts', 'Gérer les comptes d’administrateur d’accès d’urgence',
      'How to avoid locking yourself out of the tenant.', 'Comment éviter de vous verrouiller hors du tenant.'],
    ['identity/conditional-access/concept-conditional-access-policy-common', 'Common Conditional Access policies', 'Stratégies d’accès conditionnel courantes',
      'Policies useful to most organizations.', 'Stratégies utiles à la plupart des organisations.'],
  ],

  fr: {
    brandTitle: 'Accès conditionnel',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · Accès conditionnel',
    title: 'L’accès conditionnel, décodé',
    lede: 'L’accès conditionnel est le moteur de stratégies qui décide, une fois l’utilisateur connecté, si Microsoft Entra accorde l’accès, le bloque ou ajoute des exigences. Voyez comment une stratégie est construite, ce qui peut mal tourner et comment la déployer prudemment.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 21 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'Microsoft le décrit comme son moteur de stratégies Zero Trust. Il rassemble des signaux, prend une décision et applique la politique de l’organisation. Une stratégie est une instruction « si… alors » : si un utilisateur veut accéder à une ressource, alors il doit effectuer une action.'],
        ['Ce que ce n’est pas', 'Ce n’est pas une méthode de connexion : les stratégies sont appliquées après l’authentification de premier facteur. Ce n’est pas non plus conçu comme première ligne de défense contre des scénarios comme les attaques par déni de service, même s’il peut utiliser les signaux de ces événements.'],
        ['Où le trouver', 'Dans le centre d’administration Microsoft Entra, sous Entra ID > Accès conditionnel. La page Vue d’ensemble résume l’activité récente, l’onglet Couverture montre les applications avec et sans stratégie sur les sept derniers jours, et la page Stratégies liste toutes les stratégies, y compris celles en mode rapport seul, avec l’outil What If.'],
        ['Pourquoi il existe', 'Les administrateurs ont deux objectifs : permettre aux utilisateurs d’être productifs où et quand ils le souhaitent, et protéger les ressources de l’organisation. L’accès conditionnel applique les bons contrôles quand c’est nécessaire, sans gêner la productivité.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Chaque stratégie associe des affectations (qui, quoi, où) à des contrôles d’accès (ce qui doit se passer). L’évaluation se déroule en deux phases. Sélectionnez une étape.',
      steps: [
        ['Connexion de premier facteur', 'L’utilisateur termine l’authentification de premier facteur. Les stratégies d’accès conditionnel ne sont appliquées qu’après cette étape.'],
        ['Phase 1 : collecte', 'Microsoft Entra rassemble les détails de session nécessaires à l’évaluation, comme l’emplacement réseau et l’identité de l’appareil. Cette phase s’applique aux stratégies activées et à celles en mode rapport seul.'],
        ['Phase 2 : application', 'Microsoft Entra utilise ces détails pour repérer les exigences non satisfaites. Si une stratégie utilise le contrôle d’octroi « Bloquer l’accès », l’application s’arrête et l’utilisateur est bloqué. Sinon, l’utilisateur doit satisfaire les contrôles manquants dans un ordre documenté : authentification multifacteur, appareil conforme, appareil joint par jonction hybride Microsoft Entra, application cliente approuvée, stratégie de protection des applications, changement de mot de passe, conditions d’utilisation, puis contrôles personnalisés. Cette phase s’applique aux stratégies activées.'],
        ['Contrôles de session', 'Une fois tous les contrôles d’octroi satisfaits, les contrôles de session s’appliquent : restrictions appliquées par l’application, Microsoft Defender for Cloud Apps et durée de vie des jetons.'],
      ],
      anatomy: [
        ['Affectations : qui, quoi, où', [
          ['Utilisateurs et groupes', 'utilisateurs, groupes, rôles d’annuaire et invités externes ; identités de charge de travail avec les licences Workload ID.'],
          ['Ressources cibles', 'applications cloud, actions utilisateur ou contextes d’authentification.'],
          ['Réseau', 'adresses IP, zones géographiques et réseau conforme de Global Secure Access.'],
          ['Conditions', 'risque de connexion, plateformes d’appareils, applications clientes et filtre d’appareils.'],
        ]],
        ['Contrôles d’accès : que faire', [
          ['Bloquer l’accès', 'le contrôle le plus restrictif.'],
          ['Accorder l’accès', 'avec un ou plusieurs contrôles : authentification multifacteur, force d’authentification, appareil conforme, appareil joint par jonction hybride, application cliente approuvée, stratégie de protection des applications, changement de mot de passe, conditions d’utilisation. Tous les contrôles sélectionnés, ou l’un d’entre eux.'],
          ['Contrôles de session', 'restrictions appliquées par l’application, Conditional Access App Control, fréquence de connexion et session de navigateur persistante.'],
        ]],
        ['Exemples de signaux', [
          ['Utilisateur, groupe ou agent', 'cibler des utilisateurs, des groupes et, en préversion, des agents.'],
          ['Emplacement IP', 'plages d’adresses ou pays et régions.'],
          ['Appareil', 'plateforme ou état de l’appareil, avec des filtres.'],
          ['Application', 'applications cloud, locales et ressources d’agent.'],
          ['Risque', 'détections en temps réel et calculées de Microsoft Entra ID Protection.'],
          ['Defender for Cloud Apps', 'surveillance et contrôle des sessions en temps réel.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'Toutes les affectations d’une stratégie sont combinées avec un ET : elles doivent toutes être satisfaites pour que la stratégie s’applique.',
        'Quand plusieurs stratégies s’appliquent à une même connexion, toutes doivent être satisfaites. Si l’une exige l’authentification multifacteur et une autre un appareil conforme, l’utilisateur doit faire les deux.',
        'Un contrôle « Bloquer l’accès » arrête l’application : l’utilisateur est bloqué.',
        'Une stratégie contient au minimum un nom, des utilisateurs ou des groupes, des ressources cibles et un contrôle d’octroi ou de blocage.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Verrouiller les administrateurs', 'Le blocage d’accès est puissant et demande une bonne maîtrise. Une stratégie qui bloque ou restreint la connexion peut aussi empêcher l’utilisation des comptes d’accès d’urgence censés vous permettre de reprendre la main.', 'Créez au moins deux comptes d’accès d’urgence et excluez-les de toute stratégie qui bloque ou restreint la connexion. Les stratégies en mode rapport seul ne bloquent pas l’accès et n’exigent pas cette exclusion.'],
        ['Des applications sans couverture', 'Une application sans stratégie n’est pas protégée par l’accès conditionnel, et on ne corrige pas ce qu’on ne voit pas.', 'Consultez régulièrement l’onglet Couverture et décidez, pour chaque application non couverte, si une stratégie est nécessaire.'],
        ['Des stratégies qui s’additionnent', 'Comme toutes les stratégies applicables doivent être satisfaites, en ajouter peut ajouter des exigences. Un utilisateur peut devoir effectuer l’authentification multifacteur et utiliser un appareil conforme, et une seule stratégie de blocage met fin à l’évaluation.', 'Vérifiez l’effet combiné des stratégies, pas seulement celui de chacune, avec les résultats du mode rapport seul et l’outil What If.'],
        ['Appartenance évaluée à l’émission du jeton', 'Les stratégies qui ciblent des rôles ou des groupes ne sont évaluées qu’à l’émission d’un jeton. Un utilisateur nouvellement ajouté n’est pas soumis à la stratégie avant d’obtenir un nouveau jeton, et un jeton déjà émis n’est pas affecté rétroactivement.', 'Déclenchez l’évaluation à l’activation du rôle ou de l’appartenance au groupe, par exemple avec Microsoft Entra Privileged Identity Management (bonne pratique documentée).'],
        ['Des signaux peu fiables', 'La plateforme de l’appareil provient de sources non vérifiées, comme les chaînes d’agent utilisateur, qui peuvent être modifiées.', 'Ne considérez pas cette condition comme une frontière de sécurité à elle seule.'],
        ['Des outils de test limités', 'Une stratégie en mode rapport seul qui exige un appareil conforme peut inviter les utilisateurs de macOS, iOS et Android à choisir un certificat d’appareil, même si la conformité n’est pas appliquée. L’outil What If ne teste pas les dépendances de service : tester une stratégie pour Teams ne tient pas compte d’une stratégie appliquée à Exchange Online.', 'Excluez ces plateformes des stratégies de conformité en mode rapport seul et testez séparément les services dépendants.'],
      ],
    },

    simulation: {
      heading: 'Testez une connexion face à trois stratégies fictives',
      intro: 'Choisissez qui se connecte, ce qu’il ouvre, avec quel client et depuis quel appareil. Le simulateur évalue trois stratégies fictives et indique lesquelles s’appliquent et ce qu’elles exigeraient.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice s’exécute dans votre navigateur avec trois stratégies inventées. Il ne se connecte à aucun tenant et ne reproduit ni tous les signaux, ni tous les paramètres, ni les dépendances de service de Microsoft Entra. Pour voir des résultats réels, utilisez le mode rapport seul, l’outil What If et les journaux de connexion de votre propre tenant.',
      policiesLabel: 'Stratégies fictives évaluées',
      footnote: 'Le compte d’accès d’urgence est exclu des trois stratégies, comme Microsoft le recommande pour les stratégies qui bloquent ou restreignent la connexion.',
      factors: {
        who: { label: 'Qui se connecte ?', name: 'Utilisateur', options: { user: 'Utilisateur standard', admin: 'Utilisateur avec un rôle d’administrateur', emergency: 'Compte d’accès d’urgence' } },
        app: { label: 'Que veut-il ouvrir ?', name: 'Application', options: { m365: 'Application Microsoft 365', finance: 'Application interne de finance' } },
        client: { label: 'Avec quel client ?', name: 'Client', options: { modern: 'Navigateur ou client moderne', legacy: 'Client d’authentification héritée' } },
        device: { label: 'Depuis quel appareil ?', name: 'Appareil', options: { compliant: 'Appareil conforme', other: 'Appareil non conforme ou non géré' } },
        mode: { label: 'État des stratégies', name: 'État', options: { on: 'Activées', report: 'Rapport seul' } },
      },
      policies: {
        mfaAdmins: { name: 'Exiger l’authentification multifacteur pour les administrateurs', scope: 'Utilisateurs avec un rôle d’administrateur, toutes les applications. Octroi : exiger l’authentification multifacteur.' },
        blockLegacy: { name: 'Bloquer l’authentification héritée', scope: 'Tous les utilisateurs, clients d’authentification héritée. Bloquer l’accès.' },
        deviceFinance: { name: 'Appareil conforme pour l’application de finance', scope: 'Tous les utilisateurs, application interne de finance. Octroi : exiger un appareil conforme.' },
      },
      requirements: { mfa: 'authentification multifacteur', compliant: 'appareil conforme' },
      requirementState: { met: 'déjà satisfait', prompt: 'action de l’utilisateur requise', unmet: 'ne peut pas être satisfait par cette connexion' },
      orderNote: 'Les contrôles non satisfaits sont demandés dans l’ordre documenté : authentification multifacteur, puis appareil conforme.',
      results: {
        applies: 'S’applique',
        notApplied: 'Ne s’applique pas',
        condition: 'Condition non remplie ({name} : {value}).',
        excluded: 'Exclu ({name} : {value}).',
        block: 'Bloque l’accès.',
        requires: 'Exige : {controls}.',
      },
      reportStatus: {
        success: 'Rapport seul : réussite',
        failure: 'Rapport seul : échec',
        userAction: 'Rapport seul : action utilisateur requise',
        notApplied: 'Rapport seul : non appliquée',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Accès bloqué', body: 'Une stratégie avec le contrôle « Bloquer l’accès » s’applique : l’application s’arrête et l’utilisateur est bloqué.' },
        unmet: { title: 'Accès non accordé', body: 'Un contrôle exigé ne peut pas être satisfait par cette connexion : {controls}. L’accès n’est pas accordé tant qu’il n’est pas satisfait.' },
        prompt: { title: 'Accès avec des étapes supplémentaires', body: 'L’utilisateur devrait satisfaire : {controls}. Une fois les contrôles satisfaits, l’accès peut se poursuivre.' },
        granted: { title: 'Exigences déjà satisfaites', body: 'Les stratégies qui s’appliquent sont satisfaites par cette connexion.' },
        none: { title: 'Aucune stratégie ne s’applique', body: 'Aucune des trois stratégies fictives ne s’applique à cette connexion.' },
      },
      report: {
        title: 'Mode rapport seul : rien n’est appliqué',
        body: 'Les stratégies sont évaluées et leurs résultats consignés, mais la connexion n’est pas modifiée.',
        ifEnabled: 'Si les stratégies étaient activées :',
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour déployer une stratégie en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre processus de changement et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      items: [
        ['Regardez votre couverture', 'Ouvrez l’accès conditionnel dans le centre d’administration Microsoft Entra et consultez la vue d’ensemble et l’onglet Couverture pour repérer les applications sans stratégie.'],
        ['Sécurisez vos accès d’urgence', 'Créez au moins deux comptes d’accès d’urgence cloud uniquement, protégez-les avec une clé d’accès (FIDO2) ou l’authentification par certificat, et excluez-les des stratégies qui bloquent ou restreignent la connexion.'],
        ['Partez d’un modèle', 'Créez vos stratégies de zéro ou partez d’un modèle dans le portail ou avec Microsoft Graph. Parmi les stratégies courantes : exiger l’authentification multifacteur pour les rôles d’administration et bloquer l’authentification héritée.'],
        ['Commencez en rapport seul', 'Créez la stratégie en mode rapport seul et examinez les résultats dans les journaux de connexion, la vue d’impact des stratégies ou le classeur d’insights avant de la passer à Activé.'],
        ['Simulez les cas inhabituels avec What If', 'Utilisez l’outil What If (Stratégies > What If) pour voir quelles stratégies s’appliquent à un utilisateur, une application et des conditions de connexion donnés. Il ne prend en compte que les stratégies activées ou en rapport seul, et ne teste pas les dépendances de service.'],
        ['Évaluez à l’activation', 'Pour les stratégies qui ciblent des rôles ou des groupes, déclenchez l’évaluation lors de l’activation du rôle ou de l’appartenance, par exemple avec Privileged Identity Management.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'Conditional Access',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · Conditional Access',
    title: 'Conditional Access, decoded',
    lede: 'Conditional Access is the policy engine that decides, after a user signs in, whether Microsoft Entra grants access, blocks it, or adds requirements. See how a policy is built, what can go wrong, and how to roll one out safely.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 21, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'Microsoft describes it as its Zero Trust policy engine. It brings signals together, makes a decision, and enforces the organization’s policy. A policy is an if-then statement: if a user wants to access a resource, then they must complete an action.'],
        ['What it is not', 'It is not a sign-in method: policies are enforced after first-factor authentication. It is also not intended to be the front line against scenarios such as denial-of-service attacks, although it can use signals from those events.'],
        ['Where to find it', 'In the Microsoft Entra admin center, under Entra ID > Conditional Access. The Overview page summarizes recent activity, the Coverage tab shows applications with and without policy coverage over the past seven days, and the Policies page lists every policy, including report-only ones, with the What If tool.'],
        ['Why it exists', 'Admins have two goals: let users be productive wherever and whenever, and protect the organization’s assets. Conditional Access applies the right controls when needed without interfering with productivity.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'Every policy combines assignments (who, what, where) with access controls (what must happen). Evaluation runs in two phases. Select a step.',
      steps: [
        ['First-factor sign-in', 'The user completes first-factor authentication. Conditional Access policies are enforced only after this step.'],
        ['Phase 1: collect', 'Microsoft Entra gathers the session details needed for evaluation, such as network location and device identity. This phase runs for enabled policies and for report-only policies.'],
        ['Phase 2: enforce', 'Microsoft Entra uses those details to find unmet requirements. If a policy has the block grant control, enforcement stops and the user is blocked. Otherwise the user must satisfy the missing controls in a documented order: multifactor authentication, compliant device, Microsoft Entra hybrid joined device, approved client app, app protection policy, password change, terms of use, then custom controls. This phase runs for enabled policies.'],
        ['Session controls', 'Once all grant controls are satisfied, session controls apply: app enforced restrictions, Microsoft Defender for Cloud Apps, and token lifetime.'],
      ],
      anatomy: [
        ['Assignments: who, what, where', [
          ['Users and groups', 'users, groups, directory roles, and external guests; workload identities with Workload ID licenses.'],
          ['Target resources', 'cloud applications, user actions, or authentication contexts.'],
          ['Network', 'IP addresses, geographies, and the Global Secure Access compliant network.'],
          ['Conditions', 'sign-in risk, device platforms, client apps, and filter for devices.'],
        ]],
        ['Access controls: what to do', [
          ['Block access', 'the most restrictive control.'],
          ['Grant access', 'with one or more controls: multifactor authentication, authentication strength, compliant device, hybrid joined device, approved client app, app protection policy, password change, terms of use. All the selected controls, or one of them.'],
          ['Session controls', 'app enforced restrictions, Conditional Access App Control, sign-in frequency, and persistent browser session.'],
        ]],
        ['Example signals', [
          ['User, group, or agent', 'target users, groups, and, in preview, agents.'],
          ['IP location', 'address ranges or countries and regions.'],
          ['Device', 'device platform or state, with filters.'],
          ['Application', 'cloud apps, on-premises apps, and agent resources.'],
          ['Risk', 'real-time and calculated detections from Microsoft Entra ID Protection.'],
          ['Defender for Cloud Apps', 'real-time session monitoring and control.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'All assignments in a policy are combined with AND: they must all be satisfied for the policy to apply.',
        'When several policies apply to the same sign-in, all of them must be satisfied. If one requires multifactor authentication and another a compliant device, the user must do both.',
        'A block grant control stops enforcement: the user is blocked.',
        'A policy needs at least a name, users or groups, target resources, and a grant or block control.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Locking administrators out', 'Block access is powerful and requires appropriate knowledge to use effectively. A policy that blocks or restricts sign-in can also stop the emergency access accounts that exist to help you recover.', 'Create two or more emergency access accounts and exclude them from every policy that blocks or restricts sign-in. Report-only policies don’t block access and don’t need that exclusion.'],
        ['Applications without coverage', 'An application with no policy isn’t protected by Conditional Access, and you can’t fix what you can’t see.', 'Review the Coverage tab regularly and decide, for each uncovered application, whether a policy is needed.'],
        ['Policies that stack up', 'Because all applicable policies must be satisfied, adding policies can add requirements. A user can end up needing multifactor authentication and a compliant device, and a single block policy ends the evaluation.', 'Check the combined effect of policies, not just each one, using report-only results and the What If tool.'],
        ['Membership checked at token issuance', 'Policies that target roles or groups are evaluated only when a token is issued. A newly added user isn’t subject to the policy until they get a new token, and a token already issued isn’t affected retroactively.', 'Trigger evaluation at role or group activation, for example with Microsoft Entra Privileged Identity Management (the documented best practice).'],
        ['Signals you can’t fully trust', 'Device platform information comes from unverified sources, such as user agent strings, which can be changed.', 'Don’t treat that condition as a security boundary on its own.'],
        ['Test tools have limits', 'A report-only policy that requires a compliant device can prompt users on macOS, iOS, and Android to select a device certificate even though compliance isn’t enforced. The What If tool doesn’t test service dependencies: testing a Teams policy doesn’t account for a policy applied to Exchange Online.', 'Exclude those platforms from report-only compliance policies, and test dependent services separately.'],
      ],
    },

    simulation: {
      heading: 'Try a sign-in against three fictional policies',
      intro: 'Choose who signs in, what they open, which client they use, and from which device. The simulator evaluates three fictional policies and shows which ones apply and what they would require.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise runs in your browser with three invented policies. It doesn’t connect to any tenant and doesn’t reproduce every signal, setting, or service dependency of Microsoft Entra. To see real results, use report-only mode, the What If tool, and the sign-in logs in your own tenant.',
      policiesLabel: 'Fictional policies evaluated',
      footnote: 'The emergency access account is excluded from all three policies, as Microsoft recommends for policies that block or restrict sign-in.',
      factors: {
        who: { label: 'Who signs in?', name: 'User', options: { user: 'Standard user', admin: 'User with an administrator role', emergency: 'Emergency access account' } },
        app: { label: 'What do they open?', name: 'App', options: { m365: 'Microsoft 365 app', finance: 'Internal finance app' } },
        client: { label: 'Which client?', name: 'Client', options: { modern: 'Browser or modern client', legacy: 'Legacy authentication client' } },
        device: { label: 'Which device?', name: 'Device', options: { compliant: 'Compliant device', other: 'Non-compliant or unmanaged device' } },
        mode: { label: 'Policy state', name: 'State', options: { on: 'Enabled', report: 'Report-only' } },
      },
      policies: {
        mfaAdmins: { name: 'Require multifactor authentication for administrators', scope: 'Users with an administrator role, all apps. Grant: require multifactor authentication.' },
        blockLegacy: { name: 'Block legacy authentication', scope: 'All users, legacy authentication clients. Block access.' },
        deviceFinance: { name: 'Compliant device for the finance app', scope: 'All users, the internal finance app. Grant: require a compliant device.' },
      },
      requirements: { mfa: 'multifactor authentication', compliant: 'compliant device' },
      requirementState: { met: 'already satisfied', prompt: 'user action required', unmet: 'can’t be satisfied by this sign-in' },
      orderNote: 'Unmet controls are requested in the documented order: multifactor authentication, then compliant device.',
      results: {
        applies: 'Applies',
        notApplied: 'Doesn’t apply',
        condition: 'Condition not met ({name}: {value}).',
        excluded: 'Excluded ({name}: {value}).',
        block: 'Blocks access.',
        requires: 'Requires: {controls}.',
      },
      reportStatus: {
        success: 'Report-only: Success',
        failure: 'Report-only: Failure',
        userAction: 'Report-only: User action required',
        notApplied: 'Report-only: Not applied',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Access blocked', body: 'A policy with the block control applies, so enforcement stops and the user is blocked.' },
        unmet: { title: 'Access not granted', body: 'A required control can’t be satisfied by this sign-in: {controls}. Access isn’t granted until it is satisfied.' },
        prompt: { title: 'Access with extra steps', body: 'The user would need to satisfy: {controls}. Once the controls are satisfied, access can proceed.' },
        granted: { title: 'Requirements already met', body: 'The policies that apply are satisfied by this sign-in.' },
        none: { title: 'No policy applies', body: 'None of the three fictional policies applies to this sign-in.' },
      },
      report: {
        title: 'Report-only mode: nothing is enforced',
        body: 'The policies are evaluated and their results logged, but the sign-in isn’t changed.',
        ifEnabled: 'If the policies were enabled:',
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to roll out a policy while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your change process, and validate them against the current Microsoft Learn documentation before any production rollout.',
      items: [
        ['Look at your coverage', 'Open Conditional Access in the Microsoft Entra admin center and review the Overview and Coverage tabs to find applications with no policy.'],
        ['Secure your emergency access', 'Create two or more cloud-only emergency access accounts, protect them with a passkey (FIDO2) or certificate-based authentication, and exclude them from policies that block or restrict sign-in.'],
        ['Start from a template', 'Create policies from scratch or start with a template in the portal or with Microsoft Graph. Common policies include requiring multifactor authentication for administrative roles and blocking legacy authentication.'],
        ['Start in report-only', 'Create the policy in report-only mode and review the results in the sign-in logs, the policy impact view, or the insights workbook before switching it to On.'],
        ['Simulate unusual cases with What If', 'Use the What If tool (Policies > What If) to see which policies apply to a given user, app, and sign-in conditions. It only includes enabled and report-only policies, and doesn’t test service dependencies.'],
        ['Evaluate at activation', 'For policies that target roles or groups, trigger evaluation when the role or group membership is activated, for example with Privileged Identity Management.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
