# Architecture

## Organisation

- `src/components/nav/` : composants du catalogue (un fichier par composant).
- `src/data/components.js` : manifeste centralisant métadonnées, composant et source.
- `src/lib/` : logique métier (recherche, favoris, téléchargement, prévisualisation).
- `src/pages/` : pages de l’application.
- `src/components/` : composants d’interface (cartes, filtres, aperçu, code).

## Flux de données

1. Le manifeste `components.js` importe chaque composant et sa source brute via `?raw`.
2. La page Explore applique `applyFilters()` sur le tableau.
3. La page Détail lit le composant, l’affiche dans `PreviewFrame` et expose sa source dans `CodeViewer`.
4. Le téléchargement utilise `JSZip` pour produire une archive côté client.

## Absence de backend

Toutes les fonctionnalités (recherche, filtres, favoris, téléchargement) sont assurées côté navigateur. Aucune base de données n’est requise pour le périmètre livré.

## Prévisualisation

L’iframe reconstruit un document HTML autonome avec React, ReactDOM, Babel et Tailwind chargés depuis des CDN, puis injecte la source transformée du composant.