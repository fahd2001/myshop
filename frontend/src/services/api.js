import axios from 'axios';

// Toutes les routes de l'API sont sous /api (ex. /api/products)
const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'}/api`,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
