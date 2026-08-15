"use client"

import { useState, useEffect } from 'react'
import products from '@/data/products.json'
import ProductCard from '@/components/ProductCard'
import { Truck, Shield, Headphones, CreditCard, ArrowRight, Smartphone, Laptop, Gamepad2, Tv, Camera, HeadphonesIcon, Clock, CheckCircle2, Flame, Zap } from 'lucide-react'

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [bestSellers, setBestSellers] = useState([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const featured = products.filter(p => p.isFeatured).slice(0, 8)
    const best = [...products].sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0)).slice(0, 8)
    setFeaturedProducts(featured)
    setBestSellers(best)
  }, [])

  if (!mounted) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>

  const categories = [
    { name: 'Smartphones', icon: Smartphone, slug: 'smartphones', color: 'from-blue-500 to-cyan-500', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop' },
    { name: 'Laptops', icon: Laptop, slug: 'laptops', color: 'from-indigo-500 to-purple-500', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop' },
    { name: 'Gaming', icon: Gamepad2, slug: 'gaming', color: 'from-purple-500 to-pink-500', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=400&fit=crop' },
    { name: 'TV & Audio', icon: Tv, slug: 'tv', color: 'from-red-500 to-orange-500', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop' },
    { name: 'Caméras', icon: Camera, slug: 'cameras', color: 'from-green-500 to-teal-500', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop' },
    { name: 'Audio', icon: HeadphonesIcon, slug: 'audio', color: 'from-yellow-500 to-orange-500', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop' },
  ]

  if (!mounted) return <div className="min-h-screen flex items-center justify-center">Chargement...</div>

  return (
    <div className="min-h-screen">
      {/* Hero Section - Plus vivant avec vraies images */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1920&h=1080&fit=crop" 
            alt="Tech products" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-24 pb-16">
          <div className="max-w-4xl">
            {/* Badge promo */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-6 animate-pulse shadow-lg">
              <Flame className="size-4" />
              PROMO SPÉCIALE -30% sur smartphones
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              La Tech Premium au 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400"> Sénégal</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed">
              Smartphones, Laptops, Gaming & Accessoires certifiés. 
              <span className="text-white font-semibold"> Qualité garantie, prix imbattables.</span>
            </p>
            
            {/* Features rapides */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Truck className="text-green-400" size={20} />
                <span className="text-white text-sm font-medium">Livraison gratuite Dakar</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Shield className="text-blue-400" size={20} />
                <span className="text-white text-sm font-medium">Garantie 12 mois</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <CreditCard className="text-purple-400" size={20} />
                <span className="text-white text-sm font-medium">Paiement à la livraison</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/products"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:shadow-blue-500/50 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Zap className="size-5" />
                Découvrir les offres
              </a>
              <a
                href="https://wa.me/221786346946"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                💬 WhatsApp Direct
              </a>
            </div>
            
            {/* Social proof */}
            <div className="mt-8 flex items-center gap-6 text-gray-300">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full border-2 border-white/20 flex items-center justify-center text-white text-xs font-bold">
                      {i + 1}
                    </div>
                  ))}
                </div>
                <span className="text-sm">+500 clients heureux</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span className="text-sm">4.9/5 avis</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Scroll horizontal sur mobile */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Parcourir par catégorie
        </h2>
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide snap-x snap-mandatory">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <a key={category.slug} href={`/category/${category.slug}`} className="group flex-shrink-0 snap-start">
                <div className="relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden w-32 h-32 sm:w-40 sm:h-40 md:w-full md:aspect-square">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-90 transition-opacity`}></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-2 sm:p-4">
                    <Icon size={24} className="mb-1 sm:mb-2 sm:size-40 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-center text-xs sm:text-sm">{category.name}</h3>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* Featured Products - Optimisé pour conversion */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
              <Zap className="text-yellow-500" size={32} />
              Nouveautés
            </h2>
            <p className="text-gray-600 mt-1">Les derniers produits arrivés</p>
          </div>
          <a href="/products?sort=newest" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 transition">
            Voir tout <ArrowRight size={20} />
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers - Section haute conversion */}
      <section className="bg-gradient-to-br from-orange-50 to-red-50 py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Flame className="text-orange-500" size={32} />
                Meilleures ventes
              </h2>
              <p className="text-gray-600 mt-1">Les produits les plus populaires</p>
            </div>
            <a href="/products?sort=popular" className="text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-lg hover:bg-orange-100 transition">
              Voir tout <ArrowRight size={20} />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features - Optimisé pour la confiance */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition border border-gray-100">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Truck className="text-blue-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Livraison GRATUITE</h3>
            <p className="text-sm text-gray-600">À Dakar sous 24-48h</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition border border-gray-100">
            <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Shield className="text-green-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Garantie 12 mois</h3>
            <p className="text-sm text-gray-600">Sur tous les produits</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition border border-gray-100">
            <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Headphones className="text-purple-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Support WhatsApp</h3>
            <p className="text-sm text-gray-600">Réponse en 5 min</p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition border border-gray-100">
            <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <CreditCard className="text-orange-600" size={32} />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Paiement flexible</h3>
            <p className="text-sm text-gray-600">À la livraison accepté</p>
          </div>
        </div>
      </section>

      {/* Social Proof - Témoignages */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Ce que disent nos clients</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Moussa S.", rating: 5, text: "Livraison super rapide! iPhone reçu en 24h. Je recommande à 100%." },
              { name: "Fatou D.", rating: 5, text: "MacBook impeccable, prix imbattable. Service client au top sur WhatsApp." },
              { name: "Ibrahima N.", rating: 5, text: "PS5 reçue en parfait état. Paiement à la livraison sans souci. Merci Tekalis!" }
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4">"{review.text}"</p>
                <p className="font-semibold text-gray-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final - Ultra conversion */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Clock size={16} />
              Réponse garantie en 5 minutes
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hésitez encore? On vous aide!</h2>
            <p className="text-lg md:text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Notre équipe d'experts est disponible sur WhatsApp pour vous conseiller gratuitement et trouver le produit parfait pour vous.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/221786346946"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                💬 Discuter sur WhatsApp
              </a>
              <a
                href="/products"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-xl hover:shadow-2xl transform hover:scale-105"
              >
                <Zap size={20} />
                Voir les produits
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
