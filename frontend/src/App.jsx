import React, {useEffect, useState} from 'react';
import api from './services/api';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';


export default function App(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');

  // Utilisation de '/products' au lieu de '/api/products' grâce à la configuration proxy/api.js
  async function fetchProducts(){
    setLoading(true);
    try{
      const res = await api.get('/products'); 
      setProducts(res.data);
    }catch(e){
      console.error('Erreur en récupérant les produits:', e);
      // Remplacer l'alerte par un affichage d'erreur plus discret
    }finally{ setLoading(false); }
  }

  useEffect(()=> { fetchProducts(); }, []);

  const handleCreate = async (data) => {
    const res = await api.post('/products', data); // Retrait de /api
    setProducts(prev=>[res.data, ...prev]); // Ajout en tête de liste pour voir le nouveau produit
  };
  
  const handleUpdate = async (id, data) => {
    const res = await api.put(`/products/${id}`, data); // Retrait de /api
    setProducts(prev=> prev.map(p=> p.id===id?res.data:p));
    setEditing(null);
  };
  
  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`); // Retrait de /api
      setProducts(prev=> prev.filter(p=> p.id !== id));
    } catch (e) {
      console.error("Erreur lors de la suppression:", e);
      // Gérer l'erreur de suppression, par exemple afficher un message d'erreur
    }
  };

  const filtered = products.filter(p=> {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (p.name && p.name.toLowerCase().includes(q)) || (p.description && p.description.toLowerCase().includes(q));
  });

  return (
    <div className="container">
      {import.meta.env.VITE_DEMO === 'true' && (
        <p className="demo-banner">Démo en ligne : les données sont simulées dans votre navigateur. <a href="https://github.com/fahd2001/myshop">Voir le code source</a></p>
      )}
      <h1>Mini application Produits</h1>
      <div className="top-row">
        <input placeholder="Recherche par nom ou description..." value={query} onChange={e=>setQuery(e.target.value)} />
        <div className="counter">Résultats: {filtered.length}</div>
      </div>

      <ProductForm onCreate={handleCreate} onUpdate={handleUpdate} editing={editing} onCancel={() => setEditing(null)} />

      <ProductList products={filtered} loading={loading} onEdit={(p)=>setEditing(p)} onDelete={handleDelete} />
    </div>
  );
}
