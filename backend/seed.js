const { db } = require('./db');

const items = [
  {name:"Clavier mécanique 60%", price:109.99, description:"Switches rouges", stock:25, category:"Périphériques"},
  {name:"Souris gaming", price:49.90, description:"8000 DPI", stock:50, category:"Périphériques"},
  {name:'Écran 27" QHD', price:329.00, description:"IPS 165Hz", stock:12, category:"Affichage"},
  {name:"Casque audio", price:79.00, description:"Câblé, circum-aural", stock:30, category:"Audio"}
];

db.serialize(() => {
  const stmt = db.prepare(`INSERT INTO products (name,price,description,stock,category) VALUES (?,?,?,?,?)`);
  for (const p of items) {
    stmt.run(p.name, p.price, p.description, p.stock, p.category);
  }
  stmt.finalize();
  console.log("Seed terminé.");
  if (require.main === module) db.close(); // ne pas fermer la connexion partagée quand le serveur lance le seed
});
