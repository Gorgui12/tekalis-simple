import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const productsPath = path.join(process.cwd(), 'data', 'products.json')

// POST - Importer plusieurs produits en masse
export async function POST(request) {
  try {
    const newProducts = await request.json()
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    
    // Ajouter les nouveaux produits
    products.push(...newProducts)
    
    await fs.writeFile(productsPath, JSON.stringify(products, null, 2), 'utf8')
    
    return NextResponse.json({ success: true, count: newProducts.length })
  } catch (error) {
    return NextResponse.json({ error: 'Erreur import produits' }, { status: 500 })
  }
}
