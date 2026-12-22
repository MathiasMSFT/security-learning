# Use Cases

Un site (en français et en anglais) qui montre la valeur de Microsoft Entra ID, ID Governance, Global Secure Access et Microsoft Entra Agent ID. Elle suit le modèle [Microsoft Security Workshop](https://indra-pr.github.io/learning/msft-security-workshop/) : un sous-site [MkDocs](https://www.mkdocs.org/) avec le thème [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), publié sur GitHub Pages sous `/security-learning/use-cases/`.

## Ce qu'il faut installer

| Outil | Pourquoi | Obligatoire |
| --- | --- | --- |
| **Python 3.12** (3.9 ou plus récent convient aussi) | MkDocs est un outil Python | Oui, pour prévisualiser ou construire en local |
| **Git** | Calcule la date « dernière mise à jour » de chaque page | Déjà présent sur ta machine |
| Un navigateur moderne | Afficher la page | Déjà présent |

Les paquets Python sont installés par `pip` à partir de [requirements.txt](./requirements.txt) (versions épinglées) : `mkdocs-material`, `mkdocs-glightbox`, `mkdocs-git-revision-date-localized-plugin`, `mkdocs-static-i18n` (bascule FR/EN), `pymdown-extensions` et `markdown`. Il n'y a rien d'autre à installer : ni Node.js, ni Docker.

### Installation sous Windows

```powershell
winget install --id Python.Python.3.12 --scope user
```

Ferme et rouvre le terminal, puis, depuis ce dossier :

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Prévisualiser

```powershell
$env:ENABLED_GIT_REVISION_DATE = "false"   # tant que les fichiers ne sont pas committés
mkdocs serve
```

Ouvre <http://127.0.0.1:8000/security-learning/use-cases/>. La page se recharge à chaque modification. Pour reproduire exactement la CI (échoue sur tout lien cassé ou ancre manquante) :

```powershell
mkdocs build --strict
```

Le site généré est écrit dans `site/` (ignoré par git). Une fois les fichiers committés, retire la variable `ENABLED_GIT_REVISION_DATE` pour afficher les vraies dates.

## Structure

```text
use-cases/
├── mkdocs.yml                   configuration : thème, plugins, langues
├── requirements.txt             dépendances épinglées
└── docs/
    ├── index.fr.md              accueil en français (langue par défaut)
    ├── index.en.md              accueil en anglais (publié sous /en/)
    ├── entra-id/                une section par solution (entra-id, id-governance,
    ├── id-governance/           global-secure-access, agents) :
    ├── global-secure-access/    index.{fr,en}.md = vue d'ensemble,
    ├── agents/                  puis une page {fr,en} par cas d'usage
    └── stylesheets/extra.css    mise en forme
```

La navigation (menu de gauche : Accueil, puis une section repliable par solution avec « Vue d'ensemble » et ses cas) est déclarée dans `nav` de [mkdocs.yml](./mkdocs.yml). Le titre de chaque entrée vient du `title` du front matter de la page, donc il suit la langue.

Le déploiement est assuré par le [workflow du dépôt](../.github/workflows/pages.yml), qui exécute `mkdocs build --strict` puis publie le résultat dans `/use-cases/`.

## Modifier le contenu

Chaque cas suit le même gabarit : **défi → ce que fait la solution → implémentation de la solution → résultat** (suivi d'*En savoir plus* pour les sources). Les cas de `entra-id/conditional-access/` l'utilisent déjà ; les autres cas gardent l'ancien gabarit **défi → ce que fait la solution → preuve à montrer → en savoir plus** en attendant leur migration. Toute affirmation sur un produit doit venir d'une page Microsoft Learn citée dans la section *En savoir plus* de la page du cas ; une composition de plusieurs solutions non décrite comme procédure unique est signalée par **⚠️ Non vérifié comme procédure unique sur Microsoft Learn**. Garde les deux langues synchronisées. Pour ajouter un cas : crée `<solution>/<cas>.fr.md` et `<solution>/<cas>.en.md` (avec un `title` en front matter), déclare la page dans `nav` de `mkdocs.yml` et ajoute une carte dans la vue d'ensemble de la solution.
