import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

// Configuration
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tekalis.com';
const CURRENCY = 'XOF';

// Mapping des catégories locales vers Google Product Categories
const CATEGORY_MAPPING = {
  'smartphones': 'Électronique > Communication > Téléphones > Smartphones',
  'ordinateurs': 'Électronique > Ordinateurs > Ordinateurs portables',
  'accessoires': 'Électronique > Accessoires',
  'gaming': 'Électronique > Jeux vidéo > Consoles',
  'tv': 'Électronique > Téléviseurs',
  'audio': 'Électronique > Audio',
  'cameras': 'Électronique > Photographie > Appareils photo'
};

// Fonction de nettoyage XML
function escapeXml(unsafe) {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Formatage du prix selon les spécifications Meta
function formatPrice(price) {
  if (!price || isNaN(price)) return `${CURRENCY} 0.00`;
  return `${CURRENCY} ${parseFloat(price).toFixed(2)}`;
}

// Validation des champs requis
function validateProduct(product) {
  const required = ['_id', 'name', 'price', 'image'];
  const missing = required.filter(field => !product[field]);
  
  if (missing.length > 0) {
    console.warn(`Produit invalide (${product._id || 'sans ID'}): champs manquants ${missing.join(', ')}`);
    return false;
  }
  return true;
}

export async function GET(request) {
  try {
    // 1. Lire le fichier JSON de manière asynchrone
    const filePath = path.join(process.cwd(), 'data', 'products.json');
    const fileData = await fs.readFile(filePath, 'utf8');
    const products = JSON.parse(fileData);

    // 2. Filtrer les produits invalides
    const validProducts = products.filter(validateProduct);

    if (validProducts.length === 0) {
      console.error('Aucun produit valide trouvé dans le catalogue');
      return NextResponse.json(
        { error: 'Aucun produit valide disponible' },
        { status: 400 }
      );
    }

    console.log(`Génération du catalogue avec ${validProducts.length} produits valides`);

    // 3. Générer le flux XML RSS 2.0 pour Meta Ads
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Tekalis Catalogue</title>
    <link>${SITE_URL}</link>
    <description>Catalogue produits Tekalis - Smartphones, Laptops, Gaming</description>
    <language>fr</language>`;

    validProducts.forEach((product) => {
      const id = product._id || product.id;
      const title = escapeXml(product.name || product.title || '');
      const description = escapeXml(product.description || title);
      const slug = product.slug || id;
      const link = `${SITE_URL}/product/${slug}`;
      const image = product.image || (product.images && product.images[0]?.url) || '';
      const price = formatPrice(product.price);
      const salePrice = product.oldPrice ? formatPrice(product.oldPrice) : '';
      const inStock = product.stock > 0;
      const category = product.category || 'accessoires';
      const googleCategory = CATEGORY_MAPPING[category] || 'Électronique > Accessoires';

      xml += `
    <item>
      <g:id>${id}</g:id>
      <g:title><![CDATA[${title}]]></g:title>
      <g:description><![CDATA[${description}]]></g:description>
      <g:link>${link}</g:link>
      <g:image_link>${image}</g:image_link>
      <g:brand>Tekalis</g:brand>
      <g:condition>new</g:condition>
      <g:availability>${inStock ? 'in stock' : 'out of stock'}</g:availability>
      <g:price>${price}</g:price>
      ${salePrice ? `<g:sale_price>${salePrice}</g:sale_price>` : ''}
      <g:product_type>${escapeXml(category)}</g:product_type>
      <g:google_product_category>${escapeXml(googleCategory)}</g:google_product_category>
      <g:shipping>
        <g:country>SN</g:country>
        <g:service>Standard</g:service>
        <g:price>${CURRENCY} 0.00</g:price>
      </g:shipping>
    </item>`;
    });

    xml += `
  </channel>
</rss>`;

    // 4. Renvoyer le fichier XML avec les bons headers
    return new NextResponse(xml, {
      status: 200,
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch (error) {
    console.error('Erreur lors de la génération du catalogue:', error);
    return NextResponse.json(
      { error: 'Erreur serveur lors de la génération du catalogue', details: error.message },
      { status: 500 }
    );
  }
}