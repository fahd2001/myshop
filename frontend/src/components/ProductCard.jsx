import React from 'react';

export default function ProductCard({product, onEdit, onDelete}){
  
  // Fonction de confirmation personnalisée pour éviter window.confirm
  const handleDeleteClick = () => {
    // Dans un environnement réel, on utiliserait un modal
    const confirmed = window.prompt(`Voulez-vous vraiment supprimer le produit "${product.name}" ? \n\nTapez "OUI" pour confirmer.`);
    if (confirmed && confirmed.toUpperCase() === 'OUI') {
      onDelete();
    }
  };

  return (
    <div className="card">
      <h3>{product.name}</h3>
      <div className="meta">Prix: €{product.price} • Stock: {product.stock}</div>
      <p>{product.description}</p>
      <div className="actions">
        <button onClick={onEdit}>Modifier</button>
        <button onClick={handleDeleteClick}>Supprimer</button>
      </div>
    </div>
  );
}

