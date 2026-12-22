# Microsoft Security Notes

Un wiki statique bilingue (FR/EN) pour partager des décryptages sur Microsoft Entra ID, ID Governance, Global Secure Access et la sécurité des agents IA. Aucun backend, paquet ni outil de compilation.

## Structure

```text
index.html                 Page d'accueil
404.html                   Page d'erreur GitHub Pages
assets/                    CSS et JavaScript partagés
  site.js                  Thème, langue, simulation des étapes
  cards.js                 Pages de cartes (accueil, index d'un sujet)
  guide.js                 Pages guides : menu de sections, simulateur, plan d'action
entra-id/                  Index Microsoft Entra ID
  conditional-access/      Page guide
  oauth2-obo/            Page guide avec simulateur pas à pas (assets/simulator.js)
  oauth2-pkce/             Page guide avec simulateur pas à pas (assets/simulator.js)
id-governance/             Index ID Governance
  entitlement-management/  Page guide
global-secure-access/      Index Global Secure Access
  private-access/          Page guide
agents/                    Index Agents
  agent-identities/        Page guide
    index.html
    assets/content.js      Contenu FR/EN, règles du simulateur et sources
use-cases/                 Sous-site MkDocs Material (FR/EN) : la valeur des solutions
apps/                      Applications autonomes, une par dossier (secure-workforce-tenant/, e7-value-explorer/)
.github/workflows/         Déploiement GitHub Pages
```

Chaque sujet est un dossier avec une page d'index (ses cartes sont dans `assets/content.js`) et un sous-dossier par page guide. Les liens pointent explicitement vers `index.html` et les URL sont relatives : le site fonctionne sous `/security-learning/`, à la racine et en ouvrant les fichiers directement. Le dossier `use-cases/` fait exception : c'est un projet MkDocs qui n'existe en HTML qu'après `mkdocs build` ; voir son [README](./use-cases/README.md).

## Pages guides

Le menu en haut regroupe six sections : Vue d'ensemble, Comment ça marche, Risques, Simulation, Votre action et Sources. Le simulateur évalue des stratégies fictives définies dans `content.js` (conditions, exclusions, blocage, exigences) ; il est signalé comme une simulation et ne reproduit pas le comportement du produit. Chaque élément de « Votre plan d'action » ouvre une boîte « Comment faire » : elle est décrite par `action.details[i]` (même index que `action.items[i]`) avec `steps`, `links` (chemins relatifs à `learn.microsoft.com/{fr-fr|en-us}/entra/`) et, en option, `facts`/`factsTitle` et `note`. `` `code` `` et `**gras**` sont pris en charge dans les textes. Les affirmations sur le produit proviennent des pages Microsoft Learn listées dans les sources.

Une page peut remplacer le simulateur par le sien : si elle définit la fonction `buildCustomSimulation(c, copy)` dans un script chargé avant `guide.js`, le moteur l'appelle à la place du simulateur de décision. C'est le cas de `oauth2-obo/` et `oauth2-pkce/`, qui déroulent un flux OAuth 2.0 pas à pas avec des jetons fictifs non signés. Elles partagent le moteur `assets/flow.js` (boutons d'étapes, journal, jetons) ; chaque page n'écrit que ses étapes (`stepIds`, `outputFor`) et ses options. Dans `oauth2-pkce/`, seules les valeurs PKCE (`code_verifier`, `code_challenge`, `state`, `nonce`) sont réellement calculées dans le navigateur, avec un SHA-256 écrit à la main pour fonctionner aussi hors contexte sécurisé.

## Ajouter une page guide

1. Copie un dossier guide existant (par exemple `entra-id/conditional-access/`) dans le dossier du sujet et renomme-le.
2. Adapte `index.html` (`data-page`, titre, fil d'Ariane) et `assets/content.js` (textes FR/EN, règles du simulateur, sources).
3. Ajoute une carte dans `pageCards` de `assets/content.js` de l'index du sujet.

## Ajouter un sujet

1. Copie un dossier d'index existant (par exemple `entra-id/`, sans sa page guide) et renomme-le.
2. Adapte `index.html` (`data-page`, titre) et `assets/content.js` (`pageCopy`, `pageCards`).
3. Déclare le sujet dans `topics` de [common.js](./assets/common.js) et ajoute le dossier à l'étape **Stage static website** du [workflow](./.github/workflows/pages.yml).

## Ajouter une application

Une application est une page autonome (HTML, CSS et JavaScript dans un seul fichier, sans dépendance externe) affichée dans la section **Applications** de l'accueil.

1. Copie le fichier dans `apps/<id>/index.html` (le dossier `apps/` est déjà copié par le [workflow](./.github/workflows/pages.yml)).
2. Déclare l'application dans `apps` de [common.js](./assets/common.js) (`id`, `title`, `tags`, `fr`, `en`) et ajoute la même carte, en français, dans la liste statique de [index.html](./index.html).

## Tester localement

Ouvre [index.html](./index.html) dans un navigateur moderne. La carte **Use Cases** n'y fonctionne qu'après `mkdocs build` (voir le [README du dossier](./use-cases/README.md)) : elle pointe vers un site MkDocs généré par le workflow.

Pour tester en HTTP et sous un sous-chemin comme sur GitHub Pages, lance la commande suivante depuis le **dossier parent du dépôt** si Python 3 est installé, puis ouvre <http://localhost:8000/security-learning/> :

```shell
python -m http.server 8000 --bind 127.0.0.1
```

## Publier sur GitHub Pages

Dans **Settings → Pages → Build and deployment**, sélectionne **GitHub Actions** comme source. Le workflow se déclenche à chaque push sur `main` ou manuellement depuis **Actions**.
