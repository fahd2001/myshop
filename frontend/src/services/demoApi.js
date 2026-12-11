// Mode démo : simule l'API REST dans le navigateur (localStorage),
// avec les mêmes règles de validation et les mêmes réponses que le backend Express.
// Activé par VITE_DEMO=true (build GitHub Pages).

const KEY = 'myshop-demo-products';

const SEED = [
  { id: 4, name: 'Casque audio', price: 79.0, description: 'Câblé, circum-aural', stock: 30, category: 'Audio' },
  { id: 3, name: 'Écran 27" QHD', price: 329.0, description: 'IPS 165Hz', stock: 12, category: 'Affichage' },
  { id: 2, name: 'Souris gaming', price: 49.9, description: '8000 DPI', stock: 50, category: 'Périphériques' },
  { id: 1, name: 'Clavier mécanique 60%', price: 109.99, description: 'Switches rouges', stock: 25, category: 'Périphériques' },
];

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* stockage indisponible : on repart des données de départ */ }
  return SEED.map(p => ({ ...p }));
}

let products = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(products)); } catch (e) { /* ignoré */ }
}

// Même logique que backend/validators/products.validator.js
function validate(body) {
  const errors = [];
  if (!body.name || String(body.name).trim() === '') errors.push('Le nom (name) est requis.');
  const price = Number(body.price);
  if (isNaN(price) || price <= 0) errors.push('Le prix (price) doit être un nombre positif.');
  const stock = Number(body.stock);
  if (isNaN(stock) || !Number.isInteger(stock) || stock < 0) errors.push('Le stock (stock) doit être un entier positif ou nul.');
  return errors;
}

function fail(status, data) {
  const err = new Error(data.message);
  err.response = { status, data };
  return Promise.reject(err);
}

const delay = (value) => new Promise(resolve => setTimeout(() => resolve(value), 250));

function idFrom(url) {
  return Number(url.split('/').pop());
}

function normalize(body) {
  return {
    name: String(body.name).trim(),
    price: Number(body.price),
    description: body.description || null,
    stock: Number(body.stock),
    category: body.category || null,
  };
}

const demoApi = {
  get(url) {
    if (url === '/products') return delay({ data: [...products] });
    return fail(404, { message: `La ressource demandée (GET /api${url}) n'existe pas.` });
  },
  post(url, body) {
    const errors = validate(body);
    if (errors.length) return fail(400, { message: 'Erreur de validation des données.', errors });
    const id = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
    const created = { id, ...normalize(body) };
    products = [created, ...products];
    save();
    return delay({ data: created });
  },
  put(url, body) {
    const id = idFrom(url);
    if (!products.some(p => p.id === id)) return fail(404, { message: 'Produit introuvable.' });
    const errors = validate(body);
    if (errors.length) return fail(400, { message: 'Erreur de validation des données.', errors });
    const updated = { id, ...normalize(body) };
    products = products.map(p => (p.id === id ? updated : p));
    save();
    return delay({ data: updated });
  },
  delete(url) {
    const id = idFrom(url);
    if (!products.some(p => p.id === id)) return fail(404, { message: 'Produit introuvable.' });
    products = products.filter(p => p.id !== id);
    save();
    return delay({ data: null });
  },
};

export default demoApi;
