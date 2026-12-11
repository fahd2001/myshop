import axios from 'axios';
import demoApi from './demoApi';

// Toutes les routes de l'API sont sous /api (ex. /api/products)
const httpApi = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'}/api`,
  headers: { 'Content-Type': 'application/json' },
});

// VITE_DEMO=true : démo en ligne sans serveur (données simulées dans le navigateur)
const api = import.meta.env.VITE_DEMO === 'true' ? demoApi : httpApi;

export default api;
