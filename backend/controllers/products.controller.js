const { db } = require('../db');

// Récupérer tous les produits (GET /api/products)
const getAllProducts = (req, res) => {
  db.all("SELECT * FROM products ORDER BY id DESC", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Erreur de base de données lors de la récupération' });
    }
    res.json(rows);
  });
};

// Créer un nouveau produit (POST /api/products)
const createProduct = (req, res, next) => {
  // La validation est déjà passée par le middleware
  const { name, price, description, stock, category } = req.body;
  const sql = `INSERT INTO products (name,price,description,stock,category) VALUES (?,?,?,?,?)`;
  
  db.run(sql, [name, price, description || null, stock, category || null], function(err) {
    if (err) {
      // Utilisation du next() pour le gestionnaire d'erreurs global
      const dbError = new Error('Erreur de base de données lors de la création');
      dbError.statusCode = 500;
      return next(dbError);
    }
    
    // Récupérer le produit inséré (avec lastID)
    db.get("SELECT * FROM products WHERE id = ?", [this.lastID], (err, row) => {
      if (err) return res.status(500).json({ error: 'DB error' });
      res.status(201).json(row);
    });
  });
};

// Mettre à jour un produit existant (PUT /api/products/:id)
const updateProduct = (req, res, next) => {
  const id = Number(req.params.id);
  
  // 1. Vérifier si le produit existe
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) return next(new Error('DB error', { statusCode: 500 }));
    if (!row) {
      const notFoundError = new Error('Produit non trouvé');
      notFoundError.statusCode = 404;
      return next(notFoundError);
    }
    
    // 2. Effectuer la mise à jour
    const { name, price, description, stock, category } = req.body;
    const sql = `UPDATE products SET name=?,price=?,description=?,stock=?,category=? WHERE id=?`;
    
    db.run(sql, [name, price, description || null, stock, category || null, id], function(err) {
      if (err) {
        const dbError = new Error('Erreur de base de données lors de la mise à jour');
        dbError.statusCode = 500;
        return next(dbError);
      }
      
      // 3. Récupérer et retourner le produit mis à jour
      db.get("SELECT * FROM products WHERE id = ?", [id], (err, updated) => {
        if (err) return res.status(500).json({ error: 'DB error' });
        res.json(updated);
      });
    });
  });
};

// Supprimer un produit (DELETE /api/products/:id)
const deleteProduct = (req, res, next) => {
  const id = Number(req.params.id);

  // 1. Vérifier si le produit existe
  db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
    if (err) return next(new Error('DB error', { statusCode: 500 }));
    if (!row) {
      const notFoundError = new Error('Produit non trouvé');
      notFoundError.statusCode = 404;
      return next(notFoundError);
    }
    
    // 2. Supprimer le produit
    db.run("DELETE FROM products WHERE id = ?", [id], function(err) {
      if (err) {
        const dbError = new Error('Erreur de base de données lors de la suppression');
        dbError.statusCode = 500;
        return next(dbError);
      }
      res.status(204).end(); // 204 No Content
    });
  });
};

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct
};

