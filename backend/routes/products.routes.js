const express = require('express');
const router = express.Router();
const { 
  getAllProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} = require('../controllers/products.controller');
const { validateProductMiddleware } = require('../validators/products.validator');

// GET /api/products
router.get('/', getAllProducts);

// POST /api/products
// Application du middleware de validation
router.post('/', validateProductMiddleware, createProduct);

// PUT /api/products/:id
// Application du middleware de validation
router.put('/:id', validateProductMiddleware, updateProduct);

// DELETE /api/products/:id
router.delete('/:id', deleteProduct);

module.exports = router;
