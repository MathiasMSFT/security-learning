# Microsoft Security Notes

Un wiki statique bilingue (FR/EN) pour partager des décryptages sur Microsoft Entra ID, ID Governance, Global Secure Access et la sécurité des agents IA. Aucun backend, paquet ni outil de compilation.

## Structure

```text
index.html                 Page d'accueil
404.html                   Page d'erreur GitHub Pages
assets/                    CSS et JavaScript partagés (thème, langue, navigation)
entra-id/                  Sujet : Microsoft Entra ID
id-governance/             Sujet : ID Governance
global-secure-access/      Sujet : Global Secure Access
agents/                    Sujet : Agents
  index.html
  assets/content.js        Contenu FR/EN et sources Microsoft Learn du sujet
.github/workflows/         Déploiement GitHub Pages
```

Chaque sujet est un dossier autonome, avec son `index.html` et ses ressources dans `assets/`. Les URL sont relatives et fonctionnent sous `/security-learning/`.

## Ajouter un sujet

1. Copie un dossier existant et renomme-le.
2. Adapte `index.html` (`data-page`, titre, description) et `assets/content.js`.
3. Déclare le sujet dans `topics` de [common.js](./assets/common.js) et ajoute le dossier à l'étape **Stage static website** du [workflow](./.github/workflows/pages.yml).

## Tester localement

Ouvre [index.html](./index.html) dans un navigateur moderne. Pour tester en HTTP et sous un sous-chemin comme sur GitHub Pages, lance la commande suivante depuis le **dossier parent du dépôt** si Python 3 est installé, puis ouvre <http://localhost:8000/security-learning/> :

```shell
python -m http.server 8000 --bind 127.0.0.1
```

## Publier sur GitHub Pages

Dans **Settings → Pages → Build and deployment**, sélectionne **GitHub Actions** comme source. Le workflow se déclenche à chaque push sur `main` ou manuellement depuis **Actions**.
