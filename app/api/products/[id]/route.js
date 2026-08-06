import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const productsPath = path.join(process.cwd(), 'data', 'products.json')

// GET - Récupérer un produit par ID
export async function GET(request, { params }) {
  try {
    const { id } = params
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    
    const product = products.find(p => p._id === id)
    
    if (!product) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }
    
    return NextResponse.json(product)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lecture produit' }, { status: 500 })
  }
}

// PUT - Modifier un produit
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const updatedProduct = await request.json()
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    
    const index = products.findIndex(p => p._id === id)
    
    if (index === -1) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }
    
    products[index] = updatedProduct
    
    await fs.writeFile(productsPath, JSON.stringify(products, null, 2), 'utf8')
    
    return NextResponse.json(updatedProduct)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur modification produit' }, { status: 500 })
  }
}

// DELETE - Supprimer un produit
export async function DELETE(request, { params }) {
  try {
    const { id } = params
    const data = await fs.readFile(productsPath, 'utf8')
    const products = JSON.parse(data)
    
    const filteredProducts = products.filter(p => p._id !== id)
    
    if (filteredProducts.length === products.length) {
      return NextResponse.json({ error: 'Produit non trouvé' }, { status: 404 })
    }
    
    await fs.writeFile(productsPath, JSON.stringify(filteredProducts, null, 2), 'utf8')
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erreur suppression produit' }, { status: 500 })
  }
}
