const notFoundHandler = (req, res, next) => {
  res.status(404).json({ 
    error: 'Not found', 
    message: `La ressource demandée (${req.method} ${req.originalUrl}) n'existe pas.` 
  });
};

/**
 * Middleware de gestion des erreurs général.
 * Capture les erreurs passées via next(err).
 */
const errorHandler = (err, req, res, next) => {
  // Récupère le statut d'erreur défini, sinon utilise 500 par défaut
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erreur interne du serveur.';

  console.error(`[ERROR ${statusCode}]: ${req.method} ${req.originalUrl} - ${err.message}`);
  
  // Réponse standardisée
  res.status(statusCode).json({
    error: err.name || 'ServerError',
    message: message,
    // Inclut le stack trace en mode développement (optionnel)
    // stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = {
  notFoundHandler,
  errorHandler
};

