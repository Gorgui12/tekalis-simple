"use client"

import { useState, useEffect } from 'react'
import products from '@/data/products.json'
import { ShoppingCart, Star, Truck, Shield, RotateCcw } from 'lucide-react'
import { formatPrice } from '@/lib/utils'
import ProductCard from '@/components/ProductCard'

export default function ProductPage({ params }) {
  const [product, setProduct] = useState(null)
  const [mounted, setMounted] = useState(false)
  const [slug, setSlug] = useState(null)

  useEffect(() => {
    const getSlug = async () => {
      const resolvedParams = await params
      setSlug(resolvedParams.slug)
    }
    getSlug()
  }, [params])

  useEffect(() => {
    if (!slug) return
    setMounted(true)
    const foundProduct = products.find(p => p.slug === slug)
    setProduct(foundProduct)
  }, [slug])

  if (!mounted) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>
  
  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-xl text-gray-600">Produit non trouvé</p>
      </div>
    )
  }

  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  const relatedProducts = products
    .filter(p => p.category === product.category && p._id !== product._id)
    .slice(0, 4)

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find(item => item._id === product._id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({ ...product, quantity: 1 })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cart-updated'))
    alert('Produit ajouté au panier!')
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-600">
          <span>Accueil</span> / <span className="capitalize">{product.category}</span> / <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-cover"
            />
          </div>

          {/* Product Info */}
          <div>
            <p className="text-sm text-blue-600 font-semibold uppercase mb-2">{product.category}</p>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.floor(product.rating?.average || 0) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">({product.rating?.count || 0} avis)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-blue-600">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">{formatPrice(product.oldPrice)}</span>
                    <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">-{discount}%</span>
                  </>
                )}
              </div>
              <p className="text-sm text-green-600 mt-1">En stock ({product.stock} disponibles)</p>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-8 leading-relaxed">{product.description || 'Description non disponible'}</p>

            {/* Actions */}
            <div className="mb-8">
              <button
                onClick={addToCart}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] flex items-center justify-center gap-3"
              >
                <ShoppingCart size={24} />
                Ajouter au panier
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Truck className="text-blue-600 mb-2" size={24} />
                <p className="text-xs font-semibold text-gray-900">Livraison rapide</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <Shield className="text-green-600 mb-2" size={24} />
                <p className="text-xs font-semibold text-gray-900">Garantie 12 mois</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-gray-50 rounded-xl">
                <RotateCcw className="text-purple-600 mb-2" size={24} />
                <p className="text-xs font-semibold text-gray-900">Retour gratuit</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Produits similaires</h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
