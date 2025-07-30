export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">
                AquaShop
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Votre boutique moderne pour une expérience shopping rafraîchissante et inspirante.
            </p>
            <div className="flex space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                <span className="text-white text-sm font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                <span className="text-white text-sm font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                <span className="text-white text-sm font-bold">i</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg text-sky-400">Navigation</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="/" className="hover:text-sky-400 transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="/categories" className="hover:text-sky-400 transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="/new" className="hover:text-sky-400 transition-colors">
                  Nouveautés
                </a>
              </li>
              <li>
                <a href="/featured" className="hover:text-sky-400 transition-colors">
                  Sélection
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg text-sky-400">Support</h4>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="/help" className="hover:text-sky-400 transition-colors">
                  Centre d'aide
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-sky-400 transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="/shipping" className="hover:text-sky-400 transition-colors">
                  Livraison
                </a>
              </li>
              <li>
                <a href="/returns" className="hover:text-sky-400 transition-colors">
                  Retours
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg text-sky-400">Newsletter</h4>
            <p className="text-gray-400 mb-4">Restez informé de nos dernières nouveautés et offres exclusives.</p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              />
              <button className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-3 rounded-xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium shadow-lg">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 AquaShop. Tous droits réservés. | Politique de confidentialité | Conditions d'utilisation</p>
        </div>
      </div>
    </footer>
  )
}
