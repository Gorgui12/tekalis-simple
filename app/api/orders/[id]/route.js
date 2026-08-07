import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const ordersPath = path.join(process.cwd(), 'data', 'orders.json')

// GET - Récupérer une commande par ID
export async function GET(request, { params }) {
  try {
    const { id } = params
    const data = await fs.readFile(ordersPath, 'utf8')
    const orders = JSON.parse(data)
    
    const order = orders.find(o => o._id === id)
    
    if (!order) {
      return NextResponse.json({ error: 'Commande non trouvée' }, { status: 404 })
    }
    
    return NextResponse.json(order)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lecture commande' }, { status: 500 })
  }
}

// PUT - Modifier une commande (statut)
export async function PUT(request, { params }) {
  try {
    const { id } = params
    const updates = await request.json()
    const data = await fs.readFile(ordersPath, 'utf8')
    const orders = JSON.parse(data)
    
    const index = orders.findIndex(o => o._id === id)
    
    if (index === -1) {
      return NextResponse.json({ error: 'Commande non trouvée' }, { status: 404 })
    }
    
    orders[index] = {
      ...orders[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    }
    
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), 'utf8')
    
    return NextResponse.json(orders[index])
  } catch (error) {
    return NextResponse.json({ error: 'Erreur modification commande' }, { status: 500 })
  }
}

// DELETE - Supprimer une commande
export async function DELETE(request, { params }) {
  try {
    const { id } = params
    const data = await fs.readFile(ordersPath, 'utf8')
    const orders = JSON.parse(data)
    
    const filteredOrders = orders.filter(o => o._id !== id)
    
    if (filteredOrders.length === orders.length) {
      return NextResponse.json({ error: 'Commande non trouvée' }, { status: 404 })
    }
    
    await fs.writeFile(ordersPath, JSON.stringify(filteredOrders, null, 2), 'utf8')
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Erreur suppression commande' }, { status: 500 })
  }
}
