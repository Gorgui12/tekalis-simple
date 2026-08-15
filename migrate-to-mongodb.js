// Script de migration des produits depuis JSON vers MongoDB
// Ce script doit être exécuté depuis le dossier tekalis-backend
// 
// Instructions:
// 1. Assurez-vous que MongoDB est en cours d'exécution
// 2. Allez dans le dossier tekalis-backend
// 3. Copiez ce script dans tekalis-backend/scripts/migrate-products.js
// 4. Exécutez: node scripts/migrate-products.js
//
// Ou utilisez l'API batch du backend:
// curl -X POST http://localhost:5000/api/v1/admin/products/bulk \
//   -H "Content-Type: application/json" \
//   -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
//   -d @../data/products.json

const fs = require('fs');
const path = require('path');

// Chemin vers le fichier JSON
const productsPath = path.join(__dirname, '..', 'data', 'products.json');

try {
  const data = fs.readFileSync(productsPath, 'utf8');
  const products = JSON.parse(data);
  
  console.log(`📦 ${products.length} produits trouvés dans data/products.json`);
  console.log('\n� Pour migrer ces produits vers MongoDB:');
  console.log('1. Démarrez le backend Express: cd tekalis-backend && npm start');
  console.log('2. Obtenez un token admin via: POST /api/v1/auth/login');
  console.log('3. Utilisez l\'endpoint batch: POST /api/v1/admin/products/bulk');
  console.log('\n🔗 Ou modifiez ce script pour utiliser directement les modèles Mongoose');
  
} catch (error) {
  console.error('❌ Erreur:', error.message);
}