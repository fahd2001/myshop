require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { db, init } = require('./db');
const productRoutes = require('./routes/products.routes'); // Nouvelle importation
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler'); // Nouvelle importation

// Initialisation de la base de données (création de la table)
init();

const PORT = process.env.PORT || 3000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

const app = express();

// --- Middlewares Globaux ---
app.use(bodyParser.json());
app.use(cors({ origin: CORS_ORIGIN }));

// --- Seed (Logique conservée pour l'initialisation) ---
db.get("SELECT COUNT(*) as count FROM products", (err, row) => {
  if (err) {
    console.error("Erreur de comptage des produits pour le seed:", err);
    return;
  }
  if (row.count === 0) {
    console.log("Seeding initial data...");
    try {
      require('./seed');
    } catch (e) {
      console.error("Erreur lors de l'exécution du script de seed:", e.message);
    }
  }
});

// --- Routes de l'API ---
// Toutes les routes de produits sont montées sous /api/products
app.use('/api/products', productRoutes);

// --- Gestion des Erreurs et 404 ---
// Middleware 404
app.use(notFoundHandler);

// Middleware de gestion des erreurs (doit être le dernier)
app.use(errorHandler);

// --- Démarrage du Serveur ---
app.listen(PORT, ()=> {
  console.log(`Server listening on port ${PORT}`);
  console.log(`CORS allowed origin: ${CORS_ORIGIN}`);
});


