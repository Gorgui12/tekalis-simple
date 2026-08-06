"use client"

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tekalis
            </h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Votre boutique en ligne de confiance au Sénégal. 
              Produits de qualité, livraison rapide et service client exceptionnel.
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:contact@tekalis.com" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition">
                <Mail className="text-blue-400" size={16} />
                contact@tekalis.com
              </a>
              <a href="tel:+221786346946" className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition">
                <Phone className="text-green-400" size={16} />
                +221 78 634 69 46
              </a>
              <div className="flex items-start gap-2 text-gray-300">
                <MapPin className="text-red-400 mt-1 flex-shrink-0" size={16} />
                <span>Dakar, Sénégal</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Liens rapides</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-blue-400 transition">Accueil</Link></li>
              <li><Link href="/products" className="text-gray-300 hover:text-blue-400 transition">Tous les produits</Link></li>
              <li><Link href="/products?sort=newest" className="text-gray-300 hover:text-blue-400 transition">Nouveautés</Link></li>
              <li><Link href="/products?sort=popular" className="text-gray-300 hover:text-blue-400 transition">Promotions</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-blue-400 transition">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-bold mb-4">Service client</h4>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-gray-300 hover:text-blue-400 transition">Nous contacter</Link></li>
              <li><Link href="/livraison" className="text-gray-300 hover:text-blue-400 transition">Livraison</Link></li>
              <li><Link href="/retours" className="text-gray-300 hover:text-blue-400 transition">Retours</Link></li>
              <li><Link href="/garanties" className="text-gray-300 hover:text-blue-400 transition">Garanties</Link></li>
              <li><Link href="/cgv" className="text-gray-300 hover:text-blue-400 transition">CGV</Link></li>
            </ul>
            <div className="mt-6 bg-white/10 rounded-lg p-4">
              <p className="text-sm text-gray-300">
                Lun - Ven: 9h - 18h<br />
                Sam: 9h - 13h
              </p>
            </div>
          </div>

          {/* Social & Payment */}
          <div>
            <h4 className="text-lg font-bold mb-4">Suivez-nous</h4>
            <div className="flex gap-3 mb-6">
              <a href="https://facebook.com/tekalis" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full flex items-center justify-center transition">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com/_tekalis_" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-pink-600 rounded-full flex items-center justify-center transition">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com/tekalis" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/10 hover:bg-blue-400 rounded-full flex items-center justify-center transition">
                <Twitter size={20} />
              </a>
            </div>
            <h4 className="text-lg font-bold mb-3">Moyens de paiement</h4>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/10 px-3 py-1 rounded text-xs">Wave</span>
              <span className="bg-white/10 px-3 py-1 rounded text-xs">Orange Money</span>
              <span className="bg-white/10 px-3 py-1 rounded text-xs">Free Money</span>
              <span className="bg-white/10 px-3 py-1 rounded text-xs">Espèces</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <span>© {currentYear} Tekalis. Tous droits réservés.</span>
            <div className="flex gap-4">
              <Link href="/mentions-legales" className="hover:text-blue-400 transition">Mentions légales</Link>
              <Link href="/politique" className="hover:text-blue-400 transition">Confidentialité</Link>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full shadow-lg transition transform hover:scale-110 flex items-center justify-center z-40"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}
