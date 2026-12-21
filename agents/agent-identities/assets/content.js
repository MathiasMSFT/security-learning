'use strict';

const guideContent = {
  // Language-neutral rules of the fictional Conditional Access policies used by the simulator.
  simulation: {
    defaults: { pattern: 'delegated', risk: 'none', setup: 'identityOnly' },
    factors: [
      { id: 'pattern', options: ['delegated', 'autonomous', 'agentUser'] },
      { id: 'risk', options: ['none', 'high'] },
      { id: 'setup', options: ['identityOnly', 'both'] },
    ],
    policies: [
      { id: 'delegatedMfa', when: { pattern: ['delegated'] }, requires: ['mfa'] },
      { id: 'blockIdentity', when: { pattern: ['autonomous'], risk: ['high'] }, block: true },
      { id: 'blockAgentUser', when: { pattern: ['agentUser'], risk: ['high'], setup: ['both'] }, block: true },
    ],
    requirements: {
      mfa: {},
    },
    requirementOrder: ['mfa'],
  },

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['agent-id/what-are-agent-identities', 'What are agent identities?', 'Que sont les identités d’agent ?',
      'Agent identities versus application and human identities.', 'Identités d’agent, d’application et humaines : les différences.'],
    ['agent-id/agent-blueprint', 'Agent identity blueprints', 'Modèles d’identité d’agent (blueprints)',
      'The template object, instance modes, and shared properties.', 'L’objet modèle, les modes d’instance et les propriétés partagées.'],
    ['agent-id/agent-owners-sponsors-managers', 'Owners, sponsors, and managers', 'Propriétaires, sponsors et responsables',
      'The administrative model for agents.', 'Le modèle d’administration des agents.'],
    ['identity/conditional-access/agent-id', 'Conditional Access for agents', 'Accès conditionnel pour les agents',
      'Access patterns and how to target each token subject.', 'Modèles d’accès et ciblage de chaque sujet de jeton.'],
    ['id-governance/agent-id-governance-overview', 'Governing agent identities and access', 'Gouverner les identités et accès des agents',
      'Lifecycle, sponsors, and access governance for agents.', 'Cycle de vie, sponsors et gouvernance des accès des agents.'],
    ['agent-id/best-practices-agent-id', 'Best practices for Microsoft Entra Agent ID', 'Bonnes pratiques pour Microsoft Entra Agent ID',
      'Blueprint design, credentials, access controls, and monitoring.', 'Conception des blueprints, informations d’identification, contrôles d’accès et supervision.'],
  ],

  fr: {
    brandTitle: 'Identités d’agent',
    brandSub: 'Microsoft Entra Agent ID · notes',
    kicker: 'Agents · Microsoft Entra Agent ID',
    title: 'Les identités d’agent, décodées',
    lede: 'Microsoft Entra Agent ID donne aux agents IA leur propre identité, afin de les authentifier, de les autoriser et de les gouverner comme d’autres identités. Voyez comment les éléments s’articulent, ce qui peut mal tourner et par où commencer.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 21 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'Les identités d’agent sont des comptes d’identité de Microsoft Entra ID qui fournissent une identification et une authentification uniques aux agents IA. Microsoft Entra Agent ID est le produit qui fournit la plateforme pour créer et gérer les identités d’agent et leurs modèles (blueprints) ; il est disponible pour tous les clients Microsoft Entra.'],
        ['Ce que ce n’est pas', 'Ce n’est ni une identité d’application ni une identité humaine. Les identités d’application (principaux de service) sont conçues pour des services stables, et les identités humaines utilisent des mots de passe, l’authentification multifacteur ou des clés d’accès. Une identité d’agent est conçue pour l’échelle et le caractère éphémère ; pour les scénarios qui exigent un objet utilisateur, elle peut être associée à un compte utilisateur d’agent.'],
        ['Pourquoi elle existe', 'Pour distinguer les opérations des agents IA de celles des identités humaines, d’application ou de charge de travail ; leur donner un accès adapté ; les empêcher d’obtenir les rôles et systèmes les plus critiques ; et gérer à grande échelle des agents créés et supprimés rapidement.'],
        ['Où la rencontrer', 'L’agent d’optimisation de l’accès conditionnel Microsoft Entra reçoit une identité d’agent lorsqu’il est activé. Chaque agent créé dans Copilot Studio en reçoit une aussi, et son créateur est enregistré comme sponsor. La gouvernance et l’accès conditionnel pour les agents exigent Microsoft 365 E7, ou une licence Microsoft Agent 365 associée à au moins Microsoft Entra P1 ou Microsoft 365 E3.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Le schéma montre un accès autonome : un modèle crée une identité d’agent, qui demande un jeton à Microsoft Entra pour atteindre une ressource. Sélectionnez une étape.',
      steps: [
        ['Le modèle (blueprint)', 'Un modèle d’identité d’agent est un objet Microsoft Entra qui sert de gabarit : il porte la configuration utilisée pour créer et authentifier des identités d’agent (description, rôles d’application, éditeur vérifié, paramètres des protocoles d’authentification). Un modèle mono-instance (préversion) représente une identité, un modèle multi-instance en crée plusieurs ; le mode ne peut pas être modifié après la création.'],
        ['L’identité d’agent', 'Créée à partir du modèle, l’identité d’agent est le compte que l’agent utilise pour s’authentifier ; chaque identité peut avoir ses propres autorisations. Un compte utilisateur d’agent, associé un à un à l’identité d’agent, peut être ajouté pour les scénarios qui exigent un objet utilisateur.'],
        ['Le jeton d’accès', 'L’agent demande à Microsoft Entra ID un jeton d’accès pour une ressource. L’accès conditionnel évalue à la fois le sujet qui demande l’accès et la ressource visée lorsque le jeton est émis ou actualisé. Chaque jeton a un seul sujet et une seule audience.'],
        ['L’autorisation par la ressource', 'La ressource valide le jeton et utilise ses revendications pour prendre ses décisions d’autorisation. Un jeton valide ne suffit pas à autoriser n’importe quelle opération.'],
      ],
      anatomy: [
        ['Les quatre objets', [
          ['Modèle d’identité d’agent', 'le gabarit qui porte la configuration partagée.'],
          ['Principal du modèle', 'représente le modèle dans un tenant ; pour un agent multilocataire, il peut être apporté dans le tenant qui contient les ressources.'],
          ['Identité d’agent', 'le compte de l’agent, avec ses propres droits d’accès.'],
          ['Compte utilisateur d’agent', 'optionnel ; relation un à un avec l’identité d’agent.'],
        ]],
        ['Trois modèles d’accès', [
          ['Délégué', 'l’agent agit au nom d’un utilisateur ; le sujet du jeton est l’utilisateur ; la cible des stratégies est « Utilisateurs et groupes ».'],
          ['Autonome (application seule)', 'l’agent utilise sa propre identité, sans utilisateur connecté ; la cible est l’identité d’agent ou son modèle.'],
          ['Utilisateur d’agent', 'l’agent passe par son propre compte utilisateur ; la cible est ce compte utilisateur d’agent.'],
        ]],
        ['Responsabilités', [
          ['Propriétaires', 'administrateurs techniques (configuration, informations d’identification) ; optionnels.'],
          ['Sponsors', 'représentants métier responsables de l’objectif et du cycle de vie de l’agent, sans accès administratif technique ; au moins un sponsor est obligatoire pour chaque identité d’agent et chaque modèle.'],
          ['Responsables', 'utilisateur responsable de l’agent dans la hiérarchie ; peut demander des packages d’accès pour ses agents.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'Chaque identité d’agent et chaque modèle exigent au moins un sponsor ; les propriétaires sont optionnels.',
        'Chaque jeton d’accès a un seul sujet et une seule audience, et l’accès conditionnel évalue les deux.',
        'Une stratégie qui cible une identité d’agent ne s’applique pas au compte utilisateur de l’agent, et inversement : créez des stratégies distinctes pour chaque sujet de jeton que l’agent utilise.',
        'Les autorisations d’API déclarées sur un modèle ne sont pas héritées automatiquement : l’héritage pour une flotte exige le consentement et la configuration des autorisations héritables.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Traiter un agent comme une simple inscription d’application', 'Créer des agents IA comme de simples inscriptions d’application ou principaux de service en dehors du cadre Agent ID les prive du suivi en tant qu’identités d’agent, avec la responsabilité d’un sponsor et les contrôles de cycle de vie intégrés.', 'Utilisez les canaux de création pris en charge pour que les agents soient suivis comme des identités d’agent.'],
        ['Des agents sans responsable', 'Chaque agent doit avoir un sponsor, et le parrainage doit être maintenu pour assurer la succession quand un sponsor change de poste ou quitte l’organisation.', 'Attribuez un sponsor et un propriétaire dès la création, et vérifiez périodiquement qu’ils sont à jour.'],
        ['Des stratégies qui ratent le sujet du jeton', 'Une stratégie qui cible l’identité d’agent ne s’applique pas à son compte utilisateur, et inversement ; en accès délégué, ce sont les stratégies de l’utilisateur qui s’appliquent.', 'Identifiez le ou les modèles d’accès de l’agent et créez une stratégie par sujet de jeton.'],
        ['Des permissions trop larges', 'Les identités d’agent peuvent recevoir des permissions Microsoft Graph, des rôles Azure RBAC, des rôles d’annuaire Microsoft Entra et des rôles d’application. Empêcher les agents d’obtenir les rôles les plus critiques fait partie des problèmes que les identités d’agent doivent résoudre.', 'Accordez uniquement les permissions nécessaires, et gouvernez l’accès avec des packages d’accès qui expirent, pour que l’accès d’un agent ne dure pas plus longtemps que nécessaire.'],
        ['Les comptes utilisateurs d’agent ajoutent de la complexité', 'Ils ajoutent de la complexité liée aux licences, aux appartenances à des groupes et aux stratégies au niveau utilisateur.', 'Ne les créez que pour les scénarios qui exigent vraiment un objet utilisateur, par exemple une boîte aux lettres ou une présence dans Teams ; si l’agent fonctionne avec des informations d’identification d’application, évitez-les.'],
        ['Des fonctionnalités en préversion ou liées à une licence', 'Certaines capacités sont en préversion, comme les modes d’instance des modèles, et la gouvernance ainsi que l’accès conditionnel pour les agents exigent des licences précises.', 'Vérifiez les licences requises et l’état de préversion dans Microsoft Learn avant de planifier un déploiement.'],
      ],
    },

    simulation: {
      heading: 'Quelle stratégie évalue la demande de jeton d’un agent ?',
      intro: 'Choisissez comment l’agent accède à la ressource, s’il présente un risque élevé et quelles stratégies vous avez créées. Le simulateur évalue trois stratégies d’accès conditionnel fictives et montre lesquelles s’appliquent au sujet du jeton.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice s’exécute dans votre navigateur avec trois stratégies inventées. Il ne se connecte à aucun tenant et ne reproduit pas tous les signaux ni toutes les options de ciblage de l’accès conditionnel pour les agents. Pour voir un comportement réel, consultez la documentation et testez dans votre propre tenant.',
      policiesLabel: 'Stratégies fictives évaluées',
      footnote: 'Les stratégies réelles peuvent cibler des identités d’agent, leurs modèles, des utilisateurs et des groupes, ou des comptes utilisateurs d’agent ; voir « Accès conditionnel pour les agents ».',
      factors: {
        pattern: { label: 'Comment l’agent accède-t-il à la ressource ?', name: 'Modèle d’accès', options: { delegated: 'Au nom d’un utilisateur connecté (délégué)', autonomous: 'Avec sa propre identité d’agent, sans utilisateur connecté (autonome)', agentUser: 'Avec son propre compte utilisateur d’agent' } },
        risk: { label: 'Risque de l’agent', name: 'Risque', options: { none: 'Aucun risque détecté', high: 'Risque élevé détecté' } },
        setup: { label: 'Stratégies que vous avez créées', name: 'Stratégies créées', options: { identityOnly: 'Seulement une stratégie pour les identités d’agent', both: 'Des stratégies pour les identités d’agent et les comptes utilisateurs d’agent' } },
      },
      policies: {
        delegatedMfa: { name: 'Exiger l’authentification multifacteur pour les utilisateurs qui délèguent à des agents', scope: 'Cible : utilisateurs et groupes. Octroi : exiger l’authentification multifacteur.' },
        blockIdentity: { name: 'Bloquer les identités d’agent à risque élevé', scope: 'Cible : identités d’agent. Bloquer l’accès.' },
        blockAgentUser: { name: 'Bloquer les comptes utilisateurs d’agent à risque élevé', scope: 'Cible : comptes utilisateurs d’agent. Bloquer l’accès. Cette stratégie n’existe que si vous l’avez créée.' },
      },
      requirements: { mfa: 'authentification multifacteur' },
      requirementState: { met: 'satisfaite', prompt: 'action de l’utilisateur requise', unmet: 'non satisfaite' },
      results: {
        applies: 'S’applique',
        notApplied: 'Ne s’applique pas',
        condition: 'Condition non remplie ({name} : {value}).',
        excluded: 'Exclu ({name} : {value}).',
        block: 'Bloque l’accès.',
        requires: 'Exige : {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Demande de jeton refusée', body: 'Une stratégie fictive avec le contrôle « Bloquer l’accès » s’applique à ce sujet de jeton.' },
        unmet: { title: 'Exigence non satisfaite', body: 'Une exigence n’est pas satisfaite : {controls}.' },
        prompt: { title: 'Vérification supplémentaire requise', body: 'L’utilisateur qui délègue devrait satisfaire : {controls}. Une fois la vérification réussie, le jeton peut être émis.' },
        granted: { title: 'Exigences satisfaites', body: 'Les stratégies qui s’appliquent sont satisfaites.' },
        none: { title: 'Aucune stratégie fictive ne s’applique', body: 'Aucune des stratégies fictives ne s’applique à cette demande de jeton. Si vous en attendiez une, vérifiez qu’une stratégie cible chaque sujet de jeton que l’agent utilise.' },
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour démarrer avec les identités d’agent en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre processus de changement et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      items: [
        ['Choisissez le canal de création et le parcours d’intégration', 'Décidez comment l’agent est créé (canaux de création pris en charge) et suivez le parcours d’intégration adapté à sa plateforme et à son hébergement.'],
        ['Planifiez les modèles d’abord', 'Définissez les paramètres, autorisations et métadonnées dans le modèle dès le départ. Donnez des identités distinctes aux agents gérés séparément ; plusieurs réplicas ou sessions du même agent logique n’exigent pas à eux seuls de nouvelles identités.'],
        ['Attribuez un sponsor et un propriétaire', 'Chaque modèle et chaque identité d’agent doit avoir un sponsor, la personne ou le groupe pris en charge responsable de son objectif ; ajoutez aussi un propriétaire technique et vérifiez régulièrement ces attributions.'],
        ['N’accordez que l’accès nécessaire', 'Donnez à l’agent les autorisations strictement nécessaires et gouvernez son accès avec des packages d’accès : la gestion des droits d’accès peut affecter des groupes, des autorisations d’API et des rôles à des identités d’agent, avec expiration.'],
        ['Protégez avec l’accès conditionnel', 'Identifiez le modèle d’accès, puis créez une stratégie par sujet de jeton : utilisateurs et groupes pour le délégué, identité d’agent ou modèle pour l’autonome, compte utilisateur d’agent pour l’utilisateur d’agent. Cela exige une licence adaptée.'],
        ['Surveillez l’activité des agents', 'Les authentifications des agents sont journalisées dans Microsoft Entra ID comme émanant d’agents IA, et les identités d’agent apparaissent dans l’onglet Identités d’agent du centre d’administration Microsoft Entra.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'Agent identities',
    brandSub: 'Microsoft Entra Agent ID · notes',
    kicker: 'Agents · Microsoft Entra Agent ID',
    title: 'Agent identities, decoded',
    lede: 'Microsoft Entra Agent ID gives AI agents their own identity so you can authenticate, authorize, and govern them like other identities. See how the pieces fit together, what can go wrong, and where to start.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 21, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'Agent identities are identity accounts within Microsoft Entra ID that provide unique identification and authentication for AI agents. Microsoft Entra Agent ID is the product that provides the platform for creating and managing agent identities and agent identity blueprints; it’s available for all Microsoft Entra customers.'],
        ['What it is not', 'It isn’t an application identity or a human identity. Application identities (service principals) are designed for stable services, and human identities use passwords, multifactor authentication, or passkeys. An agent identity is designed for scale and ephemerality; for scenarios that need a user object, it can be paired with an agent’s user account.'],
        ['Why it exists', 'To tell operations by AI agents apart from those of human, application, or workload identities; give agents right-sized access; keep them from reaching the most critical roles and systems; and manage agents that are created and destroyed quickly at scale.'],
        ['Where you meet it', 'The Microsoft Entra Conditional Access Optimization Agent is given an agent identity when enabled. Each agent built in Copilot Studio gets one too, with its creator recorded as sponsor. Governance and Conditional Access for agents require Microsoft 365 E7, or a Microsoft Agent 365 license paired with at least Microsoft Entra P1 or Microsoft 365 E3.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'The diagram shows autonomous access: a blueprint creates an agent identity, which requests a token from Microsoft Entra to reach a resource. Select a step.',
      steps: [
        ['The blueprint', 'An agent identity blueprint is a Microsoft Entra object that serves as a template: it holds the configuration used to create and authenticate agent identities (description, app roles, verified publisher, authentication protocol settings). A single-instance blueprint (preview) represents one identity, a multi-instance blueprint can create several; the mode can’t be changed after creation.'],
        ['The agent identity', 'Created from the blueprint, the agent identity is the account the agent uses to authenticate; each identity can have its own permissions. An agent’s user account, paired one-to-one with the agent identity, can be added for scenarios that need a user object.'],
        ['The access token', 'The agent requests an access token from Microsoft Entra ID for a resource. Conditional Access evaluates both the subject requesting access and the audience being accessed when the token is issued or refreshed. Each token has one subject and one audience.'],
        ['Resource authorization', 'The resource validates the token and uses its claims to make authorization decisions. A valid token doesn’t authorize every operation.'],
      ],
      anatomy: [
        ['The four objects', [
          ['Agent identity blueprint', 'the template that holds the shared configuration.'],
          ['Blueprint principal', 'represents the blueprint in a tenant; for a multitenant agent, it can be brought into the tenant that holds the resources.'],
          ['Agent identity', 'the agent’s account, with its own access rights.'],
          ['Agent’s user account', 'optional; one-to-one relationship with the agent identity.'],
        ]],
        ['Three access patterns', [
          ['Delegated', 'the agent acts on behalf of a user; the token subject is the user; the policy target is Users and groups.'],
          ['Autonomous (application-only)', 'the agent uses its own identity with no signed-in user; the target is the agent identity or its blueprint.'],
          ['Agent user', 'the agent goes through its own user account; the target is that agent’s user account.'],
        ]],
        ['Accountability', [
          ['Owners', 'technical administrators (configuration, credentials); optional.'],
          ['Sponsors', 'business representatives accountable for the agent’s purpose and lifecycle, without technical administrative access; at least one sponsor is required for each agent identity and blueprint.'],
          ['Managers', 'a user responsible for the agent in the hierarchy; can request access packages for reporting agents.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'Every agent identity and blueprint needs at least one sponsor; owners are optional.',
        'Each access token has one subject and one audience, and Conditional Access evaluates both.',
        'A policy that targets an agent identity doesn’t apply to the agent’s user account, and vice versa: create separate policies for each token subject the agent uses.',
        'API permissions declared on a blueprint aren’t automatically inherited: fleet inheritance requires both consent and configuration of inheritable permissions.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Treating an agent as a plain app registration', 'Creating AI agents as plain app registrations or service principals outside the Agent ID framework means they aren’t tracked as agent identities, with built-in sponsor accountability and lifecycle controls.', 'Use the supported creation channels so agents are tracked as agent identities.'],
        ['Agents without an accountable person', 'Every agent needs a sponsor, and sponsorship must be maintained to ensure succession when a sponsor moves or leaves the organization.', 'Assign a sponsor and an owner at creation time, and periodically verify they’re current.'],
        ['Policies that miss the token subject', 'A policy that targets the agent identity doesn’t apply to its user account, and vice versa; in delegated access, the user’s policies apply.', 'Identify the agent’s access pattern or patterns and create a policy per token subject.'],
        ['Over-broad permissions', 'Agent identities can receive Microsoft Graph permissions, Azure RBAC roles, Microsoft Entra directory roles, and app roles. Keeping agents from the most critical roles is one of the problems agent identities are meant to solve.', 'Grant only the permissions needed, and govern access with access packages that expire so an agent’s access doesn’t persist longer than needed.'],
        ['Agent users add complexity', 'They add complexity with licenses, group memberships, and user-level policies.', 'Create them only for scenarios that truly need a user object, such as a mailbox or a Teams presence; if the agent can operate with app credentials alone, avoid them.'],
        ['Preview features and license gating', 'Some capabilities are in preview, such as blueprint instance modes, and governance and Conditional Access for agents require specific licenses.', 'Check the license requirements and preview status in Microsoft Learn before planning a rollout.'],
      ],
    },

    simulation: {
      heading: 'Which policy evaluates an agent’s token request?',
      intro: 'Choose how the agent accesses the resource, whether it shows high risk, and which policies you created. The simulator evaluates three fictional Conditional Access policies and shows which ones apply to the token subject.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise runs in your browser with three invented policies. It doesn’t connect to any tenant and doesn’t reproduce every signal or targeting option of Conditional Access for agents. To see real behavior, read the documentation and test in your own tenant.',
      policiesLabel: 'Fictional policies evaluated',
      footnote: 'Real policies can target agent identities, their blueprints, users and groups, or agent’s user accounts; see Conditional Access for agents.',
      factors: {
        pattern: { label: 'How does the agent access the resource?', name: 'Access pattern', options: { delegated: 'On behalf of a signed-in user (delegated)', autonomous: 'With its own agent identity, no signed-in user (autonomous)', agentUser: 'Through its own agent user account' } },
        risk: { label: 'Agent risk', name: 'Risk', options: { none: 'No risk detected', high: 'High risk detected' } },
        setup: { label: 'Policies you created', name: 'Policies created', options: { identityOnly: 'Only a policy for agent identities', both: 'Policies for agent identities and agent’s user accounts' } },
      },
      policies: {
        delegatedMfa: { name: 'Require multifactor authentication for users who delegate to agents', scope: 'Target: users and groups. Grant: require multifactor authentication.' },
        blockIdentity: { name: 'Block high-risk agent identities', scope: 'Target: agent identities. Block access.' },
        blockAgentUser: { name: 'Block high-risk agent’s user accounts', scope: 'Target: agent’s user accounts. Block access. This policy exists only if you created it.' },
      },
      requirements: { mfa: 'multifactor authentication' },
      requirementState: { met: 'satisfied', prompt: 'user action required', unmet: 'not satisfied' },
      results: {
        applies: 'Applies',
        notApplied: 'Doesn’t apply',
        condition: 'Condition not met ({name}: {value}).',
        excluded: 'Excluded ({name}: {value}).',
        block: 'Blocks access.',
        requires: 'Requires: {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Token request denied', body: 'A fictional policy with the block control applies to this token subject.' },
        unmet: { title: 'Requirement not satisfied', body: 'A requirement isn’t satisfied: {controls}.' },
        prompt: { title: 'Extra verification required', body: 'The user who delegates would need to satisfy: {controls}. Once the verification succeeds, the token can be issued.' },
        granted: { title: 'Requirements satisfied', body: 'The policies that apply are satisfied.' },
        none: { title: 'No fictional policy applies', body: 'None of the fictional policies applies to this token request. If you expected one to, check that a policy targets each token subject the agent uses.' },
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to get started with agent identities while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your change process, and validate them against the current Microsoft Learn documentation before any production rollout.',
      items: [
        ['Choose the creation channel and integration path', 'Decide how the agent is created (supported creation channels) and follow the integration path that matches its platform and hosting.'],
        ['Plan blueprints first', 'Define settings, permissions, and metadata in the blueprint up front. Give separately managed agents distinct identities; multiple replicas or sessions of the same logical agent don’t by themselves require new identities.'],
        ['Assign a sponsor and an owner', 'Every blueprint and agent identity must have a sponsor, the person or supported group accountable for its purpose; add a technical owner as well, and verify these assignments regularly.'],
        ['Grant only the access needed', 'Give the agent only the permissions it needs, and govern its access with access packages: entitlement management can assign groups, API permissions, and roles to agent identities, with expiration.'],
        ['Protect with Conditional Access', 'Identify the access pattern, then create one policy per token subject: users and groups for delegated, the agent identity or blueprint for autonomous, the agent’s user account for agent user. This requires a suitable license.'],
        ['Monitor agent activity', 'Agent authentications are logged in Microsoft Entra ID as AI agents, and agent identities appear in the Agent identities tab of the Microsoft Entra admin center.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
