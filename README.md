# NavKit

Bibliothèque de composants de navigation web (Navbar, Header, Sidebar, Menu) construite avec React, Vite et Tailwind CSS.

## Fonctionnalités

- Catalogue de composants avec recherche, filtres combinables, tri et pagination.
- Prévisualisation interactive dans un iframe isolé (Desktop / Tablette / Mobile / Plein écran).
- Consultation du code source réel du composant (identique à celui prévisualisé et téléchargé).
- Téléchargement de chaque composant en archive ZIP (JSX + README + package-info.json).
- Favoris persistés dans le `localStorage`.
- Pages : Accueil, Explorer, Catégories, Détail composant, Favoris, À propos, 404.

## Technologies

- React 18
- Vite 5
- React Router 6
- Tailwind CSS 3
- JSZip (génération ZIP côté client)
- @babel/standalone (runtime de l’iframe de prévisualisation)

## Prérequis

- Node.js 18+
- npm 9+

## Installation

```bash
npm install
```
## Lancement
```bash
npm run dev
```
Application disponible sur http://localhost:5173.

src/
├── components/
│   ├── layout/
│   ├── nav/         # composants de navigation (catalogue)
│   ├── ComponentCard.jsx
│   ├── FilterPanel.jsx
│   ├── PreviewFrame.jsx
│   └── CodeViewer.jsx
├── data/components.js  # manifeste du catalogue
├── lib/                # search, favorites, download, preview
├── pages/
└── main.jsx


## Ajouter un composant
1. Créez src/components/nav/MonComposant.jsx (export default).

2. Importez-le et son source (?raw) dans src/data/components.js.

3. Ajoutez une entrée avec les métadonnées (catégorie, tags, style, etc.).

4. Le composant apparaît automatiquement dans Explorer, Catégories, la recherche et les filtres.

### Limites connues
1. La prévisualisation charge React, ReactDOM, Babel et Tailwind depuis des CDN publics : une connexion réseau est requise.

2. Les favoris sont stockés localement (par navigateur), sans compte utilisateur.

3. Le catalogue livré contient 10 composants pleinement implémentés ; l’architecture permet d’en ajouter d’autres sans modifier le cœur.

## Licence
MIT
