'use strict';

const guideContent = {
  // The simulator is page-specific (see simulator.js), so there are no generic decision rules here.
  simulation: {},

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow', 'Flux On-Behalf-Of OAuth 2.0',
      'Requests, responses, errors, and consent for the middle tier.', 'Requêtes, réponses, erreurs et consentement pour l’API intermédiaire.'],
    ['identity-platform/v2-protocols', 'OAuth 2.0 and OpenID Connect protocols', 'Protocoles OAuth 2.0 et OpenID Connect',
      'Roles, tokens, app registration, and endpoints.', 'Rôles, jetons, inscription d’application et points de terminaison.'],
    ['identity-platform/v2-oauth2-auth-code-flow', 'OAuth 2.0 authorization code flow', 'Flux de code d’autorisation OAuth 2.0',
      'Protocol details, PKCE, and redirect URIs for single-page apps.', 'Détails du protocole, PKCE et URI de redirection des applications monopages.'],
    ['identity-platform/authentication-flows-app-scenarios', 'App types and authentication flows', 'Types d’applications et flux d’authentification',
      'Which flow fits which kind of application.', 'Quel flux convient à quel type d’application.'],
    ['identity-platform/id-token-claims-reference', 'ID token claims reference', 'Référence des revendications du jeton d’ID',
      'Header and payload claims of ID tokens.', 'Revendications d’en-tête et de charge utile des jetons d’ID.'],
    ['identity-platform/access-token-claims-reference', 'Access token claims reference', 'Référence des revendications du jeton d’accès',
      'Header and payload claims of access tokens.', 'Revendications d’en-tête et de charge utile des jetons d’accès.'],
  ],

  fr: {
    brandTitle: 'OAuth 2.0 et OBO',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · OAuth 2.0 et OpenID Connect',
    title: 'OAuth 2.0 et OBO, décodés',
    lede: 'OAuth 2.0 et OpenID Connect décrivent comment une application obtient des jetons et comment une API les accepte. Voyez les rôles, les jetons et les flux, puis déroulez pas à pas un flux On-Behalf-Of, avec des jetons fictifs, sans application ni tenant.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 22 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'OAuth 2.0 et OpenID Connect (OIDC) sont les protocoles standards dont la plateforme d’identité Microsoft offre une implémentation. Un échange, appelé flux d’authentification, met en jeu quatre parties : le serveur d’autorisation, le client, le propriétaire de la ressource et le serveur de ressources, qui s’appuient sur des jetons porteurs (bearer tokens) au format JWT.'],
        ['Ce que ce n’est pas', 'Connaître le protocole n’est pas obligatoire pour utiliser la plateforme, et Microsoft recommande d’utiliser les bibliothèques d’authentification prises en charge, comme MSAL, plutôt que de fabriquer soi-même les requêtes HTTP. Les requêtes montrées ici servent à comprendre ce qui se passe sous le capot.'],
        ['Où le trouver', 'Dans le centre d’administration Microsoft Entra : Entra ID > Inscriptions d’applications > votre application > Points de terminaison. L’inscription fournit l’ID d’application (client) et l’URI de redirection, et les points de terminaison /authorize et /token servent à demander l’autorisation et les jetons.'],
        ['Quel flux pour quel besoin', 'Le flux de code d’autorisation, avec PKCE et OIDC, sert aux applications monopages, aux applications web côté serveur et aux applications de bureau et mobiles. Les informations d’identification du client servent à une application qui agit en son nom propre, sans utilisateur. Le flux On-Behalf-Of sert à une API web qui en appelle une autre au nom de l’utilisateur : c’est celui que simule cette page.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Le flux On-Behalf-Of (OBO) décrit une API web qui utilise une identité autre que la sienne pour appeler une autre API web. En OAuth, on parle de délégation : l’identité et les permissions de l’utilisateur sont transmises tout au long de la chaîne d’appels. Sélectionnez une étape.',
      steps: [
        ['Connexion et jeton A', 'On suppose que l’utilisateur s’est authentifié auprès de l’application, par exemple avec le flux de code d’autorisation. L’application dispose alors d’un jeton d’accès pour l’API A (jeton A), avec les revendications de l’utilisateur et son consentement pour accéder à l’API intermédiaire.'],
        ['Appel de l’API A', 'L’application cliente appelle l’API A avec le jeton A, dont la revendication aud désigne l’API A.'],
        ['Demande à Microsoft Entra', 'L’API A s’authentifie auprès du point de terminaison de jetons et demande un jeton pour accéder à l’API B : un POST sur /oauth2/v2.0/token avec grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer, l’assertion (le jeton A), requested_token_use=on_behalf_of, la portée (scope) et les informations d’identification de l’API A (secret ou certificat).'],
        ['Émission du jeton B', 'Le point de terminaison valide les informations d’identification de l’API A ainsi que le jeton A, puis émet à l’API A le jeton d’accès pour l’API B (jeton B).'],
        ['Appel de l’API B', 'L’API A place le jeton B dans l’en-tête Authorization de la requête vers l’API B. Les données de la ressource protégée reviennent à l’API A, puis au client.'],
      ],
      anatomy: [
        ['Les quatre rôles', [
          ['Serveur d’autorisation', 'la plateforme d’identité Microsoft ; elle émet les jetons.'],
          ['Client', 'l’application qui demande l’accès à une ressource protégée : application web, application monopage, ou API web qui appelle une autre API web.'],
          ['Propriétaire de la ressource', 'généralement l’utilisateur, qui peut accorder ou refuser l’accès à ses données.'],
          ['Serveur de ressources', 'héberge les données ou y donne accès, le plus souvent une API web ; il s’appuie sur les jetons émis par le serveur d’autorisation.'],
        ]],
        ['Les trois types de jetons', [
          ['Jeton d’accès', 'émis au client, qui le présente au serveur de ressources ; il contient les permissions accordées au client.'],
          ['Jeton d’ID', 'émis au client pour connecter l’utilisateur et obtenir des informations de base sur lui.'],
          ['Jeton d’actualisation', 'permet au client de demander de nouveaux jetons d’accès et d’ID ; à traiter comme une donnée sensible.'],
        ]],
        ['Choisir un flux', [
          ['Code d’autorisation + PKCE (avec OIDC)', 'applications monopages, applications web côté serveur, applications de bureau et mobiles.'],
          ['Informations d’identification du client', 'l’application agit en son nom propre, sans utilisateur, comme un démon.'],
          ['On-Behalf-Of', 'une API web appelle une autre API web au nom de l’utilisateur ; fonctionne uniquement pour les principaux utilisateurs.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'L’OBO n’utilise que des portées déléguées (scopes), jamais des rôles d’application : les rôles restent attachés à l’utilisateur.',
        'L’assertion présentée à l’OBO doit avoir une audience (aud) égale à l’application qui fait la demande : une application ne peut pas échanger un jeton destiné à une autre application.',
        'L’OBO ne fonctionne que pour les principaux utilisateurs ; pour un jeton d’application seule, on utilise le flux d’informations d’identification du client.',
        'Un jeton émis à l’API intermédiaire ne doit être envoyé qu’à l’audience prévue, nulle part ailleurs.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Relayer un jeton à un destinataire non prévu', 'Les jetons émis à l’API intermédiaire ne doivent être envoyés qu’à l’audience prévue. Les relayer au client augmente le risque d’interception, empêche de satisfaire les scénarios d’accès conditionnel qui exigent une élévation de revendications (authentification multifacteur, fréquence de connexion) et est incompatible avec les stratégies basées sur l’appareil configurées par l’administrateur.', 'Laissez le client obtenir lui-même ses jetons ; l’API intermédiaire n’utilise le jeton A que pour l’OBO et le jeton B que pour appeler l’API B.'],
        ['Accepter un jeton destiné à une autre application', 'La revendication aud doit être validée : un jeton dont l’audience ne correspond pas doit être rejeté. Une API ne peut pas échanger par OBO un jeton destiné à une autre application, par exemple un jeton destiné à Microsoft Graph envoyé à cette API.', 'Dans l’API, vérifiez aud (et les portées scp) avant tout traitement et rejetez le reste.'],
        ['Un défi d’accès conditionnel en aval', 'Si l’API en aval est protégée par une stratégie d’accès conditionnel, comme l’authentification multifacteur, la demande OBO échoue avec interaction_required. L’API intermédiaire n’a aucune interaction avec l’utilisateur pour la résoudre : elle répond 401 avec un en-tête WWW-Authenticate contenant l’erreur et le défi de claims. Le client ne doit pas réessayer avec un jeton en cache.', 'Faites remonter l’erreur au client, qui obtient un nouveau jeton en présentant le défi de claims.'],
        ['Un consentement manquant', 'Le service intermédiaire ne peut pas demander le consentement de l’utilisateur pour l’API en aval : il doit être accordé en amont, lors de l’authentification.', 'Utilisez le consentement combiné (knownClientApplications avec .default), les applications préautorisées ou le consentement administrateur. Ne combinez pas .default avec d’autres portées déléguées comme User.Read : cela produit des erreurs AADSTS70011.'],
        ['Lire ou valider les jetons d’une API qui n’est pas la vôtre', 'Les jetons des services Microsoft peuvent utiliser un format spécial qui ne se valide pas comme un JWT, et peuvent être chiffrés pour les comptes Microsoft personnels. Lire un jeton aide à déboguer et à apprendre, mais ne doit pas devenir une dépendance de votre code.', 'Ne lisez et ne validez dans votre code que les jetons des API que vous contrôlez.'],
        ['Le mauvais type de client ou de jeton', 'Un jeton d’application seule ne convient pas à l’OBO. Une application monopage ne doit pas détenir de secret : elle transmet un jeton d’accès à un client confidentiel intermédiaire, et la plateforme refuse les informations d’identification du client en présence d’un en-tête Origin. Une API intermédiaire qui utilise une clé de signature personnalisée ne peut pas servir à l’OBO.', 'Gardez le secret ou le certificat côté serveur, dans l’API intermédiaire, et choisissez le flux selon qu’il y a un utilisateur ou non.'],
      ],
    },

    simulation: {
      heading: 'Déroulez le flux On-Behalf-Of, étape par étape',
      intro: 'Réglez les options, puis cliquez sur les boutons dans l’ordre. Le simulateur fabrique les requêtes et les jetons dans votre navigateur : il reproduit ce que fait une application de démonstration, mais sans application.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice ne se connecte à aucun tenant, ne demande aucun jeton à Microsoft Entra et n’a besoin d’aucune inscription d’application. Les identifiants, les noms et les jetons sont inventés : les jetons affichés ne sont pas signés (alg : none) et ne valent rien. Un vrai jeton Microsoft Entra est signé et contient des valeurs propres à votre tenant. Le simulateur montre la forme des échanges, pas leurs valeurs.',
      factors: {
        credential: { label: 'Informations d’identification de l’API A (client confidentiel)', options: { secret: 'Secret partagé', certificate: 'Certificat' } },
        token: { label: 'Jeton que le client présente à l’API A', options: { api: 'Jeton émis pour l’API A', graph: 'Jeton émis pour Microsoft Graph' } },
        policy: { label: 'Accès conditionnel sur l’API en aval', options: { none: 'Aucune stratégie', mfa: 'Authentification multifacteur exigée' } },
      },
      ui: {
        request: 'Requête', response: 'Réponse', relayed: 'Réponse de l’API A au client', checks: 'Contrôles de l’API A',
        claimsId: 'Revendications du jeton d’ID (décodées)', claimsA: 'Revendications du jeton A (décodées)',
        claimsRetry: 'Revendications du nouveau jeton A (décodées)', claimsB: 'Revendications du jeton B pour Microsoft Graph (décodées, fictives)',
        raw: 'Jeton brut (JWT), non signé', ok: 'Succès', error: 'Erreur', reset: 'Recommencer',
        stepsLabel: 'Étapes du flux', log: 'Journal du flux',
        start: 'Cliquez sur la première étape pour commencer.',
        next: 'Étape suivante : {step}.',
        doneOk: 'Flux terminé : l’API A a appelé Microsoft Graph avec un jeton obtenu au nom de l’utilisateur.',
        doneRejected: 'Flux interrompu : l’API A a rejeté le jeton, aucun échange OBO n’a lieu. Changez d’option ou recommencez.',
      },
      checks: {
        signature: 'signature : non vérifiée dans la simulation (jeton non signé) ; une vraie API la vérifie avec les clés publiques de Microsoft Entra',
        audOk: 'aud = {aud} : correspond à l’API A',
        audBad: 'aud = {aud} : ne correspond pas à l’API A ({api})',
        scopeOk: 'scp = {scp} : portée attendue',
      },
      steps: {
        signin: {
          button: 'Se connecter', title: 'Connexion de l’utilisateur (OpenID Connect)',
          what: 'Le client envoie l’utilisateur vers le point de terminaison /authorize avec les portées openid et profile, puis échange le code d’autorisation (avec PKCE) contre des jetons. Le jeton d’ID est destiné au client : il décrit l’utilisateur connecté (nom, identifiant d’objet oid, locataire tid, nonce…). Ce n’est pas le jeton que l’on présente à l’API.',
        },
        tokenA: {
          button: 'Obtenir le jeton d’accès', title: 'Jeton d’accès pour l’API',
          what: 'Le client demande un jeton d’accès dont l’audience est l’API A, avec la portée api://<ID de l’API A>/user_impersonation. Le jeton A contient l’audience (aud), la portée accordée (scp) et l’application cliente (azp). Ici, azpacr vaut 0 : le client est public.',
          whatGraph: 'Ici, le client demande directement un jeton pour Microsoft Graph (portée User.Read) : son audience (aud) est Microsoft Graph, pas l’API A. Un jeton Microsoft Graph est au format v1.0, car le format dépend de la ressource.',
        },
        callA: {
          button: 'Appeler l’API A', title: 'Appel de l’API A avec le jeton',
          what: 'Le client place le jeton dans l’en-tête Authorization (Bearer). L’API A doit valider le jeton avant de l’utiliser, notamment son audience (aud), qui doit être son propre ID d’application. Ici, elle l’accepte et poursuit.',
          whatBad: 'L’API A rejette le jeton : son audience n’est pas elle-même. Comme l’indique Microsoft, une API ne peut pas échanger par OBO un jeton destiné à une autre application ; elle doit le rejeter.',
        },
        obo: {
          button: 'Échanger le jeton (OBO)', title: 'API A → Microsoft Entra : demande OBO',
          what: 'L’API A s’authentifie auprès du point de terminaison /token avec ses informations d’identification (secret ou certificat) et présente le jeton A comme assertion. Elle demande une portée déléguée de Microsoft Graph, User.Read. Le jeton B est au format v1.0 : le format dépend de la ressource, pas du point de terminaison utilisé pour le demander.',
          whatMfa: 'Microsoft Entra répond par une erreur interaction_required, car l’API en aval est protégée par une stratégie d’accès conditionnel (ici, l’authentification multifacteur). L’API A n’a aucune interaction avec l’utilisateur : elle fait remonter l’erreur au client, avec le défi de claims, dans une réponse 401 (forme de l’en-tête illustrative).',
          note: 'Dans le jeton B, appidacr vaut 1 avec un secret et 2 avec un certificat. Microsoft déconseille de lire ou de valider dans votre code les jetons d’une API que vous ne possédez pas : ces revendications sont fictives et servent à apprendre.',
        },
        retry: {
          button: 'Relever le défi et réessayer', title: 'Le client satisfait l’accès conditionnel',
          what: 'Le client obtient un nouveau jeton en présentant le défi de claims (ici, il effectue l’authentification multifacteur : amr contient désormais mfa), puis rappelle l’API A. La nouvelle demande OBO aboutit.',
        },
        graph: {
          button: 'Appeler Microsoft Graph', title: 'API A → Microsoft Graph',
          what: 'L’API A place le jeton B dans l’en-tête Authorization et appelle GET /v1.0/me. Les données reviennent à l’API A, puis au client.',
          note: 'Le profil est inventé. Microsoft Graph renvoie l’identifiant d’objet de l’utilisateur dans la propriété id, qui correspond à la revendication oid.',
        },
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour mettre en place un flux On-Behalf-Of en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre architecture et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'L’OBO décrit une API web qui appelle une autre API web au nom d’un utilisateur : l’identité et les permissions de l’utilisateur sont transmises le long de la chaîne d’appels.',
            'Si vous n’avez qu’un seul couple client et API, une application unique peut suffire, ce qui supprime l’API intermédiaire. Entre le front-end et l’API, vous pouvez alors utiliser des cookies, un jeton d’ID ou un jeton d’accès demandé pour l’application elle-même ; l’application demande ensuite le consentement pour la ressource back-end.',
            'Pour un jeton d’application seule, l’OBO ne convient pas : utilisez le flux d’informations d’identification du client.',
            'Une application monopage doit transmettre un jeton d’accès à un client confidentiel intermédiaire pour réaliser l’OBO.',
          ],
          links: [
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'Flux On-Behalf-Of OAuth 2.0'],
            ['identity-platform/authentication-flows-app-scenarios', 'Types d’applications et flux d’authentification'],
          ],
        },
        {
          steps: [
            'Microsoft recommande d’utiliser les bibliothèques d’authentification prises en charge (MSAL) pour acquérir des jetons et appeler des API protégées, plutôt que de programmer directement les requêtes du protocole.',
            'Consultez la liste des bibliothèques disponibles pour votre plateforme et les exemples d’applications qui utilisent MSAL.',
            'Pour protéger votre API (valider le jeton reçu), certaines plateformes proposent des bibliothèques middleware Microsoft.',
          ],
          links: [
            ['identity-platform/reference-v2-libraries', 'Bibliothèques d’authentification de la plateforme d’identité Microsoft'],
            ['identity-platform/authentication-flows-app-scenarios', 'Types d’applications et flux d’authentification'],
          ],
        },
        {
          steps: [
            'Consentement combiné : dans le manifeste de l’API intermédiaire, ajoutez le client à `knownClientApplications`. Quand le client déclenche le consentement, l’écran couvre à la fois l’accès du client à l’API intermédiaire et les permissions qu’elle requiert.',
            'Utilisez la portée `.default`, par exemple `scope=openid https://middle-tier-api.example.com/.default` pour demander un jeton d’accès pour l’API intermédiaire.',
            'Applications préautorisées : la ressource peut déclarer des applications dans `preAuthorizedApplications` de son manifeste ; elles reçoivent ces portées en OBO sans que l’utilisateur ait à consentir.',
            'Consentement administrateur : l’administrateur trouve l’application intermédiaire dans son tenant, ouvre la page des autorisations requises et accorde la permission.',
          ],
          note: 'Ne combinez pas `.default` avec d’autres portées déléguées comme `User.Read`, `Mail.Read` ou `profile` dans la même requête : cela produit des erreurs AADSTS70011. `offline_access` est parfois accepté avec `.default` ; en cas de doute, séparez les demandes de jetons.',
          links: [
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'Flux On-Behalf-Of OAuth 2.0'],
            ['identity-platform/scopes-oidc', 'Portées et permissions OpenID Connect'],
            ['identity-platform/permissions-consent-overview', 'Permissions et consentement'],
          ],
        },
        {
          steps: [
            'L’API intermédiaire est un client confidentiel : elle s’authentifie avec un secret partagé ou avec un certificat.',
            'Avec un secret : envoyez `client_secret` (ou utilisez l’authentification Basic dans l’en-tête Authorization).',
            'Avec un certificat : envoyez `client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer` et `client_assertion`, un JWT signé avec le certificat enregistré comme informations d’identification de l’application.',
            'Gardez ces informations d’identification dans l’API intermédiaire, côté serveur. Ne les mettez jamais dans une application monopage ou un navigateur : la plateforme refuse d’ailleurs les informations d’identification du client en présence d’un en-tête Origin.',
          ],
          links: [
            ['identity-platform/certificate-credentials', 'Informations d’identification par certificat'],
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'Flux On-Behalf-Of OAuth 2.0'],
          ],
        },
        {
          steps: [
            'Vérifiez la signature avec la clé publique identifiée par `kid` dans l’en-tête du jeton, ou utilisez une bibliothèque middleware.',
            'Vérifiez `aud` : c’est l’ID d’application de votre API. Rejetez le jeton s’il ne correspond pas, et ne tentez pas de l’échanger.',
            'Vérifiez les portées `scp` : ce sont celles que votre application expose, et vos décisions d’autorisation doivent s’appuyer sur elles.',
            'Ne prenez pas de décision d’autorisation à partir de `name` ou de `preferred_username` : ces valeurs sont modifiables.',
            'Ne lisez et ne validez dans votre code que les jetons des API que vous contrôlez.',
          ],
          links: [
            ['identity-platform/access-token-claims-reference', 'Référence des revendications du jeton d’accès'],
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'Flux On-Behalf-Of OAuth 2.0'],
          ],
        },
        {
          steps: [
            'Si l’API en aval est protégée par une stratégie d’accès conditionnel (comme l’authentification multifacteur), la demande OBO échoue avec `interaction_required` (par exemple AADSTS50079) et un champ `claims`.',
            'L’API intermédiaire répond au client par un HTTP 401 Unauthorized avec un en-tête `WWW-Authenticate` qui contient l’erreur et le défi de claims.',
            'Le client analyse l’en-tête et obtient un nouveau jeton auprès de l’émetteur en présentant le défi de claims.',
            'Le client rappelle l’API intermédiaire avec ce nouveau jeton. Il ne doit pas réessayer avec un jeton en cache.',
          ],
          links: [['identity-platform/v2-oauth2-on-behalf-of-flow', 'Flux On-Behalf-Of OAuth 2.0']],
        },
      ],
      items: [
        ['Vérifiez que l’OBO est nécessaire', 'Si vous n’avez qu’un seul couple client et API, vous pouvez parfois n’avoir qu’une seule application, ce qui évite l’API intermédiaire. Sinon, assurez-vous qu’un utilisateur est bien impliqué : l’OBO ne fonctionne pas pour un jeton d’application seule.'],
        ['Utilisez une bibliothèque prise en charge', 'Microsoft recommande MSAL pour obtenir des jetons et appeler des API protégées plutôt que d’écrire soi-même les requêtes du protocole.'],
        ['Préparez le consentement en amont', 'L’API intermédiaire ne peut pas demander le consentement de l’utilisateur. Utilisez le consentement combiné (knownClientApplications avec .default), les applications préautorisées ou le consentement administrateur, sans combiner .default avec d’autres portées déléguées.'],
        ['Protégez les informations d’identification de l’API intermédiaire', 'Gardez le secret ou le certificat dans l’API intermédiaire, côté serveur, jamais dans une application monopage ou un navigateur.'],
        ['Validez le jeton reçu', 'Avant d’appeler l’OBO, vérifiez la signature, l’audience (aud, qui doit être l’ID de votre API) et les portées (scp). Rejetez tout jeton destiné à une autre application.'],
        ['Gérez le défi d’accès conditionnel', 'Si la demande OBO renvoie interaction_required, répondez 401 avec un en-tête WWW-Authenticate contenant l’erreur et le défi de claims, pour que le client obtienne un nouveau jeton. Ne réessayez pas avec un jeton en cache.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'OAuth 2.0 and OBO',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · OAuth 2.0 and OpenID Connect',
    title: 'OAuth 2.0 and OBO, decoded',
    lede: 'OAuth 2.0 and OpenID Connect describe how an application obtains tokens and how an API accepts them. See the roles, tokens, and flows, then walk step by step through an On-Behalf-Of flow, with fictional tokens, no app and no tenant.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 22, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'OAuth 2.0 and OpenID Connect (OIDC) are the standard protocols the Microsoft identity platform implements. An exchange, called an authentication flow, involves four parties: the authorization server, the client, the resource owner, and the resource server, which rely on bearer tokens formatted as JWTs.'],
        ['What it is not', 'Knowing the protocol isn’t required to use the platform, and Microsoft recommends using supported authentication libraries, such as MSAL, rather than building the HTTP requests yourself. The requests shown here are to help you understand what happens under the hood.'],
        ['Where to find it', 'In the Microsoft Entra admin center: Entra ID > App registrations > your application > Endpoints. The registration provides the Application (client) ID and the redirect URI, and the /authorize and /token endpoints are used to request authorization and tokens.'],
        ['Which flow for which need', 'The authorization code flow, with PKCE and OIDC, is for single-page apps, server-based web apps, and desktop and mobile apps. Client credentials is for an app acting as itself, with no user. The On-Behalf-Of flow is for a web API calling another web API on behalf of the user: it’s the one this page simulates.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'The On-Behalf-Of (OBO) flow describes a web API using an identity other than its own to call another web API. In OAuth this is called delegation: the user’s identity and permissions are passed through the request chain. Select a step.',
      steps: [
        ['Sign-in and token A', 'Assume the user authenticated to the application, for example with the authorization code flow. The application now has an access token for API A (token A), with the user’s claims and consent to access the middle-tier API.'],
        ['Call API A', 'The client application calls API A with token A, whose aud claim designates API A.'],
        ['Request to Microsoft Entra', 'API A authenticates to the token issuance endpoint and requests a token to access API B: a POST to /oauth2/v2.0/token with grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer, the assertion (token A), requested_token_use=on_behalf_of, the scope, and API A’s credentials (secret or certificate).'],
        ['Token B is issued', 'The endpoint validates API A’s credentials along with token A, then issues API A the access token for API B (token B).'],
        ['Call API B', 'API A sets token B in the Authorization header of the request to API B. Data from the secured resource returns to API A, then to the client.'],
      ],
      anatomy: [
        ['The four roles', [
          ['Authorization server', 'the Microsoft identity platform; it issues the tokens.'],
          ['Client', 'the application requesting access to a protected resource: a web app, a single-page app, or a web API calling another web API.'],
          ['Resource owner', 'usually the user, who can grant or deny access to their data.'],
          ['Resource server', 'hosts or provides access to the data, most often a web API; it relies on tokens issued by the authorization server.'],
        ]],
        ['The three token types', [
          ['Access token', 'issued to the client, which presents it to the resource server; it contains the permissions granted to the client.'],
          ['ID token', 'issued to the client to sign in the user and get basic information about them.'],
          ['Refresh token', 'lets the client request new access and ID tokens; treat it as sensitive data.'],
        ]],
        ['Choosing a flow', [
          ['Authorization code + PKCE (with OIDC)', 'single-page apps, server-based web apps, desktop and mobile apps.'],
          ['Client credentials', 'the app acts as itself, with no user, like a daemon.'],
          ['On-Behalf-Of', 'a web API calls another web API on behalf of the user; works only for user principals.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'OBO uses only delegated scopes, never application roles: roles stay attached to the user.',
        'The assertion presented to OBO must have an audience (aud) equal to the app making the request: an app can’t redeem a token meant for a different app.',
        'OBO works only for user principals; for an app-only token, use the client credentials flow.',
        'A token issued to the middle tier must be sent only to its intended audience, nowhere else.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Relaying a token to an unintended recipient', 'Tokens issued to the middle tier must be sent only to the intended audience. Relaying them to the client increases the risk of interception, prevents satisfying Conditional Access scenarios that require claim step-up (multifactor authentication, sign-in frequency), and is incompatible with admin-configured device-based policies.', 'Let the client get its own tokens; the middle tier uses token A only for OBO and token B only to call API B.'],
        ['Accepting a token meant for another app', 'The aud claim must be validated: a token whose audience doesn’t match must be rejected. An API can’t redeem through OBO a token meant for a different app, for example a token meant for Microsoft Graph sent to that API.', 'In the API, check aud (and the scp scopes) before any processing, and reject the rest.'],
        ['A downstream Conditional Access challenge', 'If the downstream API is protected by a Conditional Access policy, such as multifactor authentication, the OBO request fails with interaction_required. The middle tier has no user interaction to resolve it: it replies 401 with a WWW-Authenticate header containing the error and the claims challenge. The client shouldn’t retry with a cached token.', 'Surface the error to the client, which gets a new token by presenting the claims challenge.'],
        ['Missing consent', 'The middle-tier service can’t ask the user for consent to the downstream API: it must be granted upfront, during authentication.', 'Use combined consent (knownClientApplications with .default), preauthorized applications, or admin consent. Don’t combine .default with other delegated scopes such as User.Read: that causes AADSTS70011 errors.'],
        ['Reading or validating tokens for an API you don’t own', 'Tokens for Microsoft services can use a special format that doesn’t validate as a JWT, and can be encrypted for personal Microsoft accounts. Reading a token helps with debugging and learning, but shouldn’t become a dependency of your code.', 'Read and validate in your code only tokens for APIs you control.'],
        ['The wrong kind of client or token', 'An app-only token doesn’t work for OBO. A single-page app shouldn’t hold a secret: it passes an access token to a middle-tier confidential client, and the platform rejects client credentials when an Origin header is present. A middle-tier API that uses a custom signing key can’t be used for OBO.', 'Keep the secret or certificate server-side, in the middle-tier API, and choose the flow depending on whether a user is involved.'],
      ],
    },

    simulation: {
      heading: 'Walk through the On-Behalf-Of flow, step by step',
      intro: 'Set the options, then click the buttons in order. The simulator builds the requests and tokens in your browser: it reproduces what a demo application does, but without an application.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise doesn’t connect to any tenant, doesn’t request any token from Microsoft Entra, and needs no app registration. The identifiers, names, and tokens are invented: the tokens shown are unsigned (alg: none) and worthless. A real Microsoft Entra token is signed and contains values specific to your tenant. The simulator shows the shape of the exchanges, not their values.',
      factors: {
        credential: { label: 'API A credentials (confidential client)', options: { secret: 'Shared secret', certificate: 'Certificate' } },
        token: { label: 'Token the client presents to API A', options: { api: 'Token issued for API A', graph: 'Token issued for Microsoft Graph' } },
        policy: { label: 'Conditional Access on the downstream API', options: { none: 'No policy', mfa: 'Multifactor authentication required' } },
      },
      ui: {
        request: 'Request', response: 'Response', relayed: 'API A’s response to the client', checks: 'API A checks',
        claimsId: 'ID token claims (decoded)', claimsA: 'Token A claims (decoded)',
        claimsRetry: 'New token A claims (decoded)', claimsB: 'Token B claims for Microsoft Graph (decoded, fictional)',
        raw: 'Raw token (JWT), unsigned', ok: 'Success', error: 'Error', reset: 'Start over',
        stepsLabel: 'Flow steps', log: 'Flow log',
        start: 'Click the first step to begin.',
        next: 'Next step: {step}.',
        doneOk: 'Flow complete: API A called Microsoft Graph with a token obtained on the user’s behalf.',
        doneRejected: 'Flow stopped: API A rejected the token, so no OBO exchange takes place. Change an option or start over.',
      },
      checks: {
        signature: 'signature: not verified in the simulation (unsigned token); a real API verifies it with Microsoft Entra’s public keys',
        audOk: 'aud = {aud}: matches API A',
        audBad: 'aud = {aud}: doesn’t match API A ({api})',
        scopeOk: 'scp = {scp}: expected scope',
      },
      steps: {
        signin: {
          button: 'Sign in', title: 'User sign-in (OpenID Connect)',
          what: 'The client sends the user to the /authorize endpoint with the openid and profile scopes, then redeems the authorization code (with PKCE) for tokens. The ID token is meant for the client: it describes the signed-in user (name, object ID oid, tenant tid, nonce…). It isn’t the token you present to the API.',
        },
        tokenA: {
          button: 'Get the access token', title: 'Access token for the API',
          what: 'The client requests an access token whose audience is API A, with the scope api://<API A ID>/user_impersonation. Token A contains the audience (aud), the granted scope (scp), and the client application (azp). Here azpacr is 0: the client is public.',
          whatGraph: 'Here the client requests a token for Microsoft Graph directly (User.Read scope): its audience (aud) is Microsoft Graph, not API A. A Microsoft Graph token is v1.0-formatted, because the format depends on the resource.',
        },
        callA: {
          button: 'Call API A', title: 'Call API A with the token',
          what: 'The client sets the token in the Authorization header (Bearer). API A must validate the token before using it, notably its audience (aud), which must be its own application ID. Here it accepts it and continues.',
          whatBad: 'API A rejects the token: its audience isn’t itself. As Microsoft states, an API can’t redeem through OBO a token meant for a different app; it should reject it.',
        },
        obo: {
          button: 'Exchange the token (OBO)', title: 'API A → Microsoft Entra: OBO request',
          what: 'API A authenticates to the /token endpoint with its credentials (secret or certificate) and presents token A as the assertion. It requests a delegated Microsoft Graph scope, User.Read. Token B is v1.0-formatted: the format depends on the resource, not on the endpoint used to request it.',
          whatMfa: 'Microsoft Entra responds with an interaction_required error, because the downstream API is protected by a Conditional Access policy (here, multifactor authentication). API A has no user interaction: it surfaces the error to the client, with the claims challenge, in a 401 response (header shape illustrative).',
          note: 'In token B, appidacr is 1 with a secret and 2 with a certificate. Microsoft advises against reading or validating in your code the tokens for an API you don’t own: these claims are fictional and are here for learning.',
        },
        retry: {
          button: 'Meet the challenge and retry', title: 'The client satisfies Conditional Access',
          what: 'The client gets a new token by presenting the claims challenge (here, it performs multifactor authentication: amr now contains mfa), then calls API A again. The new OBO request succeeds.',
        },
        graph: {
          button: 'Call Microsoft Graph', title: 'API A → Microsoft Graph',
          what: 'API A sets token B in the Authorization header and calls GET /v1.0/me. The data returns to API A, then to the client.',
          note: 'The profile is invented. Microsoft Graph returns the user’s object ID in the id property, which corresponds to the oid claim.',
        },
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to set up an On-Behalf-Of flow while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your architecture, and validate them against the current Microsoft Learn documentation before any production rollout.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'OBO describes a web API calling another web API on behalf of a user: the user’s identity and permissions are passed through the request chain.',
            'If you only have one client and API pairing, a single application can sometimes be enough, which removes the middle-tier API. Between the front end and the API, you can then use cookies, an ID token, or an access token requested for the application itself; the application then requests consent to the back-end resource.',
            'For an app-only token, OBO doesn’t work: use the client credentials flow.',
            'A single-page app must pass an access token to a middle-tier confidential client to perform OBO.',
          ],
          links: [
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow'],
            ['identity-platform/authentication-flows-app-scenarios', 'App types and authentication flows'],
          ],
        },
        {
          steps: [
            'Microsoft recommends using the supported authentication libraries (MSAL) to acquire tokens and call secured APIs, rather than programming the protocol requests directly.',
            'Browse the list of libraries available for your platform and the sample apps that use MSAL.',
            'To protect your API (validate the token it receives), some platforms offer Microsoft middleware libraries.',
          ],
          links: [
            ['identity-platform/reference-v2-libraries', 'Microsoft identity platform authentication libraries'],
            ['identity-platform/authentication-flows-app-scenarios', 'App types and authentication flows'],
          ],
        },
        {
          steps: [
            'Combined consent: in the middle-tier API’s manifest, add the client to `knownClientApplications`. When the client triggers consent, the prompt covers both the client’s access to the middle-tier API and the permissions that API requires.',
            'Use the `.default` scope, for example `scope=openid https://middle-tier-api.example.com/.default` to request an access token for the middle-tier API.',
            'Preauthorized applications: the resource can declare applications in `preAuthorizedApplications` in its manifest; they receive those scopes in OBO without the user having to consent.',
            'Admin consent: the admin finds the middle-tier application in their tenant, opens the required permissions page, and grants the permission.',
          ],
          note: 'Don’t combine `.default` with other delegated scopes such as `User.Read`, `Mail.Read`, or `profile` in the same request: that causes AADSTS70011 errors. `offline_access` is sometimes accepted with `.default`; when in doubt, split the token requests.',
          links: [
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow'],
            ['identity-platform/scopes-oidc', 'OpenID Connect scopes and permissions'],
            ['identity-platform/permissions-consent-overview', 'Permissions and consent'],
          ],
        },
        {
          steps: [
            'The middle-tier API is a confidential client: it authenticates with a shared secret or a certificate.',
            'With a secret: send `client_secret` (or use Basic authentication in the Authorization header).',
            'With a certificate: send `client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer` and `client_assertion`, a JWT signed with the certificate registered as the application’s credentials.',
            'Keep these credentials in the middle-tier API, server-side. Never put them in a single-page app or a browser: the platform also rejects client credentials when an Origin header is present.',
          ],
          links: [
            ['identity-platform/certificate-credentials', 'Certificate credentials'],
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow'],
          ],
        },
        {
          steps: [
            'Verify the signature with the public key identified by `kid` in the token header, or use a middleware library.',
            'Check `aud`: it’s your API’s application ID. Reject the token if it doesn’t match, and don’t try to exchange it.',
            'Check the `scp` scopes: they’re the ones your application exposes, and your authorization decisions should rely on them.',
            'Don’t make authorization decisions from `name` or `preferred_username`: those values are mutable.',
            'Read and validate in your code only tokens for APIs you control.',
          ],
          links: [
            ['identity-platform/access-token-claims-reference', 'Access token claims reference'],
            ['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow'],
          ],
        },
        {
          steps: [
            'If the downstream API is protected by a Conditional Access policy (such as multifactor authentication), the OBO request fails with `interaction_required` (for example AADSTS50079) and a `claims` field.',
            'The middle-tier API replies to the client with an HTTP 401 Unauthorized and a `WWW-Authenticate` header containing the error and the claims challenge.',
            'The client parses the header and gets a new token from the token issuer by presenting the claims challenge.',
            'The client calls the middle-tier API again with that new token. It shouldn’t retry with a cached token.',
          ],
          links: [['identity-platform/v2-oauth2-on-behalf-of-flow', 'OAuth 2.0 On-Behalf-Of flow']],
        },
      ],
      items: [
        ['Check that OBO is needed', 'If you only have one client and API pairing, you can sometimes use a single application, which removes the middle-tier API. Otherwise, make sure a user is involved: OBO doesn’t work for an app-only token.'],
        ['Use a supported library', 'Microsoft recommends MSAL to acquire tokens and call secured APIs rather than writing the protocol requests yourself.'],
        ['Prepare consent upfront', 'The middle-tier API can’t ask the user for consent. Use combined consent (knownClientApplications with .default), preauthorized applications, or admin consent, without combining .default with other delegated scopes.'],
        ['Protect the middle-tier credentials', 'Keep the secret or certificate in the middle-tier API, server-side, never in a single-page app or a browser.'],
        ['Validate the token you receive', 'Before calling OBO, check the signature, the audience (aud, which must be your API’s ID), and the scopes (scp). Reject any token meant for a different app.'],
        ['Handle the Conditional Access challenge', 'If the OBO request returns interaction_required, reply 401 with a WWW-Authenticate header containing the error and the claims challenge, so the client gets a new token. Don’t retry with a cached token.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
