
# Guide d’utilisation

## 1. Récupération du projet

Extrayez l’archive ZIP dans un dossier de votre choix.

## 2. Installation

```bash
cd navkit
npm install

Ouvrez http://localhost:5173 dans votre navigateur.

4. Utilisation
Accueil : présentation et accès rapide aux catégories.

Explorer : recherche, filtres (type, position, style, comportement, utilisation, technologie), tri, pagination, bascule grille/liste.

Catégories : parcours par type de navigation.

Détail composant : onglets Prévisualisation, Code source, Informations ; bouton Télécharger ZIP ; bouton Favori.

Favoris : liste des composants enregistrés.

5. Prévisualisation
Choisissez Desktop, Tablette ou Mobile. Le bouton « Plein écran » agrandit l’aperçu. Les interactions (menus, onglets, sidebars) fonctionnent réellement dans l’iframe.

6. Téléchargement
Le bouton « Télécharger ZIP » génère une archive contenant le fichier JSX, un README.md et un package-info.json.

7. Problèmes fréquents
Aperçu vide : vérifiez la connexion Internet (les CDN sont requis pour l’iframe).

Favoris perdus : ils sont stockés par navigateur ; vider le cache les efface.

Erreur de build : vérifiez Node.js 18+ et relancez npm install.

