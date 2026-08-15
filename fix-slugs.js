const fs = require('fs');
const path = require('path');

const productsPath = path.join(__dirname, 'data', 'products.json');

function generateSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

try {
  const data = fs.readFileSync(productsPath, 'utf8');
  const products = JSON.parse(data);
  
  let modifiedCount = 0;
  
  products.forEach(product => {
    if (!product.slug || product.slug === '') {
      product.slug = generateSlug(product.name);
      modifiedCount++;
    }
  });
  
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2), 'utf8');
  
  console.log(`✅ ${modifiedCount} produits ont reçu un slug`);
  console.log('Exemples de slugs générés:');
  products.slice(0, 5).forEach(p => {
    console.log(`  - ${p.name} → ${p.slug}`);
  });
  
} catch (error) {
  console.error('❌ Erreur:', error.message);
}