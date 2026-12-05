# Black Gold Textures — Site statique local

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « 130_Black_Gold_textures_4000X3000 »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/130_Black_Gold_textures_4000X3000/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 1 · sous-dossiers (non versionnés) : 4 |
| `.claude/` | code : 1 |
| `assets/` | code : 2 |
| `image/` | HTML : 3 · images : 130 |
| `musique/` | HTML : 2 · audio : 7 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Bibliothèque personnelle de **130 textures noir & or** (haute définition) accompagnée d'une **sélection de 7 pistes musicales**. Le site est entièrement statique, écrit en HTML / CSS / JavaScript purs, et fonctionne **hors ligne** depuis n'importe quel dossier local.

---

## 1. Structure du site

```
130_Black_Gold_textures_4000X3000/
├── index.html              ← page d'accueil (entrée principale)
├── README.md               ← ce document
├── assets/
│   ├── styles.css          ← feuille de style locale (offline-first)
│   └── app.js              ← logique commune : toolbar, lightbox, thème, police
├── image/
│   ├── index.html          ← galerie page 1 (textures 1–50)
│   ├── page-2.html         ← galerie page 2 (textures 51–100)
│   ├── page-3.html         ← galerie page 3 (textures 101–130)
│   └── BlackTexture (*).jpg
└── musique/
    ├── index.html          ← liste des pistes audio
    ├── player.html         ← lecteur popup persistant
    └── Musique (*).mp3
```

Fichiers techniques (`_gen.py`, `_dims.txt`) sont des outils de génération ; ils peuvent être supprimés sans incidence.

---

## 2. Comment ouvrir le site localement

### Option A — Ouverture directe (file://)

Double-cliquez sur **`index.html`** à la racine. Le site est navigable. Toutes les pages internes sont reliées en chemins relatifs.

> Limitation `file://` : certains navigateurs bloquent le `localStorage` ; les préférences thème/police peuvent ne pas persister entre sessions. Pour un comportement nominal, préférez l'option B.

### Option B — Serveur HTTP local (recommandé)

Depuis le dossier du site, ouvrez un terminal et lancez :

```bash
python -m http.server 8000
```

Puis ouvrez `http://localhost:8000/` dans Chrome, Firefox ou Edge. Toutes les fonctionnalités (popups, `localStorage`, ressources distantes) fonctionnent normalement.

---

## 3. Fonctionnalités disponibles

| Élément | Détail |
|---------|--------|
| **Barre d'outils** | 4 boutons centrés sur chaque page : **Musique**, **Police**, **Accueil**, **Mode** |
| **Bouton Musique** | Ouvre `musique/player.html` dans une fenêtre indépendante (`bb_music_player`). La fenêtre reste active pendant que vous changez de page → lecture audio non interrompue |
| **Bouton Police** | Cycle entre 5 polices (Cinzel, Georgia, Segoe UI, Courier New, Trebuchet). Préférence sauvegardée dans `localStorage.bb_font` |
| **Bouton Accueil** | Calcule le chemin relatif depuis la profondeur courante (via `<meta name="bb-depth">`) et revient à `/index.html` |
| **Bouton Mode** | Bascule thème clair / sombre. Préférence sauvegardée dans `localStorage.bb_theme`. Restauré avant rendu pour éviter tout flash visuel |
| **Galerie images** | Grille adaptative, miniatures cliquables, lightbox plein écran |
| **Lightbox** | Échap pour fermer, clic hors image pour fermer, flèches ◀ ▶ pour naviguer (souris ou clavier) |
| **Pagination images** | 50 textures par page, 3 pages au total, navigation Précédent / Suivant + numéros |
| **Lecteur musique** | Liste complète, lecture / pause, suivant / précédent, mode boucle, mode aléatoire |
| **Charte visuelle** | Argent, noir, violet, blanc, touches dorées ; anneaux, reflets, textures métalliques ; mise en page variée par page |
| **Menu social** | Pinterest, Flickr, Tumblr, X, YouTube — en haut de chaque page |

---

## 4. Notes sur les ressources externes (§5bis)

Le site charge plusieurs ressources distantes depuis `filedn.eu` (CDN personnel : feuille de style, script de menu commun, favicon). Ces ressources sont **optionnelles** : si Internet est coupé ou le CDN indisponible, le site reste **pleinement fonctionnel** grâce aux fichiers locaux `assets/styles.css` et `assets/app.js`.

Détails techniques importants pour le développeur qui voudrait étendre le site :

### A. Le script `menu.js` du CDN

Ce script injecte `<nav class="menu">…</nav>` à l'intérieur du **premier `<header>`** via `header.innerHTML = menuContent + header.innerHTML`. Effet de bord : **tout listener attaché directement** à un bouton enfant du header est **détruit**.

**Solution appliquée** : tous les écouteurs `click` sont **délégués sur `document`** (voir `assets/app.js`). Ils survivent à toute réécriture du `innerHTML` du header :

```js
document.addEventListener('click', function (e) {
  var btn = e.target.closest('#btn-music, #btn-font, #btn-home, #btn-theme');
  if (!btn) return;
  // ...
});
```

### B. La feuille de style `basedusite.css`

Peut imposer `float`, `display:inline`, `width:auto` aux `<header>`, `<nav>`, `<ul>`, `<li>`. **Solution** : `assets/styles.css` cible spécifiquement `body > header.bb-header …` avec `!important` pour reprendre la main sans surprise.

### C. Ordre de chargement

`menu.js` et `app.js` sont tous deux en `defer`. Ils peuvent s'exécuter dans un ordre légèrement variable selon le navigateur. La délégation document (point A) rend le code insensible à cet ordre.

### D. Restauration du thème avant rendu

Un `<script>` synchrone est placé **en haut du `<head>`** pour appliquer `data-theme` et `--font-app` **avant** que la page ne soit peinte. Empêche tout flash de thème clair sur fond sombre.

---

## 5. Astuces

- **Téléchargement d'une texture** : clic droit sur la miniature dans la galerie → *Enregistrer l'image sous…*
- **Lecture audio continue** : ouvrez le lecteur depuis le bouton « Musique » de la toolbar **avant** de naviguer. La fenêtre `bb_music_player` reste active tant que vous ne la fermez pas.
- **Bloqueur de popup** : si le navigateur empêche l'ouverture du lecteur popup, autorisez les popups pour ce site. À défaut, le site bascule sur navigation vers `musique/player.html`.
- **Lien dans une nouvelle fenêtre** : tous les liens externes (menu social) s'ouvrent dans un onglet séparé.

---

## 6. Compatibilité

Testé sur les versions récentes de **Chrome**, **Firefox** et **Edge**. Le site utilise des standards HTML5 / CSS3 (Grid, Flexbox, variables CSS) ; aucun framework, aucune dépendance npm.

---

## 7. Crédits

Textures et musique : Pascal Delfosse — usage personnel.
Génération du site : pipeline statique automatisé (`_gen.py`).
