'use strict';

const guideContent = {
  // The simulator is page-specific (see simulator.js), so there are no generic decision rules here.
  simulation: {},

  // [path under learn.microsoft.com/<locale>/entra/, EN label, FR label, EN note, FR note]
  references: [
    ['identity-platform/v2-oauth2-auth-code-flow', 'OAuth 2.0 authorization code flow', 'Flux de code d’autorisation OAuth 2.0',
      'Requests, responses, PKCE, errors, and token refresh.', 'Requêtes, réponses, PKCE, erreurs et actualisation des jetons.'],
    ['identity-platform/reference-third-party-cookies-spas', 'Handle third-party cookie blocking in browsers', 'Gérer le blocage des cookies tiers dans les navigateurs',
      'Why single-page apps use the code flow with PKCE and refresh tokens.', 'Pourquoi les applications monopages utilisent le flux de code avec PKCE et des jetons d’actualisation.'],
    ['identity-platform/reply-url', 'Redirect URI (reply URL) best practices and limitations', 'Bonnes pratiques et limites des URI de redirection',
      'Which platform and redirect URI type to register.', 'Quelle plateforme et quel type d’URI de redirection enregistrer.'],
    ['identity-platform/authentication-flows-app-scenarios', 'App types and authentication flows', 'Types d’applications et flux d’authentification',
      'Public and confidential clients, and which flow fits.', 'Clients publics et confidentiels, et quel flux convient.'],
    ['identity-platform/id-token-claims-reference', 'ID token claims reference', 'Référence des revendications du jeton d’ID',
      'Header and payload claims of ID tokens.', 'Revendications d’en-tête et de charge utile des jetons d’ID.'],
    ['identity-platform/access-token-claims-reference', 'Access token claims reference', 'Référence des revendications du jeton d’accès',
      'Header and payload claims of access tokens.', 'Revendications d’en-tête et de charge utile des jetons d’accès.'],
  ],

  fr: {
    brandTitle: 'OAuth 2.0 et Authorization Code + PKCE',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · OAuth 2.0 et OpenID Connect',
    title: 'OAuth 2.0 et Authorization Code + PKCE, décodés',
    lede: 'Le flux de code d’autorisation avec PKCE est celui des applications monopages, web, de bureau et mobiles qui connectent un utilisateur. Voyez comment fonctionnent le code, le code_verifier et les jetons, puis déroulez le flux pas à pas, avec un vrai calcul PKCE dans votre navigateur, sans application ni tenant.',
    asOf: 'D’après la documentation Microsoft Learn consultée le 22 décembre 2026.',

    overview: {
      heading: 'L’essentiel',
      cards: [
        ['Ce que c’est', 'Le flux de code d’autorisation permet à une application cliente d’obtenir un accès autorisé à des ressources protégées, comme des API web. Il exige un agent utilisateur qui prend en charge la redirection depuis la plateforme d’identité Microsoft vers l’application : un navigateur web, ou une application de bureau ou mobile. Associé à PKCE (Proof Key for Code Exchange) et à OpenID Connect, il permet d’obtenir des jetons d’accès et des jetons d’ID.'],
        ['Ce que ce n’est pas', 'Ce n’est pas un flux sans utilisateur : pour une application qui agit en son nom propre, comme un démon, on utilise le flux d’informations d’identification du client. Ce n’est pas non plus le flux implicite, que Microsoft ne recommande plus pour les applications monopages. Et Microsoft recommande d’utiliser une bibliothèque prise en charge, comme MSAL, plutôt que de fabriquer soi-même les requêtes HTTP.'],
        ['Où le trouver', 'Dans le centre d’administration Microsoft Entra : Entra ID > Inscriptions d’applications > votre application. Vous y enregistrez l’URI de redirection sous la bonne plateforme (Web, Application monopage, ou Applications mobiles et de bureau) et vous retrouvez l’ID d’application (client) et les points de terminaison /authorize et /token.'],
        ['Pourquoi PKCE', 'PKCE est obligatoire pour les applications monopages sur la plateforme d’identité Microsoft, et recommandé pour tous les autres types d’applications, publics ou confidentiels. Il sécurise l’octroi du code d’autorisation : un code seul ne suffit pas à obtenir des jetons si l’on ne peut pas présenter le code_verifier correspondant.'],
      ],
    },

    how: {
      heading: 'Comment ça marche',
      intro: 'Le flux comporte deux appels à Microsoft Entra : /authorize, où l’utilisateur s’authentifie et consent, puis /token, où l’application échange le code contre des jetons. PKCE relie les deux. Sélectionnez une étape.',
      steps: [
        ['Préparer PKCE', 'L’application génère un code_verifier aléatoire, puis en déduit un code_challenge (avec la méthode S256, le hachage SHA-256 du code_verifier encodé en base64url, selon la RFC 7636). Le code_verifier reste dans l’application ; seul le code_challenge est envoyé.'],
        ['Demande d’autorisation', 'L’application redirige l’utilisateur vers le point de terminaison /authorize avec client_id, response_type=code, redirect_uri, scope, state, code_challenge et code_challenge_method. L’utilisateur saisit ses informations d’identification, et la plateforme s’assure qu’il a consenti aux permissions demandées.'],
        ['Retour avec le code', 'Après authentification et consentement, Microsoft Entra renvoie l’utilisateur à l’URI de redirection avec le code d’autorisation et le paramètre state. Le code est de courte durée : en général, il expire après environ 1 minute. L’application vérifie que le state reçu est identique à celui envoyé.'],
        ['Échange du code', 'L’application envoie un POST à /token avec le code, le même redirect_uri, grant_type=authorization_code et le code_verifier. Les clients confidentiels web ajoutent leur secret (ou un certificat) ; les clients publics n’en utilisent pas. La réponse contient le jeton d’accès, le jeton d’ID (si la portée openid est demandée) et le jeton d’actualisation (si offline_access est demandée).'],
        ['Utiliser et actualiser', 'L’application présente le jeton d’accès à l’API dans l’en-tête Authorization. Les jetons d’accès sont de courte durée : à l’expiration, l’application envoie un POST à /token avec grant_type=refresh_token et le jeton d’actualisation, et remplace l’ancien jeton d’actualisation par celui qu’elle reçoit.'],
      ],
      anatomy: [
        ['Deux points de terminaison', [
          ['/authorize', 'l’application y envoie l’utilisateur (via le navigateur) pour qu’il s’authentifie et consente ; la réponse est le code d’autorisation, renvoyé à l’URI de redirection.'],
          ['/token', 'l’application y fait un POST pour échanger le code (ou le jeton d’actualisation) contre des jetons.'],
        ]],
        ['Types d’applications et de clients', [
          ['Application monopage', 'client public : pas de secret ; PKCE obligatoire ; URI de redirection de type spa.'],
          ['Application de bureau ou mobile', 'client public : pas de secret ni de certificat à l’échange du code.'],
          ['Application web côté serveur', 'client confidentiel : secret ou certificat (le certificat est recommandé pour une meilleure sécurité).'],
        ]],
        ['PKCE en bref', [
          ['code_verifier', 'chaîne aléatoire générée par l’application et conservée ; elle est présentée à /token.'],
          ['code_challenge', 'dérivé du code_verifier ; envoyé à /authorize.'],
          ['code_challenge_method', 'S256 (recommandé) ; la plateforme prend aussi en charge plain.'],
        ]],
        ['Jetons obtenus', [
          ['Jeton d’accès', 'présenté à l’API ; de courte durée.'],
          ['Jeton d’ID', 'renvoyé seulement si la portée openid a été demandée.'],
          ['Jeton d’actualisation', 'renvoyé seulement si la portée offline_access a été demandée.'],
        ]],
      ],
      rulesHeading: 'Quatre règles à retenir',
      rules: [
        'Le code_verifier présenté à /token doit être celui qui a servi à obtenir le code : sinon, l’échange échoue avec invalid_grant.',
        'Le redirect_uri présenté à /token doit être identique à celui de la demande d’autorisation, et correspondre exactement à un URI enregistré.',
        'À l’échange, les portées doivent toutes venir d’une seule ressource (avec les portées OIDC openid, profile et email).',
        'Le jeton d’ID n’est renvoyé que si openid est demandée ; le jeton d’actualisation, que si offline_access est demandée.',
      ],
    },

    risks: {
      heading: 'Les risques à connaître',
      intro: 'Ces points sont tirés de la documentation Microsoft Learn listée dans les sources.',
      adviceLabel: 'Que faire :',
      items: [
        ['Omettre PKCE', 'PKCE est obligatoire pour les applications monopages qui utilisent le flux de code, et recommandé pour tous les types d’applications, publics et confidentiels. Sans lui, un code d’autorisation intercepté pourrait être échangé par quelqu’un d’autre.', 'Envoyez toujours code_challenge et code_challenge_method=S256, et présentez le code_verifier à /token.'],
        ['Mettre un secret dans un client public', 'Les clients publics, dont les applications natives et monopages, ne doivent utiliser ni secret ni certificat pour échanger le code : un client_secret ne peut pas être stocké de façon fiable sur un appareil ou dans une page web. La plateforme refuse d’ailleurs les informations d’identification du client en présence d’un en-tête Origin.', 'Réservez le secret ou le certificat aux applications web et API côté serveur ; préférez le certificat pour une meilleure sécurité.'],
        ['Ne pas vérifier state', 'La valeur state renvoyée doit être identique à celle envoyée. Une valeur aléatoire et unique sert à prévenir les attaques par falsification de requête intersites (CSRF).', 'Générez un state aléatoire, comparez-le au retour et abandonnez le flux s’il diffère. N’y mettez ni URL ni donnée sensible : utilisez un identifiant qui renvoie à des données stockées dans le navigateur.'],
        ['Un URI de redirection mal enregistré', 'Le serveur n’envoie des jetons qu’à un URI ajouté à l’inscription ; sinon, vous obtenez par exemple AADSTS50011. Pour une application monopage, l’URI doit être de type spa : sans cela, l’échange de jetons entre origines échoue avec invalid_request.', 'Enregistrez l’URI exact, sous la bonne plateforme, et utilisez des inscriptions distinctes pour le développement et la production, afin de ne pas exposer d’URI de développement.'],
        ['Un code expiré ou un code_verifier incorrect', 'Le code d’autorisation est de courte durée (environ 1 minute). Un code ou un code_verifier invalide ou expiré renvoie invalid_grant.', 'Relancez une demande à /authorize et vérifiez que le code_verifier est bien celui de cette demande.'],
        ['Des jetons d’actualisation de durée limitée', 'Pour une application monopage, le jeton d’actualisation expire après 24 heures et il faut refaire un flux de code interactif. Sans cookies tiers (Safari, notamment), l’actualisation silencieuse dans un iframe ne fonctionne pas : il faut un cadre de niveau supérieur ou une fenêtre contextuelle. Les jetons d’actualisation sont des données sensibles.', 'Prévoyez de gérer interaction_required et l’expiration. Remplacez l’ancien jeton d’actualisation par le nouveau. Utilisez MSAL.js 2.0 ou plus récent, qui gère ces cas.'],
      ],
    },

    simulation: {
      heading: 'Déroulez le flux Authorization Code + PKCE, étape par étape',
      intro: 'Réglez les options, puis cliquez sur les boutons dans l’ordre. Le code_verifier, le code_challenge, le state et le nonce sont générés, et le code_challenge calculé (SHA-256), pour de vrai dans votre navigateur. Le reste est simulé.',
      noticeLead: 'Simulation, pas le comportement du produit.',
      notice: 'Cet exercice ne se connecte à aucun tenant, ne demande aucun jeton à Microsoft Entra et n’a besoin d’aucune inscription d’application. Seules les valeurs PKCE sont réellement calculées. Le code d’autorisation, les identifiants, les noms et les jetons sont inventés : les jetons affichés ne sont pas signés (alg : none) et ne valent rien. Les réponses d’erreur sont simplifiées. Le simulateur montre la forme des échanges, pas leurs valeurs.',
      factors: {
        client: { label: 'Type de client', options: { spa: 'Application monopage (client public, URI de redirection de type spa)', web: 'Application web côté serveur (client confidentiel, avec secret)' } },
        callback: { label: 'Retour à l’URI de redirection', options: { ok: 'L’utilisateur s’authentifie et consent', denied: 'L’utilisateur refuse le consentement', state: 'Le paramètre state a été altéré (CSRF)' } },
        verifier: { label: 'code_verifier présenté à /token', options: { correct: 'Celui généré à l’étape 1', wrong: 'Un autre code_verifier (code intercepté)' } },
        offline: { label: 'Portée offline_access', options: { yes: 'Demandée (jeton d’actualisation)', no: 'Non demandée' } },
      },
      ui: {
        request: 'Requête', response: 'Réponse', redirect: 'Retour du navigateur vers l’URI de redirection',
        pkce: 'Valeurs PKCE (calculées dans votre navigateur)', clientChecks: 'Contrôles du client',
        serverChecks: 'Contrôle PKCE (côté serveur d’autorisation)', apiChecks: 'Contrôles de l’API',
        claimsId: 'Revendications du jeton d’ID (décodées)', claimsAccess: 'Revendications du jeton d’accès (décodées)',
        raw: 'Jeton brut (JWT), non signé', ok: 'Succès', error: 'Erreur', reset: 'Recommencer',
        stepsLabel: 'Étapes du flux', log: 'Journal du flux',
        start: 'Cliquez sur la première étape pour commencer.',
        next: 'Étape suivante : {step}.',
        doneOk: 'Flux terminé : l’application a obtenu des jetons et appelé l’API au nom de l’utilisateur.',
        doneRejected: 'Flux interrompu : les jetons ne sont pas émis. Changez d’option ou recommencez.',
      },
      checks: {
        stateOk: 'state = {state} : identique à celui de la demande',
        stateBad: 'state = {got} : différent de celui de la demande ({sent})',
        discard: 'L’application abandonne le flux et n’échange pas le code.',
        stored: 'code_challenge reçu à l’étape 2          ',
        computed: 'SHA-256(code_verifier reçu), en base64url ',
        match: 'les valeurs correspondent',
        mismatch: 'les valeurs ne correspondent pas',
        invalidGrant: 'Le code d’autorisation ou le code_verifier PKCE est invalide ou a expiré. (Description issue de la documentation ; le message réel contient un code AADSTS.)',
        signature: 'signature : non vérifiée dans la simulation (jeton non signé) ; une vraie API la vérifie avec les clés publiques de Microsoft Entra',
        audOk: 'aud = {aud} : correspond à l’API',
        scopeOk: 'scp = {scp} : portée attendue',
      },
      steps: {
        pkce: {
          button: 'Préparer PKCE', title: 'Génération du code_verifier et du code_challenge',
          what: 'L’application génère un code_verifier aléatoire (ici 43 caractères) et calcule le code_challenge avec la méthode S256 : le hachage SHA-256 du code_verifier, encodé en base64url (RFC 7636). Ces valeurs sont calculées pour de vrai dans votre navigateur ; chaque nouvelle exécution en produit de nouvelles.',
          note: 'Le code_verifier reste dans l’application. Seul le code_challenge est envoyé à /authorize ; il est impossible de retrouver le code_verifier à partir de lui.',
        },
        authorize: {
          button: 'Rediriger vers /authorize', title: 'Demande d’autorisation (/authorize)',
          what: 'L’application redirige l’utilisateur vers le point de terminaison /authorize. La requête porte le code_challenge, le state (une valeur aléatoire pour prévenir le CSRF) et un nonce. La plateforme demande à l’utilisateur de s’authentifier, puis de consentir aux portées demandées : cette partie est simulée.',
          note: 'Les portées d’une demande à /authorize peuvent couvrir plusieurs ressources ; à l’échange du code, elles doivent venir d’une seule ressource.',
        },
        callback: {
          button: 'Recevoir le code', title: 'Retour à l’URI de redirection',
          whatOk: 'Microsoft Entra renvoie l’utilisateur à l’URI de redirection avec le code d’autorisation et le state. Le code est de courte durée (environ 1 minute en général). L’application vérifie que le state reçu est identique à celui qu’elle a envoyé.',
          whatDenied: 'L’utilisateur refuse le consentement : l’erreur access_denied est renvoyée à l’URI de redirection, sans code. L’application peut indiquer à l’utilisateur qu’elle ne peut pas continuer sans son consentement.',
          whatState: 'Le state reçu n’est pas celui qui a été envoyé : la réponse ne correspond pas à la demande de l’application (par exemple, une réponse injectée). L’application doit abandonner le flux sans échanger le code.',
        },
        token: {
          button: 'Échanger le code (/token)', title: 'Échange du code contre des jetons (/token)',
          whatSpa: 'L’application monopage envoie le code, le même redirect_uri et le code_verifier, sans secret ni certificat (un client public n’en utilise pas). Le serveur d’autorisation vérifie le code_verifier par rapport au code_challenge reçu à l’étape 2, puis émet les jetons. Le jeton d’ID n’est présent que parce que la portée openid a été demandée.',
          whatWeb: 'L’application web côté serveur envoie le code, le même redirect_uri et le code_verifier, avec son secret (client_secret) : c’est un client confidentiel. Le serveur d’autorisation vérifie le code_verifier par rapport au code_challenge reçu à l’étape 2, puis émet les jetons. Le jeton d’ID n’est présent que parce que la portée openid a été demandée.',
          whatWrong: 'Quelqu’un qui a intercepté le code ne connaît pas le code_verifier : il en présente un autre. Le serveur d’autorisation compare le code_challenge reçu à l’étape 2 au hachage du code_verifier reçu ; ils diffèrent, donc la requête échoue avec invalid_grant et aucun jeton n’est émis.',
          note: 'azpacr vaut 0 pour un client public et 1 quand le client s’authentifie avec un secret. Si vous n’aviez pas demandé offline_access, la réponse ne contiendrait pas de jeton d’actualisation.',
        },
        api: {
          button: 'Appeler l’API', title: 'Appel de l’API avec le jeton d’accès',
          what: 'L’application place le jeton d’accès dans l’en-tête Authorization (Bearer). L’API le valide avant de l’utiliser, notamment son audience (aud) et sa portée (scp), puis répond.',
        },
        refresh: {
          button: 'Actualiser le jeton', title: 'Jeton d’actualisation (refresh_token)',
          whatSpa: 'Le jeton d’accès est de courte durée. L’application envoie un POST à /token avec grant_type=refresh_token, sans secret (client public). Elle remplace l’ancien jeton d’actualisation par celui de la réponse.',
          whatWeb: 'Le jeton d’accès est de courte durée. L’application envoie un POST à /token avec grant_type=refresh_token et son secret (client confidentiel). Elle remplace l’ancien jeton d’actualisation par celui de la réponse.',
          note: 'Pour un URI de redirection de type spa, le jeton d’actualisation expire après 24 heures, et les jetons obtenus avec lui conservent cette échéance : l’application doit refaire un flux de code interactif toutes les 24 heures. Pour les applications web et natives, la durée de vie n’est pas spécifiée, mais le jeton peut expirer, être révoqué ou manquer de privilèges : il faut gérer ces erreurs.',
        },
      },
    },

    action: {
      heading: 'Votre plan d’action',
      intro: 'Six étapes pour mettre en place le flux de code d’autorisation avec PKCE en limitant les risques. Cochez-les au fur et à mesure ; votre progression est enregistrée localement dans ce navigateur lorsque c’est possible.',
      progress: '{done} / {total} étapes cochées',
      note: 'Adaptez ces étapes à votre architecture et validez-les avec la documentation Microsoft Learn à jour avant tout déploiement en production.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'Application web classique, dont la logique s’exécute surtout côté serveur (Node.js, ASP.NET, Python, Java, PHP, Ruby, Blazor Server…) : plateforme **Web**, client confidentiel.',
            'Application monopage, dont l’interface s’exécute dans le navigateur (JavaScript, Angular, React, Blazor WebAssembly, Vue.js) : plateforme **Single-page application**, client public ; PKCE est obligatoire.',
            'Application qui s’exécute nativement sur un appareil mobile ou un poste de bureau : plateforme **Mobile and desktop applications** (ou **iOS / macOS** ou **Android**), client public.',
          ],
          links: [
            ['identity-platform/reply-url', 'Bonnes pratiques et limites des URI de redirection'],
            ['identity-platform/authentication-flows-app-scenarios', 'Types d’applications et flux d’authentification'],
          ],
        },
        {
          steps: [
            'Dans le centre d’administration Microsoft Entra, allez dans **App registrations** et sélectionnez votre application.',
            'Sous **Manage**, ouvrez **Authentication**, onglet **Redirect URI configuration**, puis **Add Redirect URI**.',
            'Choisissez la plateforme (**Web**, **Single-page application**, **iOS / macOS**, **Android** ou **Mobile and desktop applications**). Pour Web et Single-page application, saisissez l’URI, par exemple `https://contoso.com/auth-response` ; pour mobile et bureau, choisissez parmi les URI générés.',
            'Sélectionnez **Configure**.',
            'Pour une application monopage, l’URI doit être de type `spa`, ce qui active CORS. Si l’échange du code échoue sur une erreur CORS, mettez le type de l’URI à jour (éditeur de manifeste).',
            'L’URI doit correspondre exactement à celui de la demande d’autorisation, sinon vous obtenez par exemple AADSTS50011. Utilisez des inscriptions distinctes pour le développement et la production.',
          ],
          links: [
            ['identity-platform/how-to-add-redirect-uri', 'Ajouter un URI de redirection à votre application'],
            ['identity-platform/reply-url', 'Bonnes pratiques et limites des URI de redirection'],
          ],
        },
        {
          steps: [
            'MSAL.js 2.0 ou plus récent implémente le flux de code d’autorisation pour les applications monopages, et c’est la seule bibliothèque MSAL qui prend en charge les applications monopages.',
            'Si votre application monopage utilise encore le flux implicite (MSAL.js 1.x), suivez le guide de migration vers le flux de code d’autorisation.',
            'Pour les autres types d’applications, utilisez la bibliothèque MSAL de votre plateforme : elle construit les requêtes à votre place.',
          ],
          links: [
            ['identity-platform/reference-v2-libraries', 'Bibliothèques d’authentification de la plateforme d’identité Microsoft'],
            ['identity-platform/migrate-spa-implicit-to-auth-code', 'Migrer une application monopage du flux implicite vers le flux de code'],
            ['identity-platform/reference-third-party-cookies-spas', 'Gérer le blocage des cookies tiers'],
          ],
        },
        {
          steps: [
            'Générez un `code_verifier` aléatoire. L’exemple de Microsoft en compte 43 caractères.',
            'Calculez le `code_challenge` avec la méthode `S256` (SHA-256 du `code_verifier` encodé en base64url, RFC 7636) et envoyez `code_challenge` et `code_challenge_method=S256` à `/authorize`.',
            'Générez un `state` aléatoire et unique. N’y mettez ni URL ni donnée sensible : utilisez un identifiant qui renvoie à des données stockées dans le navigateur (`localStorage` ou `sessionStorage`).',
            'Au retour à l’URI de redirection, comparez le `state` reçu à celui que vous avez envoyé, et abandonnez le flux s’il diffère.',
            'Conservez le `code_verifier` : vous le présenterez à `/token`.',
          ],
          links: [['identity-platform/v2-oauth2-auth-code-flow', 'Flux de code d’autorisation OAuth 2.0']],
        },
        {
          steps: [
            'Envoyez un POST à `/{tenant}/oauth2/v2.0/token` avec `client_id`, `scope`, `code`, `redirect_uri` (le même que dans la demande), `grant_type=authorization_code` et `code_verifier`.',
            'Client public (application monopage ou native) : n’ajoutez ni secret ni certificat.',
            'Application web côté serveur : ajoutez `client_secret` (encodé pour une URL) ou, de préférence, un certificat avec `client_assertion_type` et `client_assertion`.',
            'Les portées doivent toutes venir d’une seule ressource, avec les portées OIDC (`profile`, `openid`, `email`).',
            'Si vous recevez `invalid_grant`, lancez une nouvelle demande à `/authorize` et vérifiez que le `code_verifier` est bien celui de cette demande.',
          ],
          note: 'Le code d’autorisation est de courte durée : en général, il expire après environ 1 minute.',
          links: [
            ['identity-platform/v2-oauth2-auth-code-flow', 'Flux de code d’autorisation OAuth 2.0'],
            ['identity-platform/certificate-credentials', 'Informations d’identification par certificat'],
          ],
        },
        {
          steps: [
            'Pour actualiser, envoyez un POST à `/token` avec `grant_type=refresh_token`, `refresh_token`, `client_id` et `scope` (équivalente à la demande d’origine ou un sous-ensemble). Ajoutez `client_secret` seulement pour une application web.',
            'Remplacez l’ancien jeton d’actualisation par le nouveau : l’ancien n’est pas révoqué quand on l’utilise.',
            'Application monopage (URI de type `spa`) : le jeton d’actualisation expire après 24 heures, et il faut refaire un flux de code interactif. L’actualisation silencieuse dans un iframe exige les cookies tiers ; sinon, utilisez un cadre de niveau supérieur ou une fenêtre contextuelle.',
            'Gérez les erreurs : `interaction_required`, relancez `/authorize` avec les mêmes portées ; `consent_required`, renvoyez l’utilisateur à `/authorize` avec la bonne portée ; `temporarily_unavailable`, réessayez après un court délai.',
          ],
          links: [
            ['identity-platform/v2-oauth2-auth-code-flow', 'Flux de code d’autorisation OAuth 2.0'],
            ['identity-platform/reference-third-party-cookies-spas', 'Gérer le blocage des cookies tiers'],
          ],
        },
      ],
      items: [
        ['Identifiez le type d’application', 'Application monopage, application web côté serveur, ou application de bureau ou mobile : de ce choix dépendent le type de client (public ou confidentiel), la plateforme de l’URI de redirection et l’usage d’un secret.'],
        ['Enregistrez l’URI de redirection', 'Ajoutez l’URI exact dans l’inscription d’application, sous la bonne plateforme (Web, Application monopage de type spa, ou Applications mobiles et de bureau). Utilisez des inscriptions distinctes pour le développement et la production.'],
        ['Utilisez une bibliothèque prise en charge', 'MSAL.js 2.0 ou plus récent implémente le flux de code d’autorisation pour les applications monopages. Les autres plateformes ont leur propre bibliothèque MSAL ; évitez de fabriquer les requêtes à la main.'],
        ['Générez et vérifiez PKCE et state', 'Générez un code_verifier aléatoire, calculez le code_challenge avec S256 et envoyez-le à /authorize. Générez un state aléatoire et unique, comparez-le au retour et abandonnez le flux s’il diffère.'],
        ['Échangez le code avec les bonnes informations d’identification', 'Un client public (monopage, natif) n’utilise ni secret ni certificat. Une application web côté serveur utilise un secret ou, de préférence, un certificat, et ne les expose jamais au navigateur.'],
        ['Gérez l’actualisation et les erreurs', 'Remplacez l’ancien jeton d’actualisation par le nouveau, prévoyez l’expiration (24 heures pour les applications monopages) et gérez interaction_required en relançant un flux interactif à /authorize.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'Cette page est un contenu indépendant, non officiel. En cas de divergence, la documentation Microsoft Learn fait foi.',
    },
  },

  en: {
    brandTitle: 'OAuth 2.0 and Authorization Code + PKCE',
    brandSub: 'Microsoft Entra ID · notes',
    kicker: 'Microsoft Entra ID · OAuth 2.0 and OpenID Connect',
    title: 'OAuth 2.0 and Authorization Code + PKCE, decoded',
    lede: 'The authorization code flow with PKCE is the one for single-page, web, desktop, and mobile apps that sign users in. See how the code, the code_verifier, and the tokens work, then walk through the flow step by step, with a real PKCE computation in your browser, with no app and no tenant.',
    asOf: 'Based on Microsoft Learn documentation reviewed on December 22, 2026.',

    overview: {
      heading: 'The essentials',
      cards: [
        ['What it is', 'The authorization code flow lets a client application obtain authorized access to protected resources, such as web APIs. It requires a user-agent that supports redirection from the Microsoft identity platform back to the app: a web browser, or a desktop or mobile app. Paired with PKCE (Proof Key for Code Exchange) and OpenID Connect, it gets access tokens and ID tokens.'],
        ['What it is not', 'It isn’t a flow without a user: for an app acting as itself, such as a daemon, use the client credentials flow. It isn’t the implicit flow either, which Microsoft no longer recommends for single-page apps. And Microsoft recommends using a supported library, such as MSAL, rather than building the HTTP requests yourself.'],
        ['Where to find it', 'In the Microsoft Entra admin center: Entra ID > App registrations > your application. There you register the redirect URI under the right platform (Web, Single-page application, or Mobile and desktop applications), and find the Application (client) ID and the /authorize and /token endpoints.'],
        ['Why PKCE', 'PKCE is required for single-page apps on the Microsoft identity platform, and recommended for every other application type, public or confidential. It secures the authorization code grant: a code alone isn’t enough to get tokens if you can’t present the matching code_verifier.'],
      ],
    },

    how: {
      heading: 'How it works',
      intro: 'The flow has two calls to Microsoft Entra: /authorize, where the user signs in and consents, then /token, where the app redeems the code for tokens. PKCE ties the two together. Select a step.',
      steps: [
        ['Prepare PKCE', 'The app generates a random code_verifier, then derives a code_challenge from it (with the S256 method, the SHA-256 hash of the code_verifier, base64url-encoded, per RFC 7636). The code_verifier stays in the app; only the code_challenge is sent.'],
        ['Authorization request', 'The app redirects the user to the /authorize endpoint with client_id, response_type=code, redirect_uri, scope, state, code_challenge, and code_challenge_method. The user enters their credentials, and the platform makes sure the user has consented to the requested permissions.'],
        ['Return with the code', 'After authentication and consent, Microsoft Entra sends the user back to the redirect URI with the authorization code and the state parameter. The code is short-lived: it typically expires after about 1 minute. The app checks that the state it receives is identical to the one it sent.'],
        ['Redeem the code', 'The app sends a POST to /token with the code, the same redirect_uri, grant_type=authorization_code, and the code_verifier. Confidential web clients add their secret (or a certificate); public clients don’t use one. The response contains the access token, the ID token (if the openid scope was requested), and the refresh token (if offline_access was requested).'],
        ['Use and refresh', 'The app presents the access token to the API in the Authorization header. Access tokens are short-lived: when one expires, the app sends a POST to /token with grant_type=refresh_token and the refresh token, and replaces the old refresh token with the one it receives.'],
      ],
      anatomy: [
        ['Two endpoints', [
          ['/authorize', 'the app sends the user there (through the browser) to sign in and consent; the response is the authorization code, sent back to the redirect URI.'],
          ['/token', 'the app makes a POST there to redeem the code (or the refresh token) for tokens.'],
        ]],
        ['App and client types', [
          ['Single-page app', 'public client: no secret; PKCE required; redirect URI of type spa.'],
          ['Desktop or mobile app', 'public client: no secret or certificate when redeeming the code.'],
          ['Server-based web app', 'confidential client: secret or certificate (the certificate is recommended for best security).'],
        ]],
        ['PKCE at a glance', [
          ['code_verifier', 'a random string the app generates and keeps; it’s presented to /token.'],
          ['code_challenge', 'derived from the code_verifier; sent to /authorize.'],
          ['code_challenge_method', 'S256 (recommended); the platform also supports plain.'],
        ]],
        ['Tokens you get', [
          ['Access token', 'presented to the API; short-lived.'],
          ['ID token', 'returned only if the openid scope was requested.'],
          ['Refresh token', 'returned only if the offline_access scope was requested.'],
        ]],
      ],
      rulesHeading: 'Four rules to remember',
      rules: [
        'The code_verifier presented to /token must be the one used to obtain the code: otherwise the redemption fails with invalid_grant.',
        'The redirect_uri presented to /token must be identical to the one in the authorization request, and exactly match a registered URI.',
        'When redeeming, the scopes must all come from a single resource (along with the OIDC scopes openid, profile, and email).',
        'The ID token is returned only if openid is requested; the refresh token only if offline_access is requested.',
      ],
    },

    risks: {
      heading: 'Risks to know',
      intro: 'These points come from the Microsoft Learn documentation listed under Sources.',
      adviceLabel: 'What to do:',
      items: [
        ['Leaving PKCE out', 'PKCE is required for single-page apps that use the code flow, and recommended for all application types, public and confidential. Without it, an intercepted authorization code could be redeemed by someone else.', 'Always send code_challenge and code_challenge_method=S256, and present the code_verifier to /token.'],
        ['Putting a secret in a public client', 'Public clients, including native and single-page apps, must not use secrets or certificates when redeeming the code: a client_secret can’t be reliably stored on a device or in a web page. The platform also rejects client credentials when an Origin header is present.', 'Keep the secret or certificate for server-side web apps and APIs; prefer the certificate for best security.'],
        ['Not checking state', 'The returned state value must be identical to the one sent. A random, unique value helps prevent cross-site request forgery (CSRF) attacks.', 'Generate a random state, compare it on return, and abandon the flow if it differs. Don’t put URLs or sensitive data in it: use an identifier that points to data kept in browser storage.'],
        ['A misregistered redirect URI', 'The server only sends tokens to a URI added to the registration; otherwise you get, for example, AADSTS50011. For a single-page app, the URI must be of type spa: otherwise cross-origin token redemption fails with invalid_request.', 'Register the exact URI, under the right platform, and use separate registrations for development and production so you don’t expose development URIs.'],
        ['An expired code or a wrong code_verifier', 'The authorization code is short-lived (about 1 minute). An invalid or expired code or code_verifier returns invalid_grant.', 'Start a new request to /authorize and check that the code_verifier is the one for that request.'],
        ['Refresh tokens with a limited lifetime', 'For a single-page app, the refresh token expires after 24 hours and you must re-run an interactive code flow. Without third-party cookies (Safari, for example), silent refresh in an iframe doesn’t work: you need a top-level frame or a pop-up. Refresh tokens are sensitive data.', 'Plan for interaction_required and expiration. Replace the old refresh token with the new one. Use MSAL.js 2.0 or later, which handles these cases.'],
      ],
    },

    simulation: {
      heading: 'Walk through the Authorization Code + PKCE flow, step by step',
      intro: 'Set the options, then click the buttons in order. The code_verifier, code_challenge, state, and nonce are generated, and the code_challenge computed (SHA-256), for real in your browser. The rest is simulated.',
      noticeLead: 'Simulation, not product behavior.',
      notice: 'This exercise doesn’t connect to any tenant, doesn’t request any token from Microsoft Entra, and needs no app registration. Only the PKCE values are actually computed. The authorization code, identifiers, names, and tokens are invented: the tokens shown are unsigned (alg: none) and worthless. Error responses are simplified. The simulator shows the shape of the exchanges, not their values.',
      factors: {
        client: { label: 'Client type', options: { spa: 'Single-page app (public client, redirect URI of type spa)', web: 'Server-based web app (confidential client, with a secret)' } },
        callback: { label: 'Return to the redirect URI', options: { ok: 'The user signs in and consents', denied: 'The user denies consent', state: 'The state parameter was tampered with (CSRF)' } },
        verifier: { label: 'code_verifier presented to /token', options: { correct: 'The one generated in step 1', wrong: 'A different code_verifier (intercepted code)' } },
        offline: { label: 'offline_access scope', options: { yes: 'Requested (refresh token)', no: 'Not requested' } },
      },
      ui: {
        request: 'Request', response: 'Response', redirect: 'Browser returns to the redirect URI',
        pkce: 'PKCE values (computed in your browser)', clientChecks: 'Client checks',
        serverChecks: 'PKCE check (authorization server side)', apiChecks: 'API checks',
        claimsId: 'ID token claims (decoded)', claimsAccess: 'Access token claims (decoded)',
        raw: 'Raw token (JWT), unsigned', ok: 'Success', error: 'Error', reset: 'Start over',
        stepsLabel: 'Flow steps', log: 'Flow log',
        start: 'Click the first step to begin.',
        next: 'Next step: {step}.',
        doneOk: 'Flow complete: the app obtained tokens and called the API on the user’s behalf.',
        doneRejected: 'Flow stopped: no tokens are issued. Change an option or start over.',
      },
      checks: {
        stateOk: 'state = {state}: identical to the one in the request',
        stateBad: 'state = {got}: different from the one in the request ({sent})',
        discard: 'The app abandons the flow and doesn’t redeem the code.',
        stored: 'code_challenge received in step 2         ',
        computed: 'SHA-256(received code_verifier), base64url',
        match: 'the values match',
        mismatch: 'the values don’t match',
        invalidGrant: 'The authorization code or PKCE code verifier is invalid or has expired. (Description from the documentation; the real message contains an AADSTS code.)',
        signature: 'signature: not verified in the simulation (unsigned token); a real API verifies it with Microsoft Entra’s public keys',
        audOk: 'aud = {aud}: matches the API',
        scopeOk: 'scp = {scp}: expected scope',
      },
      steps: {
        pkce: {
          button: 'Prepare PKCE', title: 'Generating the code_verifier and code_challenge',
          what: 'The app generates a random code_verifier (here 43 characters) and computes the code_challenge with the S256 method: the SHA-256 hash of the code_verifier, base64url-encoded (RFC 7636). These values are actually computed in your browser; every new run produces new ones.',
          note: 'The code_verifier stays in the app. Only the code_challenge is sent to /authorize; the code_verifier can’t be recovered from it.',
        },
        authorize: {
          button: 'Redirect to /authorize', title: 'Authorization request (/authorize)',
          what: 'The app redirects the user to the /authorize endpoint. The request carries the code_challenge, the state (a random value to prevent CSRF), and a nonce. The platform asks the user to sign in, then to consent to the requested scopes: that part is simulated.',
          note: 'The scopes in a request to /authorize can span several resources; when redeeming the code, they must come from a single resource.',
        },
        callback: {
          button: 'Receive the code', title: 'Return to the redirect URI',
          whatOk: 'Microsoft Entra sends the user back to the redirect URI with the authorization code and the state. The code is short-lived (typically about 1 minute). The app checks that the state it receives is identical to the one it sent.',
          whatDenied: 'The user denies consent: the access_denied error is returned to the redirect URI, with no code. The app can tell the user it can’t continue without their consent.',
          whatState: 'The state received isn’t the one that was sent: the response doesn’t match the app’s request (for example, an injected response). The app must abandon the flow without redeeming the code.',
        },
        token: {
          button: 'Redeem the code (/token)', title: 'Redeeming the code for tokens (/token)',
          whatSpa: 'The single-page app sends the code, the same redirect_uri, and the code_verifier, with no secret or certificate (a public client doesn’t use one). The authorization server checks the code_verifier against the code_challenge received in step 2, then issues the tokens. The ID token is present only because the openid scope was requested.',
          whatWeb: 'The server-based web app sends the code, the same redirect_uri, and the code_verifier, with its secret (client_secret): it’s a confidential client. The authorization server checks the code_verifier against the code_challenge received in step 2, then issues the tokens. The ID token is present only because the openid scope was requested.',
          whatWrong: 'Someone who intercepted the code doesn’t know the code_verifier: they present a different one. The authorization server compares the code_challenge received in step 2 with the hash of the code_verifier it received; they differ, so the request fails with invalid_grant and no token is issued.',
          note: 'azpacr is 0 for a public client and 1 when the client authenticates with a secret. If you hadn’t requested offline_access, the response wouldn’t contain a refresh token.',
        },
        api: {
          button: 'Call the API', title: 'Calling the API with the access token',
          what: 'The app sets the access token in the Authorization header (Bearer). The API validates it before using it, notably its audience (aud) and scope (scp), then responds.',
        },
        refresh: {
          button: 'Refresh the token', title: 'Refresh token (refresh_token)',
          whatSpa: 'The access token is short-lived. The app sends a POST to /token with grant_type=refresh_token, with no secret (public client). It replaces the old refresh token with the one in the response.',
          whatWeb: 'The access token is short-lived. The app sends a POST to /token with grant_type=refresh_token and its secret (confidential client). It replaces the old refresh token with the one in the response.',
          note: 'For a redirect URI of type spa, the refresh token expires after 24 hours, and tokens obtained with it carry over that expiration: the app must re-run an interactive code flow every 24 hours. For web and native apps, the lifetime isn’t specified, but the token can expire, be revoked, or lack privileges: handle those errors.',
        },
      },
    },

    action: {
      heading: 'Your action plan',
      intro: 'Six steps to set up the authorization code flow with PKCE while limiting risk. Check them off as you go; your progress is saved locally in this browser when possible.',
      progress: '{done} / {total} steps checked',
      note: 'Adapt these steps to your architecture, and validate them against the current Microsoft Learn documentation before any production rollout.',
      // Same order as `items`: what the "How to" box shows for each action.
      details: [
        {
          steps: [
            'Traditional web app, with most of its logic on the server (Node.js, ASP.NET, Python, Java, PHP, Ruby, Blazor Server…): **Web** platform, confidential client.',
            'Single-page app, with its user interface running in the browser (JavaScript, Angular, React, Blazor WebAssembly, Vue.js): **Single-page application** platform, public client; PKCE is required.',
            'App that runs natively on a mobile device or desktop machine: **Mobile and desktop applications** platform (or **iOS / macOS** or **Android**), public client.',
          ],
          links: [
            ['identity-platform/reply-url', 'Redirect URI (reply URL) best practices and limitations'],
            ['identity-platform/authentication-flows-app-scenarios', 'App types and authentication flows'],
          ],
        },
        {
          steps: [
            'In the Microsoft Entra admin center, go to **App registrations** and select your application.',
            'Under **Manage**, open **Authentication**, the **Redirect URI configuration** tab, then **Add Redirect URI**.',
            'Choose the platform (**Web**, **Single-page application**, **iOS / macOS**, **Android**, or **Mobile and desktop applications**). For Web and Single-page application, enter the URI, for example `https://contoso.com/auth-response`; for mobile and desktop, select from the generated URIs.',
            'Select **Configure**.',
            'For a single-page app, the URI must be of type `spa`, which enables CORS. If code redemption fails with a CORS error, update the URI’s type (manifest editor).',
            'The URI must exactly match the one in the authorization request, otherwise you get, for example, AADSTS50011. Use separate registrations for development and production.',
          ],
          links: [
            ['identity-platform/how-to-add-redirect-uri', 'How to add a redirect URI to your application'],
            ['identity-platform/reply-url', 'Redirect URI (reply URL) best practices and limitations'],
          ],
        },
        {
          steps: [
            'MSAL.js 2.0 or later implements the authorization code flow for single-page apps, and it’s the only MSAL library that supports single-page apps.',
            'If your single-page app still uses the implicit flow (MSAL.js 1.x), follow the migration guide to the authorization code flow.',
            'For other app types, use your platform’s MSAL library: it builds the requests for you.',
          ],
          links: [
            ['identity-platform/reference-v2-libraries', 'Microsoft identity platform authentication libraries'],
            ['identity-platform/migrate-spa-implicit-to-auth-code', 'Migrate a single-page app from the implicit flow to the code flow'],
            ['identity-platform/reference-third-party-cookies-spas', 'Handle third-party cookie blocking'],
          ],
        },
        {
          steps: [
            'Generate a random `code_verifier`. Microsoft’s example is 43 characters long.',
            'Compute the `code_challenge` with the `S256` method (SHA-256 of the `code_verifier`, base64url-encoded, RFC 7636) and send `code_challenge` and `code_challenge_method=S256` to `/authorize`.',
            'Generate a random, unique `state`. Don’t put URLs or sensitive data in it: use an identifier that points to data kept in browser storage (`localStorage` or `sessionStorage`).',
            'When the browser returns to the redirect URI, compare the received `state` with the one you sent, and abandon the flow if it differs.',
            'Keep the `code_verifier`: you’ll present it to `/token`.',
          ],
          links: [['identity-platform/v2-oauth2-auth-code-flow', 'OAuth 2.0 authorization code flow']],
        },
        {
          steps: [
            'Send a POST to `/{tenant}/oauth2/v2.0/token` with `client_id`, `scope`, `code`, `redirect_uri` (the same as in the request), `grant_type=authorization_code`, and `code_verifier`.',
            'Public client (single-page or native app): add no secret or certificate.',
            'Server-based web app: add `client_secret` (URL-encoded) or, preferably, a certificate with `client_assertion_type` and `client_assertion`.',
            'The scopes must all come from a single resource, along with the OIDC scopes (`profile`, `openid`, `email`).',
            'If you get `invalid_grant`, start a new request to `/authorize` and check that the `code_verifier` is the one for that request.',
          ],
          note: 'The authorization code is short-lived: it typically expires after about 1 minute.',
          links: [
            ['identity-platform/v2-oauth2-auth-code-flow', 'OAuth 2.0 authorization code flow'],
            ['identity-platform/certificate-credentials', 'Certificate credentials'],
          ],
        },
        {
          steps: [
            'To refresh, send a POST to `/token` with `grant_type=refresh_token`, `refresh_token`, `client_id`, and `scope` (equivalent to the original request or a subset). Add `client_secret` only for a web app.',
            'Replace the old refresh token with the new one: the old one isn’t revoked when it’s used.',
            'Single-page app (URI of type `spa`): the refresh token expires after 24 hours, and you must re-run an interactive code flow. Silent refresh in an iframe needs third-party cookies; otherwise use a top-level frame or a pop-up.',
            'Handle errors: `interaction_required`, retry `/authorize` with the same scopes; `consent_required`, send the user back to `/authorize` with the right scope; `temporarily_unavailable`, retry after a short delay.',
          ],
          links: [
            ['identity-platform/v2-oauth2-auth-code-flow', 'OAuth 2.0 authorization code flow'],
            ['identity-platform/reference-third-party-cookies-spas', 'Handle third-party cookie blocking'],
          ],
        },
      ],
      items: [
        ['Identify the application type', 'Single-page app, server-based web app, or desktop or mobile app: this choice determines the client type (public or confidential), the redirect URI platform, and whether a secret is used.'],
        ['Register the redirect URI', 'Add the exact URI in the app registration, under the right platform (Web, Single-page application of type spa, or Mobile and desktop applications). Use separate registrations for development and production.'],
        ['Use a supported library', 'MSAL.js 2.0 or later implements the authorization code flow for single-page apps. Other platforms have their own MSAL library; avoid building the requests by hand.'],
        ['Generate and check PKCE and state', 'Generate a random code_verifier, compute the code_challenge with S256, and send it to /authorize. Generate a random, unique state, compare it on return, and abandon the flow if it differs.'],
        ['Redeem the code with the right credentials', 'A public client (single-page, native) uses no secret or certificate. A server-based web app uses a secret or, preferably, a certificate, and never exposes it to the browser.'],
        ['Handle refresh and errors', 'Replace the old refresh token with the new one, plan for expiration (24 hours for single-page apps), and handle interaction_required by re-running an interactive flow at /authorize.'],
      ],
    },

    sources: {
      heading: 'Sources',
      intro: 'This page is independent, unofficial content. If anything differs, the Microsoft Learn documentation is authoritative.',
    },
  },
};
