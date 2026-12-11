# MyShop — API REST de gestion de catalogue

Application full stack de gestion de produits : une API REST Express qui refuse les données invalides à deux niveaux, et une interface React pour créer, rechercher, modifier et supprimer des produits.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-SCSS-CC6699?logo=sass&logoColor=white)

> Projet individuel — cours de programmation web avancée, automne 2025.

**[▶ Essayer la démo en ligne](https://fahd2001.github.io/myshop/)** (données simulées dans le navigateur, sans serveur)

## Fonctionnalités

- CRUD complet sur les produits
- Recherche instantanée par nom ou description
- Validation des données sur deux niveaux :
  - **API** : un middleware renvoie une erreur 400 avec la liste des champs invalides
  - **Base de données** : contraintes `CHECK (price > 0)` et `CHECK (stock >= 0)`
- Gestion des erreurs centralisée (404 et 500 au format JSON)
- Données de démonstration insérées au premier lancement

## API

| Méthode | Endpoint | Rôle |
| --- | --- | --- |
| GET | `/api/products` | Liste des produits |
| POST | `/api/products` | Création (validée) |
| PUT | `/api/products/:id` | Modification (validée) |
| DELETE | `/api/products/:id` | Suppression |

Exemple de réponse à une requête invalide :

```json
{
  "message": "Erreur de validation des données.",
  "errors": [
    "Le nom (name) est requis.",
    "Le prix (price) doit être un nombre positif."
  ]
}
```

## Architecture

```
backend/
├── routes/        products.routes.js
├── controllers/   products.controller.js
├── validators/    products.validator.js   (middleware de validation)
├── middlewares/   errorHandler.js         (404 + erreurs)
├── db.js          SQLite + création de la table
└── seed.js        données de démonstration
frontend/src/
├── components/    ProductForm, ProductList, ProductCard
├── services/      api.js (client axios)
└── styles/        main.scss
```

## Lancer le projet

Prérequis : Node.js 18+.

```bash
cd backend
npm install
npm start                 # http://localhost:4000

cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## Démo en ligne

La démo GitHub Pages utilise `src/services/demoApi.js`, qui reproduit l'API dans le navigateur (mêmes règles de validation, données dans `localStorage`). Pour la reconstruire :

```bash
cd frontend
VITE_DEMO=true VITE_BASE=/myshop/ npm run build
```
