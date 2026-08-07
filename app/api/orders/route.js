import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const ordersPath = path.join(process.cwd(), 'data', 'orders.json')

// GET - Récupérer toutes les commandes
export async function GET() {
  try {
    const data = await fs.readFile(ordersPath, 'utf8')
    const orders = JSON.parse(data)
    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur lecture commandes' }, { status: 500 })
  }
}

// POST - Créer une nouvelle commande
export async function POST(request) {
  try {
    const orderData = await request.json()
    const data = await fs.readFile(ordersPath, 'utf8')
    const orders = JSON.parse(data)
    
    const newOrder = {
      _id: Date.now().toString(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    orders.push(newOrder)
    
    await fs.writeFile(ordersPath, JSON.stringify(orders, null, 2), 'utf8')
    
    return NextResponse.json(newOrder)
  } catch (error) {
    return NextResponse.json({ error: 'Erreur création commande' }, { status: 500 })
  }
}
