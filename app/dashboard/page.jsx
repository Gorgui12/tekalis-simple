import Link from 'next/link'
import { LayoutDashboard, MessageCircle, ShoppingBag, Home } from 'lucide-react'

export default function DashboardPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-8">
          <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <LayoutDashboard className="text-purple-600" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Espace Client</h1>
          <p className="text-gray-600">
            Dans cette version simplifiée, le dashboard client n'est pas encore disponible.
          </p>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-blue-50 rounded-xl p-4">
            <p className="text-sm text-gray-700">
              <strong>Pour voir vos commandes:</strong> Dans cette version, les commandes sont traitées directement via WhatsApp après le checkout.
            </p>
          </div>
          
          <div className="bg-green-50 rounded-xl p-4">
            <p className="text-sm text-gray-700">
              <strong>Pour suivre votre commande:</strong> Contactez-nous sur WhatsApp avec votre numéro de commande.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Link
            href="/products"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
          >
            <ShoppingBag size={20} />
            Voir les produits
          </Link>
          
          <a
            href="https://wa.me/221786346946"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            Suivre ma commande sur WhatsApp
          </a>
          
          <Link
            href="/"
            className="w-full border-2 border-gray-300 hover:border-gray-400 text-gray-700 py-3 rounded-xl font-bold transition flex items-center justify-center gap-2"
          >
            <Home size={20} />
            Retour à l'accueil
          </Link>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Un dashboard complet avec historique de commandes sera ajouté dans une future mise à jour.
        </p>
      </div>
    </div>
  )
}
