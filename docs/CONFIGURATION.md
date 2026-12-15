# Configuration

## Prérequis

- Node.js 18+
- npm 9+

## Variables d’environnement

Aucune variable n’est requise pour le périmètre livré.

## Services externes

La prévisualisation charge des ressources depuis :
- `cdn.tailwindcss.com`
- `unpkg.com` (React, ReactDOM, Babel)

Une connexion Internet est nécessaire pour l’aperçu.

## Environnements

- Développement : `npm run dev`
- Production : `npm run build` puis `npm run preview` ou hébergement statique du dossier `dist/`.

## Sécurité

- Aucun secret n’est stocké dans le dépôt.
- Les favoris sont locaux au navigateur.
- L’iframe de prévisualisation utilise `sandbox="allow-scripts allow-same-origin"`.