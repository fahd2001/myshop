import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({products, loading, onEdit, onDelete}){
  if (loading) return <div>Chargement...</div>;
  if (!products || products.length === 0) return <div>Aucun produit.</div>;
  return (
    <div className="grid">
      {products.map(p=> <ProductCard key={p.id} product={p} onEdit={()=>onEdit(p)} onDelete={()=>onDelete(p.id)} />)}
    </div>
  );
}

