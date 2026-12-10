# Portfolio · Adem BOURKI

Portfolio personnel en français et en anglais, de style terminal, fait en HTML, CSS et JavaScript (sans framework).

En ligne : **https://adembourki.github.io**

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page et textes en français |
| `style.css` | Mise en forme (thème terminal / cyber, responsive) |
| `script.js` | Traduction anglaise, texte animé, filtres des projets, terminal interactif |
| `assets/adem-bourki.jpg` | Photo de profil |

## Mettre en ligne avec GitHub Pages

1. Sur GitHub, crée un dépôt **public** nommé exactement `adembourki.github.io`.
2. Dans le dépôt, clique sur **Add file → Upload files** et glisse **le contenu** du dossier : `index.html`, `style.css`, `script.js`, `README.md` et le dossier `assets`. Ne glisse pas le dossier parent.
3. Clique sur **Commit changes**.
4. Va dans **Settings → Pages**. Sous *Build and deployment*, choisis **Deploy from a branch**, puis la branche `main` et le dossier `/ (root)`, et clique sur **Save**.
5. Attends 1 à 2 minutes, puis ouvre **https://adembourki.github.io**. GitHub fournit le HTTPS automatiquement. Vérifie que la case **Enforce HTTPS** est cochée dans Settings → Pages.

## Modifier le site

- **Texte en français** : modifie-le directement dans `index.html`.
- **Texte en anglais** : modifie l'objet `EN` au début de `script.js`. Chaque clé correspond à un attribut `data-i18n` dans `index.html`.
- **Ajouter un projet** : copie un bloc `<article class="card project">` dans `index.html`, puis ajoute ses traductions dans `EN`. L'attribut `data-cat` (`infra`, `cyber`, `db`, `web`) sert aux filtres.
- **Terminal** : les réponses des commandes sont dans l'objet `T` de `script.js`.
