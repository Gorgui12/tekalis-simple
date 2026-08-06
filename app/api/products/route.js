import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const productsPath = path.join(process.cwd(), 'data', 'products.json')

// GET - Récupérer tous les produits
export async function GET() {
  try {
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    return NextResponse.json(products)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lecture produits' }, { status: 500 })
  }
}

// POST - Ajouter un produit
export async function POST(request) {
  try {
    const newProduct = await request.json()
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    
    products.push(newProduct)
    
    await fs.writeFile(productsPath, JSON.stringify(products, null, 2), 'utf8')
    
    return NextResponse.json(newProduct)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur ajout produit' }, { status: 500 })
  }
}
