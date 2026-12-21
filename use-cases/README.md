# Use Cases

Une page (en français et en anglais) qui montre la valeur de Microsoft Entra ID, ID Governance, Global Secure Access et Microsoft Entra Agent ID. Elle suit le modèle [Microsoft Security Workshop](https://indra-pr.github.io/learning/msft-security-workshop/) : un sous-site [MkDocs](https://www.mkdocs.org/) avec le thème [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/), publié sur GitHub Pages sous `/security-learning/use-cases/`.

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
    ├── index.fr.md              page en français (langue par défaut)
    ├── index.en.md              page en anglais (publiée sous /en/)
    └── stylesheets/extra.css    mise en forme
```

Le déploiement est assuré par le [workflow du dépôt](../.github/workflows/pages.yml), qui exécute `mkdocs build --strict` puis publie le résultat dans `/use-cases/`.

## Modifier le contenu

Chaque cas suit le même gabarit : **défi → ce que fait la solution → preuve à montrer → en savoir plus**. Toute affirmation sur un produit doit venir d'une page Microsoft Learn citée dans la section Sources ; une composition de plusieurs solutions non décrite comme procédure unique est signalée par **⚠️ Non vérifié comme procédure unique sur Microsoft Learn**. Garde les deux pages synchronisées.
