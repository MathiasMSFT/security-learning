'use strict';

const guideContent = {
  // Language-neutral rules of the fictional access package used by the simulator.
  simulation: {
    defaults: { who: 'employee', justification: 'provided', approver: 'approves' },
    factors: [
      { id: 'who', options: ['employee', 'guest', 'external'] },
      { id: 'justification', options: ['provided', 'missing'] },
      { id: 'approver', options: ['approves', 'denies', 'waiting'] },
    ],
    policies: [
      { id: 'scope', when: { who: ['employee'] }, requires: [] },
      { id: 'justification', when: { who: ['employee'] }, requires: ['justification'] },
      { id: 'approval', when: { who: ['employee'] }, requires: ['approval'] },
      { id: 'lifecycle', when: { who: ['employee'], justification: ['provided'], approver: ['approves'] }, requires: [] },
    ],
    requirements: {
      justification: { met: { justification: ['provided'] } },
      approval: { met: { approver: ['approves'] }, unmet: { approver: ['denies'] } },
    },
    requirementOrder: ['justification', 'approval'],
  },

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['id-governance/entitlement-management-overview', 'What is entitlement management?', 'Qu’est-ce que la gestion des droits d’accès ?',
      'Access packages, catalogs, policies, and licensing.', 'Packages d’accès, catalogues, stratégies et licences.'],
    ['id-governance/identity-governance-overview', 'Microsoft Entra ID Governance', 'Microsoft Entra ID Governance',
      'Where entitlement management fits in identity governance.', 'Place de la gestion des droits d’accès dans la gouvernance des identités.'],
    ['id-governance/entitlement-management-access-package-request-policy', 'Change request settings for an access package', 'Modifier les paramètres de demande d’un package d’accès',
      'Who can request, and when to use several policies.', 'Qui peut demander et quand utiliser plusieurs stratégies.'],
    ['id-governance/entitlement-management-access-package-approval-policy', 'Change approval settings for an access package', 'Modifier les paramètres d’approbation d’un package d’accès',
      'Approval stages, approvers, and justification.', 'Étapes d’approbation, approbateurs et justification.'],
    ['id-governance/entitlement-management-access-package-lifecycle-policy', 'Change lifecycle settings for an access package', 'Modifier les paramètres de cycle de vie d’un package d’accès',
      'Expiration, extensions, and access reviews.', 'Expiration, prolongations et révisions d’accès.'],
    ['id-governance/entitlement-management-process', 'Request process and notifications', 'Processus de demande et notifications',
      'The states of a request, from submitted to delivered.', 'Les états d’une demande, de la soumission à la livraison.'],
  ],

  fr: {
    brandTitle: 'Gestion des droits d’accès',
    brandSub: 'Microsoft Entra ID Governance · notes',
    kicker: 'ID Governance · Gestion des droits d’accès',
    title: 'La gestion des droits d’accès, décodée',
    lede: 'La gestion des droits d’accès permet de demander des accès par lots, appelés packages d’accès, avec approbation et expiration intégrées. Voyez comment les packages et les stratégies s’articulent, ce qui peut mal tourner et comment en déployer un prudemment.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 21 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'Une fonctionnalité de gouvernance des identités qui gère le cycle de vie des identités et des accès à grande échelle, en automatisant les demandes d’accès, les affectations, les révisions et l’expiration. Elle gère l’accès aux groupes, aux applications et aux sites SharePoint Online pour les identités internes et externes.'],
        ['Ce que ce n’est pas', 'Les packages d’accès ne remplacent pas les autres mécanismes d’affectation d’accès. Microsoft donne l’exemple d’un groupe dynamique qui garantit une boîte aux lettres à tous les employés, puis de packages d’accès pour les droits supplémentaires.'],
        ['Où le trouver', 'Dans le centre d’administration Microsoft Entra, sous ID Governance > Entitlement management > Packages d’accès. La fonctionnalité exige des abonnements Microsoft Entra ID Governance ou Microsoft Entra Suite pour vos utilisateurs ; certaines capacités peuvent fonctionner avec Microsoft Entra ID P2.'],
        ['Quand l’utiliser', 'Pour un accès limité dans le temps à une tâche, un accès soumis à l’approbation d’un responsable, un accès attribué automatiquement à une partie de l’organisation mais demandable par d’autres, ou la collaboration avec une organisation partenaire via Microsoft Entra B2B.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Un package d’accès regroupe des ressources et est encadré par une ou plusieurs stratégies. Une demande traverse des états définis. Sélectionnez une étape.',
      steps: [
        ['Demande', 'Une identité autorisée par la stratégie soumet une demande pour le package d’accès. Les paramètres du catalogue, du package et de la stratégie déterminent si elle peut le demander.'],
        ['Approbation', 'Si la stratégie exige une approbation, la demande passe en attente d’approbation. Pour une approbation en une étape, un seul des approbateurs sélectionnés doit approuver. Si un approbateur refuse avant qu’un autre approuve, ou si personne n’approuve dans le délai d’expiration de la demande, la demande prend fin et l’identité n’obtient pas l’accès.'],
        ['Livraison', 'Après approbation, un processus affecte l’accès à chaque ressource du package. La demande peut apparaître comme en cours de livraison ou partiellement livrée tant que tous les rôles de ressource ne sont pas affectés ; pour un utilisateur externe, la livraison peut attendre sa première visite du répertoire de la ressource ou son acceptation de l’invite de consentement.'],
        ['Expiration', 'Une affectation a généralement une limite de temps. La stratégie définit son expiration et si l’utilisateur peut la prolonger. Si les prolongations sont autorisées, l’utilisateur reçoit un e-mail 14 jours puis un jour avant l’expiration et doit toujours être dans le périmètre de la stratégie. Après l’expiration, il doit soumettre une nouvelle demande.'],
      ],
      anatomy: [
        ['Conteneurs et lots', [
          ['Catalogue', 'conteneur de ressources et de packages d’accès liés ; sert à la délégation.'],
          ['Package d’accès', 'lot de ressources nécessaires à une équipe ou à un projet, encadré par des stratégies ; toujours contenu dans un catalogue.'],
          ['Rôle de ressource', 'ensemble d’autorisations défini par une ressource, par exemple membre ou propriétaire d’un groupe.'],
        ]],
        ['Ce qu’une stratégie définit', [
          ['Qui peut demander', 'utilisateurs, principaux de service et identités d’agent de l’annuaire ; utilisateurs hors annuaire (organisations connectées) ; ou personne (affectation directe par un administrateur).'],
          ['Approbation', 'une ou plusieurs étapes ; approbateurs désignés, responsable du demandeur ou sponsors ; justification du demandeur.'],
          ['Cycle de vie', 'expiration, prolongation éventuelle et révision d’accès.'],
          ['Types d’affectation', 'sur demande, automatique selon des règles, ou directe par un administrateur.'],
        ]],
        ['Ressources que l’on peut inclure', [
          ['Groupes et équipes', 'groupes de sécurité Microsoft Entra, groupes Microsoft 365 et Teams.'],
          ['Applications et sites', 'applications d’entreprise Microsoft Entra et sites SharePoint Online.'],
          ['Autres', 'autorisations d’API pour les agents ou principaux de service, rôles métier SAP IAG et, en préversion, rôles Snowflake.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'Une même stratégie ne peut pas affecter à la fois des identités internes et externes au même package : utilisez une stratégie par groupe d’identités ayant des paramètres différents.',
        'Si plusieurs stratégies s’appliquent à un demandeur, il choisit la stratégie à utiliser au moment de sa demande.',
        'L’expiration d’une affectation peut être une date, un nombre de jours (0 à 3 660) ou d’heures, ou « jamais ».',
        'Modifier l’expiration d’une stratégie ne change pas celle des demandes déjà en attente d’approbation ou approuvées.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Un accès qui n’expire jamais', 'Le paramètre d’expiration peut être réglé sur « Jamais ». Une affectation sans expiration ne se termine pas d’elle-même.', 'Définissez une expiration (date, jours ou heures) sauf si un accès durable est justifié, et envisagez d’exiger une révision d’accès.'],
        ['Mélanger demandeurs internes et externes', 'Une seule stratégie ne peut pas affecter des identités internes et externes au même package, et l’option « Tous les membres (hors invités) » n’inclut pas les utilisateurs invités.', 'Créez une stratégie par groupe d’identités et connectez les organisations externes comme organisations connectées.'],
        ['Une approbation à laquelle personne ne répond', 'Si aucun approbateur n’approuve dans le délai d’expiration de la demande, elle expire et le demandeur doit la soumettre à nouveau. Si un approbateur d’une étape refuse avant qu’un autre approuve, la demande prend fin.', 'Choisissez des approbateurs (et des approbateurs de secours) en mesure de répondre, avec un délai adapté au besoin métier.'],
        ['Des accès obtenus hors du package', 'Comme les packages d’accès ne remplacent pas les autres mécanismes d’affectation, l’expiration d’une affectation de package ne touche pas un accès obtenu par une autre voie, par exemple un groupe géré séparément.', 'Vérifiez séparément les accès qui ne passent pas par un package, avec par exemple des révisions d’accès.'],
        ['« Masqué » ne veut pas dire privé', 'Le paramètre « Masqué » détermine si les utilisateurs voient le package dans Mon accès ; il ne limite pas la possibilité de le demander pour un utilisateur qui en possède le lien.', 'Contrôlez l’éligibilité avec le périmètre « qui peut demander » de la stratégie, les paramètres du catalogue et la liste des packages incompatibles.'],
        ['Une livraison qui peut tarder', 'La livraison n’est pas toujours immédiate : une demande peut apparaître comme en cours de livraison ou partiellement livrée, et un utilisateur externe n’a peut-être pas encore accédé au répertoire de la ressource ou accepté l’invite de consentement.', 'Consultez l’état de la demande avant de considérer l’accès comme en place.'],
      ],
    },

    simulation: {
      heading: 'Soumettez une demande à un package d’accès fictif',
      intro: 'Choisissez qui fait la demande, s’il fournit une justification et ce que fait l’approbateur. Le simulateur évalue un package d’accès fictif dont l’unique stratégie de demande couvre les membres (hors invités), exige une justification et l’approbation du responsable, et fait expirer l’affectation après 30 jours.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice s’exécute dans votre navigateur avec un package et une stratégie inventés. Il ne se connecte à aucun tenant et ne reproduit pas tous les paramètres de la gestion des droits d’accès. Pour voir un comportement réel, testez un package dans votre propre tenant et suivez l’état de la demande.',
      policiesLabel: 'Éléments de la stratégie fictive évalués',
      footnote: 'Cette simulation modélise une seule stratégie. Un package réel peut en avoir plusieurs : un demandeur couvert par plusieurs stratégies choisit celle à utiliser au moment de sa demande.',
      factors: {
        who: { label: 'Qui fait la demande ?', name: 'Demandeur', options: { employee: 'Employé (membre de l’annuaire)', guest: 'Utilisateur invité dans l’annuaire', external: 'Utilisateur d’une autre organisation, pas encore dans l’annuaire' } },
        justification: { label: 'Justification du demandeur', name: 'Justification', options: { provided: 'Justification fournie', missing: 'Aucune justification' } },
        approver: { label: 'Décision de l’approbateur', name: 'Approbateur', options: { approves: 'L’approbateur approuve', denies: 'L’approbateur refuse', waiting: 'L’approbateur n’a pas encore répondu' } },
      },
      policies: {
        scope: { name: 'Qui peut demander : tous les membres, hors invités', scope: 'La stratégie couvre tous les utilisateurs membres de l’annuaire ; les invités et les utilisateurs hors annuaire ne sont pas couverts.', effect: 'Ce demandeur peut demander le package.' },
        justification: { name: 'Justification du demandeur requise', scope: 'Le demandeur doit fournir une justification.' },
        approval: { name: 'Approbation du responsable (une étape)', scope: 'Le responsable du demandeur doit approuver la demande.' },
        lifecycle: { name: 'L’affectation expire après 30 jours', scope: 'Les prolongations ne sont pas autorisées.', effect: 'L’affectation expire 30 jours après l’approbation.' },
      },
      requirements: { justification: 'justification du demandeur', approval: 'approbation du responsable' },
      requirementState: { met: 'satisfaite', prompt: 'en attente d’une action', unmet: 'non satisfaite' },
      results: {
        applies: 'S’applique',
        notApplied: 'Ne s’applique pas',
        condition: 'Condition non remplie ({name} : {value}).',
        excluded: 'Exclu ({name} : {value}).',
        block: 'Bloque la demande.',
        requires: 'Exige : {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Demande bloquée', body: 'Une étape de la stratégie bloque cette demande.' },
        unmet: { title: 'La demande n’aboutit pas', body: 'Une exigence n’est pas satisfaite : {controls}.' },
        prompt: { title: 'En attente d’approbation', body: 'La demande attend : {controls}. Si aucun approbateur n’approuve dans le délai d’expiration de la demande, elle expire et doit être soumise à nouveau.' },
        granted: { title: 'Approuvée, accès affecté', body: 'La demande est approuvée et l’accès est affecté à chaque ressource du package. Dans cette stratégie fictive, l’affectation expire après 30 jours.' },
        none: { title: 'Ce package ne peut pas être demandé', body: 'La stratégie fictive ne couvre pas ce demandeur : il faudrait une stratégie avec un autre réglage de « qui peut demander ». Une même stratégie ne peut pas affecter des identités internes et externes au même package.' },
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour déployer un package d’accès en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre processus de changement et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'Listez les ressources dont l’équipe ou le projet a besoin. Un package d’accès peut contenir : des groupes de sécurité Microsoft Entra, des groupes Microsoft 365 et Teams, des applications d’entreprise Microsoft Entra, des sites SharePoint Online, des autorisations d’API (pour les agents ou les principaux de service), des rôles métier SAP IAG et, en préversion, des rôles Snowflake.',
            'Décidez qui doit pouvoir demander l’accès. Dans la stratégie, sous **Users who can request access**, choisissez **For users, service principals, and agent identities in your directory** (utilisateurs et groupes précis, tous les membres hors invités, tous les utilisateurs invités compris, tous les principaux de service, tous les agents), **For users not in your directory** (organisations connectées), ou **None (administrator direct assignments only)**.',
            'Gardez à l’esprit que **All members (excluding guests)** n’inclut pas les invités de votre annuaire.',
          ],
          links: [['id-governance/entitlement-management-overview', 'Qu’est-ce que la gestion des droits d’accès ?']],
        },
        {
          steps: [
            'Les packages d’accès sont définis dans des catalogues. Vous pouvez avoir un seul catalogue pour tous, ou désigner des personnes qui créent et possèdent leurs propres catalogues.',
            'Un administrateur peut ajouter des ressources à n’importe quel catalogue ; un non-administrateur ne peut ajouter à un catalogue que les ressources dont il est propriétaire.',
            'Un propriétaire de catalogue peut ajouter d’autres personnes comme copropriétaires ou comme gestionnaires de packages d’accès.',
            'Les gestionnaires de packages définissent les stratégies : qui peut demander, qui approuve et quand l’accès expire.',
          ],
          links: [
            ['id-governance/entitlement-management-delegate', 'Délégation et rôles dans la gestion des droits d’accès'],
            ['id-governance/entitlement-management-overview', 'Qu’est-ce que la gestion des droits d’accès ?'],
          ],
        },
        {
          steps: [
            'Connectez-vous au centre d’administration Microsoft Entra avec au moins le rôle Identity Governance Administrator (Catalog owner ou Access package manager conviennent aussi).',
            'Allez dans **ID Governance** > **Entitlement management** > **Access packages**, ouvrez le package, puis **Policies** > **Add policy**.',
            'Onglet **Basics** : nom et description. **Next**, puis onglet **Requests** : réglez **Users who can request access**.',
            'Combien de stratégies ? Une seule si tous les demandeurs ont les mêmes paramètres ; deux pour des identités internes et externes, ou pour des demandeurs et des identités affectées par un administrateur ; une par groupe d’identités qui ont des approbations ou des expirations différentes ; trois pour de l’affectation automatique, de la demande et de l’affectation directe.',
          ],
          note: 'Une même stratégie ne peut pas affecter des identités internes et externes au même package. Si plusieurs stratégies s’appliquent à un demandeur, il choisit celle à utiliser au moment de sa demande.',
          links: [['id-governance/entitlement-management-access-package-request-policy', 'Modifier les paramètres de demande d’un package d’accès']],
        },
        {
          steps: [
            'Dans la stratégie, onglet **Requests**, mettez **Require requestor justification** sur **Yes** si les approbateurs ont besoin de contexte.',
            'Réglez **How many stages** sur le nombre d’étapes d’approbation.',
            'Ajoutez le premier approbateur : **Manager as approver** (pour les utilisateurs de l’annuaire) ou **Choose specific approvers** > **Add approvers**. Ajoutez aussi des approbateurs de secours.',
            'Retenez les règles : en une étape, un seul approbateur suffit ; en plusieurs étapes, un seul approbateur par étape fait passer à la suivante ; si un approbateur refuse avant qu’un autre approuve, ou si personne n’approuve, la demande prend fin ; un approbateur ne peut pas approuver sa propre demande.',
            'Choisissez un délai d’expiration de la demande que les approbateurs peuvent tenir : sans réponse, la demande expire et le demandeur doit la soumettre à nouveau.',
          ],
          links: [
            ['id-governance/entitlement-management-access-package-approval-policy', 'Modifier les paramètres d’approbation d’un package d’accès'],
            ['id-governance/entitlement-management-process', 'Processus de demande et notifications'],
          ],
        },
        {
          steps: [
            'Ouvrez le package, **Policies**, sélectionnez la stratégie puis **Edit**, et ouvrez l’onglet **Lifecycle**.',
            'Sous **Expiration**, réglez **Access package assignments expire** sur **On date**, **Number of days** (de 0 à 3660), **Number of hours** ou **Never**.',
            'Activez **Users can request specific timeline** si l’utilisateur doit pouvoir demander des dates de début et de fin.',
            'Avec **Show advanced expiration settings**, mettez **Allow users to extend access** sur **Yes** : l’utilisateur reçoit un e-mail 14 jours puis 1 jour avant l’expiration, doit toujours être dans le périmètre de la stratégie, et ne peut pas demander une prolongation au-delà de la date de fin de la stratégie.',
            'Si nécessaire, activez **Require approval to grant extension** et **Require an access review**.',
          ],
          note: 'Modifier la date d’expiration d’une stratégie ne change pas celle des demandes déjà en attente d’approbation ou approuvées.',
          links: [
            ['id-governance/entitlement-management-access-package-lifecycle-policy', 'Modifier les paramètres de cycle de vie d’un package d’accès'],
            ['id-governance/entitlement-management-access-reviews-create', 'Créer une révision d’accès pour un package'],
          ],
        },
        {
          steps: [
            'Avec un compte de test qui est dans le périmètre de la stratégie, demandez le package dans **My access**.',
            'Faites approuver la demande par l’approbateur désigné. Des e-mails de notification sont envoyés aux approbateurs et au demandeur.',
            'Suivez l’état de la demande : **Submitted**, **Pending approval**, **Approved**, **Delivering**, puis **Delivered**. Les autres états possibles sont **Expired**, **Denied** et **Partially delivered**.',
            'Vérifiez que l’accès fonctionne sur chaque ressource du package.',
            'À l’expiration, vérifiez que l’état passe à **Access expired** et que l’accès est retiré.',
          ],
          note: 'Si un administrateur affecte directement un utilisateur à un package, celui-ci ne reçoit pas d’e-mail : les notifications ne sont envoyées que lorsqu’un utilisateur fait une demande.',
          links: [
            ['id-governance/entitlement-management-process', 'Processus de demande et notifications'],
            ['id-governance/entitlement-management-access-package-first', 'Tutoriel : créer votre premier package d’accès'],
          ],
        },
      ],
      items: [
        ['Définissez les ressources et le public', 'Listez les groupes, applications et sites dont une équipe ou un projet a besoin, puis décidez qui doit pouvoir les demander : utilisateurs et groupes précis, tous les membres ou utilisateurs d’une autre organisation.'],
        ['Choisissez un catalogue et déléguez avec soin', 'Les packages d’accès vivent dans des catalogues. Un propriétaire de catalogue peut ajouter d’autres propriétaires ou des gestionnaires de packages ; un non-administrateur ne peut ajouter à un catalogue que les ressources dont il est propriétaire.'],
        ['Une stratégie par public', 'Créez une stratégie distincte pour chaque groupe d’identités qui a besoin de paramètres de demande, d’approbation ou de cycle de vie différents ; les identités internes et externes exigent des stratégies séparées.'],
        ['Réglez l’approbation et la justification', 'Exigez une justification si les approbateurs ont besoin de contexte, et choisissez des approbateurs et des approbateurs de secours qui répondront réellement dans le délai d’expiration de la demande.'],
        ['Définissez l’expiration et les prolongations', 'Choisissez quand les affectations expirent et si les utilisateurs peuvent les prolonger. Si les prolongations sont autorisées, les utilisateurs reçoivent un e-mail 14 jours puis un jour avant l’expiration. Envisagez d’exiger une révision d’accès.'],
        ['Testez avec une demande pilote', 'Soumettez une demande avec un compte de test, suivez son état de la soumission à la livraison et vérifiez que l’accès fonctionne avant d’annoncer le package.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'Entitlement management',
    brandSub: 'Microsoft Entra ID Governance · notes',
    kicker: 'ID Governance · Entitlement management',
    title: 'Entitlement management, decoded',
    lede: 'Entitlement management lets people request access in bundles called access packages, with approval and expiration built in. See how packages and policies fit together, what can go wrong, and how to roll one out safely.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 21, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'An identity governance feature that manages the identity and access lifecycle at scale by automating access request workflows, access assignments, reviews, and expiration. It manages access to groups, applications, and SharePoint Online sites for internal and external identities.'],
        ['What it is not', 'Access packages don’t replace other mechanisms for access assignment. Microsoft’s example is a dynamic group that ensures every employee has a mailbox, with access packages for the additional access rights employees need.'],
        ['Where to find it', 'In the Microsoft Entra admin center, under ID Governance > Entitlement management > Access packages. The feature requires Microsoft Entra ID Governance or Microsoft Entra Suite subscriptions for your users; some capabilities may work with Microsoft Entra ID P2.'],
        ['When to use it', 'For time-limited access to a task, access that needs a manager’s approval, access assigned automatically to part of the organization but requestable by others, or collaboration with a partner organization through Microsoft Entra B2B.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'An access package bundles resources and is governed by one or more policies. A request moves through defined states. Select a step.',
      steps: [
        ['Request', 'An identity the policy allows submits a request for the access package. The catalog, access package, and policy settings control whether it can request.'],
        ['Approval', 'If the policy requires approval, the request moves to pending approval. For single-stage approval, only one of the selected approvers needs to approve. If an approver denies the request before another approves, or if no one approves within the approval request timeout, the request ends and the identity doesn’t get access.'],
        ['Delivery', 'After approval, a process assigns access to each resource in the package. The request can show as Delivering or Partially delivered until every resource role is assigned; for an external user, delivery can wait for the user to visit the resource directory or accept the consent prompt.'],
        ['Expiration', 'An assignment typically has a time limit. The policy sets when it expires and whether the user can extend it. If extensions are allowed, the user gets an email 14 days and one day before expiration and must still be in the policy’s scope. After expiration, the user has to submit a new request.'],
      ],
      anatomy: [
        ['Containers and bundles', [
          ['Catalog', 'a container of related resources and access packages; used for delegation.'],
          ['Access package', 'a bundle of resources a team or project needs, governed with policies; always contained in a catalog.'],
          ['Resource role', 'a collection of permissions defined by a resource, such as member or owner of a group.'],
        ]],
        ['What a policy defines', [
          ['Who can request', 'users, service principals, and agent identities in your directory; users not in your directory (connected organizations); or no one (direct assignment by an administrator only).'],
          ['Approval', 'one or more stages; specific approvers, the requestor’s manager, or sponsors; requestor justification.'],
          ['Lifecycle', 'expiration, optional extension, and access review.'],
          ['Assignment types', 'on request, automatic based on rules, or direct by an administrator.'],
        ]],
        ['Resources you can include', [
          ['Groups and teams', 'Microsoft Entra security groups, Microsoft 365 groups and Teams.'],
          ['Applications and sites', 'Microsoft Entra enterprise applications and SharePoint Online sites.'],
          ['Other', 'API permissions for agents or service principals, SAP IAG business roles, and, in preview, Snowflake roles.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'A single policy can’t be used to assign internal and external identities to the same package: use one policy per group of identities that needs different settings.',
        'If several policies apply to a requestor, they’re prompted to choose the policy at request time.',
        'An assignment’s expiration can be a date, a number of days (0 to 3,660) or hours, or never.',
        'Changing a policy’s expiration doesn’t change the expiration of requests already pending approval or approved.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Access that never expires', 'The expiration setting can be set to Never. An assignment with no expiration doesn’t end on its own.', 'Set an expiration (date, days, or hours) unless long-lived access is justified, and consider requiring an access review.'],
        ['Mixing internal and external requestors', 'A single policy can’t assign internal and external identities to the same package, and the “All members (excluding guests)” option doesn’t include guest users.', 'Create one policy per group of identities, and connect external organizations as connected organizations.'],
        ['An approval nobody answers', 'If no approver approves within the approval request timeout, the request expires and the requestor must resubmit. If an approver in a stage denies before another approves, the request ends.', 'Choose approvers (and fallback approvers) who can respond, with a timeout that fits the business need.'],
        ['Access obtained outside the package', 'Because access packages don’t replace other mechanisms for access assignment, a package assignment expiring doesn’t affect access obtained another way, such as a separately managed group.', 'Review access that doesn’t come through a package separately, for example with access reviews.'],
        ['Hidden doesn’t mean private', 'The Hidden setting controls whether users see the access package in My access; it doesn’t limit whether a user who has a link to the package can request it.', 'Control eligibility with the policy’s “who can request” scope, the catalog settings, and the list of incompatible access packages.'],
        ['Delivery can lag', 'Delivery isn’t always immediate: a request can show Delivering or Partially delivered, and an external user might not have accessed the resource directory or accepted the consent prompt yet.', 'Check the request status before assuming access is in place.'],
      ],
    },

    simulation: {
      heading: 'Submit a request to a fictional access package',
      intro: 'Choose who requests, whether they provide a justification, and what the approver does. The simulator evaluates one fictional access package whose single request policy covers members (excluding guests), requires a justification and manager approval, and sets assignments to expire after 30 days.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise runs in your browser with an invented package and policy. It doesn’t connect to any tenant and doesn’t reproduce every setting of entitlement management. To see real behavior, test a package in your own tenant and follow the request status.',
      policiesLabel: 'Fictional policy elements evaluated',
      footnote: 'This simulation models a single policy. A real access package can have several; a requestor covered by more than one chooses the policy at request time.',
      factors: {
        who: { label: 'Who requests?', name: 'Requestor', options: { employee: 'Employee (member of the directory)', guest: 'Guest user in the directory', external: 'User from another organization, not yet in the directory' } },
        justification: { label: 'Requestor justification', name: 'Justification', options: { provided: 'Justification provided', missing: 'No justification' } },
        approver: { label: 'Approver’s decision', name: 'Approver', options: { approves: 'The approver approves', denies: 'The approver denies', waiting: 'The approver hasn’t responded yet' } },
      },
      policies: {
        scope: { name: 'Who can request: all members, excluding guests', scope: 'The policy covers all member users of the directory; guests and users outside the directory aren’t covered.', effect: 'This requestor can request the package.' },
        justification: { name: 'Requestor justification required', scope: 'The requestor must provide a justification.' },
        approval: { name: 'Manager approval (single stage)', scope: 'The requestor’s manager must approve the request.' },
        lifecycle: { name: 'Assignment expires after 30 days', scope: 'Extensions aren’t allowed.', effect: 'The assignment expires 30 days after approval.' },
      },
      requirements: { justification: 'requestor justification', approval: 'manager approval' },
      requirementState: { met: 'satisfied', prompt: 'waiting for someone to act', unmet: 'not satisfied' },
      results: {
        applies: 'Applies',
        notApplied: 'Doesn’t apply',
        condition: 'Condition not met ({name}: {value}).',
        excluded: 'Excluded ({name}: {value}).',
        block: 'Blocks the request.',
        requires: 'Requires: {controls}.',
      },
      icons: { blocked: '✕', unmet: '!', prompt: '…', granted: '✓', none: '–', report: 'i' },
      verdicts: {
        blocked: { title: 'Request blocked', body: 'A step of the policy blocks this request.' },
        unmet: { title: 'The request doesn’t go through', body: 'A requirement isn’t satisfied: {controls}.' },
        prompt: { title: 'Pending approval', body: 'The request is waiting for: {controls}. If no approver approves within the approval request timeout, the request expires and must be resubmitted.' },
        granted: { title: 'Approved, access assigned', body: 'The request is approved and access is assigned to each resource in the package. In this fictional policy, the assignment expires after 30 days.' },
        none: { title: 'This package can’t be requested', body: 'The fictional policy doesn’t cover this requestor: a policy with a different “who can request” setting would be needed. A single policy can’t assign internal and external identities to the same package.' },
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to roll out an access package while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your change process, and validate them against the current Microsoft Learn documentation before any production rollout.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'List the resources the team or project needs. An access package can contain: Microsoft Entra security groups, Microsoft 365 groups and Teams, Microsoft Entra enterprise applications, SharePoint Online sites, API permissions (for agents or service principals), SAP IAG business roles and, in preview, Snowflake roles.',
            'Decide who should be able to request access. In the policy, under **Users who can request access**, choose **For users, service principals, and agent identities in your directory** (specific users and groups, all members excluding guests, all users including guests, all service principals, all agents), **For users not in your directory** (connected organizations), or **None (administrator direct assignments only)**.',
            'Keep in mind that **All members (excluding guests)** doesn’t include the guests in your directory.',
          ],
          links: [['id-governance/entitlement-management-overview', 'What is entitlement management?']],
        },
        {
          steps: [
            'Access packages are defined in catalogs. You can have one catalog for everything, or designate people to create and own their own catalogs.',
            'An administrator can add resources to any catalog; a nonadministrator can only add the resources they own to a catalog.',
            'A catalog owner can add other people as co-owners or as access package managers.',
            'Access package managers define the policies: who can request, who approves, and when access expires.',
          ],
          links: [
            ['id-governance/entitlement-management-delegate', 'Delegation and roles in entitlement management'],
            ['id-governance/entitlement-management-overview', 'What is entitlement management?'],
          ],
        },
        {
          steps: [
            'Sign in to the Microsoft Entra admin center as at least an Identity Governance Administrator (Catalog owner or Access package manager also work).',
            'Go to **ID Governance** > **Entitlement management** > **Access packages**, open the package, then **Policies** > **Add policy**.',
            '**Basics** tab: name and description. **Next**, then the **Requests** tab: set **Users who can request access**.',
            'How many policies? One if all requestors share the same settings; two for internal and external identities, or for requestors and identities assigned by an administrator; one per group of identities that need different approvals or expirations; three for automatic assignment, requests, and direct assignment.',
          ],
          note: 'A single policy can’t assign internal and external identities to the same package. If several policies apply to a requestor, they choose the policy to use at request time.',
          links: [['id-governance/entitlement-management-access-package-request-policy', 'Change request settings for an access package']],
        },
        {
          steps: [
            'In the policy, on the **Requests** tab, set **Require requestor justification** to **Yes** if approvers need context.',
            'Set **How many stages** to the number of approval stages.',
            'Add the first approver: **Manager as approver** (for users in the directory) or **Choose specific approvers** > **Add approvers**. Add fallback approvers too.',
            'Remember the rules: with single-stage approval, one approver is enough; with multiple stages, one approver per stage moves the request to the next; if an approver denies before another approves, or nobody approves, the request ends; an approver can’t approve their own request.',
            'Choose an approval request timeout that approvers can meet: with no response, the request expires and the requestor must resubmit.',
          ],
          links: [
            ['id-governance/entitlement-management-access-package-approval-policy', 'Change approval settings for an access package'],
            ['id-governance/entitlement-management-process', 'Request process and notifications'],
          ],
        },
        {
          steps: [
            'Open the package, **Policies**, select the policy then **Edit**, and open the **Lifecycle** tab.',
            'Under **Expiration**, set **Access package assignments expire** to **On date**, **Number of days** (0 to 3660), **Number of hours**, or **Never**.',
            'Turn on **Users can request specific timeline** if the user should be able to request start and end dates.',
            'With **Show advanced expiration settings**, set **Allow users to extend access** to **Yes**: the user gets an email 14 days and then 1 day before expiration, must still be in the policy’s scope, and can’t request an extension beyond the policy’s end date.',
            'If needed, turn on **Require approval to grant extension** and **Require an access review**.',
          ],
          note: 'Changing a policy’s expiration date doesn’t change the date for requests already pending approval or approved.',
          links: [
            ['id-governance/entitlement-management-access-package-lifecycle-policy', 'Change lifecycle settings for an access package'],
            ['id-governance/entitlement-management-access-reviews-create', 'Create an access review of an access package'],
          ],
        },
        {
          steps: [
            'With a test account that’s in the policy’s scope, request the package in **My access**.',
            'Have the designated approver approve the request. Notification emails are sent to approvers and to the requestor.',
            'Follow the request status: **Submitted**, **Pending approval**, **Approved**, **Delivering**, then **Delivered**. Other possible states are **Expired**, **Denied**, and **Partially delivered**.',
            'Check that access works on every resource in the package.',
            'At expiration, check that the status moves to **Access expired** and that access is removed.',
          ],
          note: 'If an administrator directly assigns a user to a package, that user gets no email: notifications are sent only when a user makes a request.',
          links: [
            ['id-governance/entitlement-management-process', 'Request process and notifications'],
            ['id-governance/entitlement-management-access-package-first', 'Tutorial: create your first access package'],
          ],
        },
      ],
      items: [
        ['Define the resources and the audience', 'List the groups, applications, and sites a team or project needs, then decide who should be able to request them: specific users and groups, all members, or users from another organization.'],
        ['Choose a catalog and delegate carefully', 'Access packages live in catalogs. A catalog owner can add other owners or access package managers; a nonadministrator can only add resources they own to a catalog.'],
        ['One policy per audience', 'Create a separate policy for each group of identities that needs different request, approval, or lifecycle settings; internal and external identities need separate policies.'],
        ['Set approval and justification', 'Require a justification if approvers need context, and choose approvers and fallback approvers who will actually respond within the approval request timeout.'],
        ['Set expiration and extensions', 'Choose when assignments expire and whether users can extend them. If extensions are allowed, users are emailed 14 days and one day before expiration. Consider requiring an access review.'],
        ['Test with a pilot request', 'Submit a request with a test account, follow its status from submission to delivery, and confirm the access works before announcing the package.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
