import React, {useEffect, useState} from 'react';

export default function ProductForm({onCreate, onUpdate, editing, onCancel}){
  const [form, setForm] = useState({name:'', price:'', description:'', stock:'', category:''});
  const [errors, setErrors] = useState([]);
  const [generalError, setGeneralError] = useState(''); // Pour l'erreur générale

  useEffect(()=> {
    if (editing) {
      // S'assurer que les valeurs sont formatées correctement pour les inputs
      setForm({
        name: editing.name || '',
        price: String(editing.price || ''),
        description: editing.description || '',
        stock: String(editing.stock || ''),
        category: editing.category || ''
      });
      setErrors([]);
      setGeneralError('');
    } else {
      setForm({name:'', price:'', description:'', stock:'', category:''});
      setErrors([]);
      setGeneralError('');
    }
  }, [editing]);

  const submit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setGeneralError('');

    try {
      const dataToSend = {
        name: form.name, 
        // Assurer que price et stock sont des nombres avant l'envoi
        price: Number(form.price), 
        description: form.description, 
        stock: Number(form.stock), 
        category: form.category
      };

      if (editing) {
        await onUpdate(editing.id, dataToSend);
      } else {
        await onCreate(dataToSend);
      }
      // Réinitialisation après succès
      setForm({name:'', price:'', description:'', stock:'', category:''});
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        // Gérer les erreurs de validation (400)
        if (err.response.data.errors) {
          setErrors(err.response.data.errors);
        } 
        // Gérer les erreurs générales du contrôleur ou du middleware
        else if (err.response.data.message) {
          setGeneralError(`Erreur: ${err.response.data.message}`);
        } else {
          setGeneralError('Erreur de requête inconnue.');
        }
      } else {
        setGeneralError('Impossible de contacter le serveur API.');
      }
    }
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>{editing ? 'Modifier produit' : 'Ajouter produit'}</h2>
      {/* Afficher l'erreur générale */}
      {generalError && <div className="errors">{generalError}</div>}
      {/* Afficher les erreurs de validation */}
      {errors.length > 0 && <div className="errors">Erreurs de validation: {errors.join(', ')}</div>}

      <input placeholder="Nom" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
      <input placeholder="Prix" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} required type="number" step="0.01" />
      <input placeholder="Stock" value={form.stock} onChange={e=>setForm({...form, stock: e.target.value})} required type="number" />
      <input placeholder="Catégorie" value={form.category} onChange={e=>setForm({...form, category: e.target.value})} />
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description: e.target.value})}></textarea>
      <div className="form-actions">
        <button type="submit">{editing ? 'Enregistrer' : 'Ajouter'}</button>
        {editing && <button type="button" onClick={onCancel}>Annuler</button>}
      </div>
    </form>
  );
}

