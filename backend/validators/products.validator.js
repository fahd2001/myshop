function validateProduct(body) {
  const errors = [];
  if (!body.name || String(body.name).trim() === '') errors.push("Le nom (name) est requis.");
  
  const price = Number(body.price);
  if (isNaN(price) || price <= 0) errors.push("Le prix (price) doit être un nombre positif.");
  
  const stock = Number(body.stock);
  if (isNaN(stock) || !Number.isInteger(stock) || stock < 0) errors.push("Le stock (stock) doit être un entier positif ou nul.");
  
  return errors;
}

/**
 * Middleware Express pour valider les données du produit.
 */
const validateProductMiddleware = (req, res, next) => {
  const errors = validateProduct(req.body);
  
  if (errors.length) {
    // Retourne 400 Bad Request avec la liste des erreurs
    return res.status(400).json({ 
      message: "Erreur de validation des données.", 
      errors: errors 
    });
  }
  next(); // Validation réussie, passe au contrôleur
};

module.exports = {
  validateProductMiddleware
};