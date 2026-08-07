# Tekalis Simple - Site E-commerce Simplifié

Version simplifiée et optimisée pour la conversion du site Tekalis.

## 🎯 Changements majeurs

### Architecture
- **Suppression du backend Express séparé** - Tout est maintenant dans Next.js
- **Suppression du monorepo** - Structure simple à la racine
- **Données en JSON local** - Plus besoin de base de données MongoDB
- **Panier avec localStorage** - Persistance côté client

### UI/UX Optimisé pour la Conversion
- **Badge d'urgence animé** - "OFFRE LIMITÉE -30%" sur la page d'accueil
- **Social proof** - "+500 clients satisfaits", "4.8/5 avis"
- **Témoignages clients** - 3 avis visibles pour la confiance
- **CTA multiples** - Boutons WhatsApp et produits mis en avant
- **Sections optimisées** - Nouveautés et Meilleures ventes avec design distinctif
- **Features de confiance** - Livraison gratuite, garantie, support, paiement flexible
- **Catégories en scroll horizontal sur mobile** - Meilleure expérience mobile

### Fonctionnalités NON incluses (version simplifiée)
- ❌ **Pas de configurateur PC** - Supprimé pour simplifier
- ❌ **Pas d'authentification utilisateurs** - Pas de login/register fonctionnel
- ❌ **Pas de dashboard client** - Pas d'historique de commandes
- ❌ **Pas de blog** - Simplifié pour focus sur les produits
- ❌ **Pas de wishlist** - Supprimé pour simplifier

**Note:** Ces fonctionnalités pourront être ajoutées plus tard si nécessaire.

## � Administration

Un panneau d'administration simple est disponible pour gérer les produits.

### Accès à l'admin
- URL: `/admin`
- Mot de passe par défaut: `tekalis2024` (à changer dans `app/admin/page.jsx`)

### Fonctionnalités de l'admin
- ✅ **Ajouter** des produits
- ✅ **Modifier** des produits existants
- ✅ **Supprimer** des produits
- ✅ **Rechercher** des produits
- ✅ **Gérer le stock** et les prix
- ✅ **Mettre en avant** les produits (featured)

### Comment ça marche
- L'admin utilise des API Routes Next.js (`app/api/products/`)
- Les modifications sont sauvegardées directement dans `data/products.json`
- Pas besoin de base de données - tout est en fichier JSON local

### Sécurité
⚠️ **Important:** L'authentification actuelle est basique (mot de passe en clair dans le code). Pour la production:
- Changez le mot de passe par défaut
- Ajoutez une vraie authentification (NextAuth.js, Clerk, etc.)
- Protégez les API routes avec des tokens JWT

## 📊 Import Excel en Masse

Pour ajouter plusieurs produits rapidement:

1. Cliquez sur **"Template Excel"** dans l'admin pour télécharger un template
2. Remplissez le fichier Excel avec vos produits
3. Cliquez sur **"Import Excel"** pour uploader le fichier

**Champs supportés (en français ou anglais):**
- Nom du produit / name
- Catégorie / category
- Prix (FCFA) / price
- Ancien prix / oldPrice
- URL image / image
- Description / description
- Stock / stock
- Mis en avant / isFeatured (oui/non)
- Note / rating
- Nombre avis / ratingCount
- Ventes / salesCount

## 📦 Gestion des Commandes

Le système de commandes est maintenant complet:

### Pour les clients
- Panier avec localStorage
- Formulaire de commande complet
- Confirmation de commande
- Paiement à la livraison accepté

### Pour l'admin
- Liste de toutes les commandes
- Changement de statut (En attente, Confirmée, Expédiée, Livrée, Annulée)
- Détails complets de chaque commande
- Sauvegarde automatique dans `data/orders.json`

## 🔍 SEO Maintenu

Le SEO est préservé et optimisé:

- ✅ **Sitemap automatique** - Généré dynamiquement pour tous les produits et catégories
- ✅ **Robots.txt** - Bloque l'accès à /api/ et /admin/ pour la sécurité
- ✅ **Metadata** - Titres, descriptions, keywords optimisés
- ✅ **OpenGraph** - Partage social optimisé
- ✅ **Schema.org** - Données structurées pour Google
- ✅ **Google Search Console** - Compatible (sitemap à https://tekalis.com/sitemap.xml)

**Note:** Changez l'URL de base dans:
- `app/layout.jsx` (metadataBase)
- `app/sitemap.js` (baseUrl)
- `app/robots.js` (sitemap URL)

## �🚀 Déploiement (SIMPLIFIÉ)

### Option 1: Vercel (Recommandé - Gratuit)

1. **Installer Vercel CLI**
```bash
npm install -g vercel
```

2. **Déployer**
```bash
vercel
```
Suivez les instructions. C'est automatique et gratuit!

3. **Déploiement automatique avec Git**
```bash
git init
git add .
git commit -m "Initial commit"
# Push vers GitHub/GitLab
# Connecter votre repo sur vercel.com
```

### Option 2: Netlify (Gratuit)

1. **Installer Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build et déploiement**
```bash
npm run build
netlify deploy --prod
```

### Option 3: VPS (DigitalOcean, Hetzner, etc.)

1. **Installer Node.js sur le serveur**

2. **Uploader les fichiers** (via FTP, Git, etc.)

3. **Installer les dépendances**
```bash
npm install --production
```

4. **Build**
```bash
npm run build
```

5. **Démarrer en production**
```bash
npm start
```

6. **Avec PM2 (recommandé pour production)**
```bash
npm install -g pm2
pm2 start npm --name "tekalis" -- start
pm2 save
pm2 startup
```

## 📦 Commandes locales

```bash
# Développement
npm run dev

# Build pour production
npm run build

# Démarrer en production
npm start

# Linter
npm run lint
```

## 🔧 Configuration

### Modifier les produits
Éditez `data/products.json` pour ajouter/modifier/supprimer des produits.

### Modifier les informations de contact
- **Navbar**: `components/Navbar.jsx`
- **Footer**: `components/Footer.jsx`
- **Contact**: `app/contact/page.jsx`

### Modifier le numéro WhatsApp
Recherchez `221786346946` dans tout le projet et remplacez par votre numéro.

## 🎨 Personnalisation

### Couleurs
Modifiez les couleurs dans `tailwind.config.ts` ou directement dans les composants.

### Images
Les produits utilisent des images Unsplash. Remplacez-les par vos propres images dans `data/products.json`.

## 📈 SEO

Le site inclut:
- **Metadata optimisées** pour chaque page
- **Schema.org** (Store, Organization)
- **Sitemap automatique** (`app/sitemap.js`)
- **Robots.txt** (`app/robots.js`)

## 🔐 Sécurité

- Pas de backend exposé = moins de vulnérabilités
- Pas de base de données = pas de SQL injection
- Données statiques = performances maximales

## 📝 Notes importantes

### Backend Express
**L'ancien backend Express (`tekalis-backend`) n'est plus utilisé.** Toutes les fonctionnalités sont maintenant intégrées dans Next.js avec des données JSON locales.

### Base de données
**MongoDB n'est plus nécessaire.** Les produits sont stockés dans `data/products.json`. Pour une vraie base de données plus tard, vous pouvez ajouter une API Next.js ou utiliser un service comme Supabase/Firebase.

### Panier
Le panier utilise `localStorage` pour persister les données. Pour un panier multi-appareils, vous devrez ajouter un système d'authentification et une API.

## 🆘 Support

Pour toute question, contactez sur WhatsApp: +221 78 634 69 46
