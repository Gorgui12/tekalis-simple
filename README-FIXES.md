# Corrections apportées à Tekalis Simple

## Problèmes identifiés et résolus

### 1. Pages 404 pour les détails de produits ✅
**Problème:** Tous les produits dans `data/products.json` avaient des slugs vides, ce qui faisait que les pages de détails affichaient "Produit non trouvé".

**Solution:** 
- Créé un script `fix-slugs.js` qui a généré automatiquement des slugs basés sur les noms des produits
- 50 produits ont reçu un slug unique
- Exemple: "HP EliteBook 840 G3 - Core i5 / 8 Go RAM / 256 Go SSD" → "hp-elitebook-840-g3-core-i5-8-go-ram-256-go-ssd"

### 2. Opérations CRUD non fonctionnelles en production ✅
**Problème:** L'application Next.js utilisait un fichier JSON local pour stocker les produits. En production (Vercel, etc.), le système de fichiers est en lecture seule, ce qui empêchait les opérations CRUD (créer, modifier, supprimer).

**Solution:**
- Modifié les API routes Next.js pour utiliser le backend Express avec MongoDB au lieu du fichier JSON
- Les API routes font maintenant des proxy vers le backend Express: `http://localhost:5000/api/v1`
- Fichiers modifiés:
  - `app/api/products/route.js`
  - `app/api/products/[id]/route.js`
  - `app/api/products/batch/route.js`

### 3. Incohérence entre structure JSON et modèle MongoDB ✅
**Problème:** Le fichier JSON utilisait des champs différents du modèle MongoDB du backend Express (ex: `oldPrice` vs `comparePrice`, `image` vs `images`).

**Solution:**
- Mis à jour les composants frontend pour gérer les deux formats
- Fichiers modifiés:
  - `app/product/[slug]/page.jsx`
  - `components/ProductCard.jsx`
  - `app/page.jsx`

## Configuration requise

### Variables d'environnement

Créez un fichier `.env.local` à la racine du projet Next.js:

```env
NEXT_PUBLIC_API_BASE=http://localhost:5000/api/v1
```

Pour le backend Express, créez `tekalis-backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/tekalis
JWT_SECRET=votre_secret_jwt_ici
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Démarrage

1. **Démarrer MongoDB:**
   ```bash
   # Windows
   net start MongoDB
   
   # Mac/Linux
   brew services start mongodb
   # ou
   sudo systemctl start mongod
   ```

2. **Démarrer le backend Express:**
   ```bash
   cd tekalis-backend
   npm install
   npm start
   ```

3. **Démarrer l'application Next.js:**
   ```bash
   npm install
   npm run dev
   ```

### Migration des données

Pour migrer les produits du fichier JSON vers MongoDB:

1. **Option 1 - Via l'API batch:**
   ```bash
   # Obtenir un token admin
   curl -X POST http://localhost:5000/api/v1/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"admin@tekalis.com","password":"votre_password"}'
   
   # Migrer les produits
   curl -X POST http://localhost:5000/api/v1/admin/products/bulk \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_TOKEN" \
     -d @data/products.json
   ```

2. **Option 2 - Script de migration:**
   Le script `migrate-to-mongodb.js` contient des instructions pour migrer directement.

## Structure de l'application

```
tekalis-simple/
├── app/                          # Application Next.js
│   ├── api/products/            # API routes (proxy vers backend)
│   ├── product/[slug]/          # Pages de détails produits
│   └── page.jsx                 # Page d'accueil
├── components/                   # Composants React
│   └── ProductCard.jsx         # Carte produit
├── data/products.json          # Données locales (fallback)
├── tekalis-backend/            # Backend Express + MongoDB
│   ├── controllers/            # Contrôleurs API
│   ├── models/                 # Modèles Mongoose
│   └── routes/                 # Routes Express
└── fix-slugs.js               # Script pour générer les slugs
```

## Vérification

Pour vérifier que tout fonctionne:

1. **Testez les pages de détails:**
   - Allez sur `http://localhost:3000/product/hp-elitebook-840-g3-core-i5-8-go-ram-256-go-ssd`
   - La page devrait afficher le produit correctement

2. **Testez les opérations CRUD:**
   - Connectez-vous à l'admin: `http://localhost:3000/admin`
   - Essayez de modifier un produit
   - Les changements devraient être persistés en MongoDB

3. **Testez l'API:**
   ```bash
   curl http://localhost:3000/api/products
   curl http://localhost:5000/api/v1/products
   ```

## Déploiement en production

Pour le déploiement:

1. **Backend Express:**
   - Déployez sur Render, Railway, ou votre propre serveur
   - Configurez `MONGODB_URI` avec votre base de données production
   - Mettez à jour `NEXT_PUBLIC_API_BASE` avec l'URL de production

2. **Frontend Next.js:**
   - Déployez sur Vercel
   - Configurez la variable d'environnement `NEXT_PUBLIC_API_BASE`
   - Assurez-vous que le backend est accessible

## Support

Si vous rencontrez des problèmes:

1. Vérifiez que MongoDB est en cours d'exécution
2. Vérifiez que le backend Express est démarré
3. Vérifiez les variables d'environnement
4. Consultez les logs du backend et du frontend