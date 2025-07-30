"use client"

import Image from "next/image"
import { useUser } from "../context/UserContext"
import { LogOut, Package, UserIcon, Waves, Star, Calendar, TrendingUp } from "lucide-react"

export default function ProfilePage() {
  const { user, orders, logout } = useUser()

  if (!user) {
    return (
      <div className="min-h-screen py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-md mx-auto">
            <div className="w-40 h-40 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <UserIcon className="w-20 h-20 text-sky-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Connexion requise</h1>
            <p className="text-gray-600 mb-8 text-lg">Connectez-vous pour accéder à votre espace personnel moderne.</p>
            <button className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium text-lg shadow-lg">
              Se connecter
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-sky-200 h-fit">
            <div className="text-center">
              <div className="relative w-36 h-36 mx-auto mb-6">
                <Image
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.name}
                  fill
                  className="object-cover rounded-full border-4 border-sky-200"
                />
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                  <Waves className="w-6 h-6 text-white" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-800 mb-2">{user.name}</h2>
              <p className="text-gray-600 mb-2">{user.email}</p>
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-sky-200">
                <Star className="w-4 h-4" />
                <span>Membre Premium</span>
              </div>

              <div className="space-y-4">
                <button className="w-full flex items-center justify-center space-x-3 py-3 px-4 bg-gradient-to-r from-sky-50 to-cyan-50 border border-sky-200 rounded-2xl hover:from-sky-100 hover:to-cyan-100 transition-all">
                  <UserIcon className="w-5 h-5 text-sky-600" />
                  <span className="font-medium text-gray-700">Modifier le profil</span>
                </button>

                <button
                  onClick={logout}
                  className="w-full flex items-center justify-center space-x-3 py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl hover:from-red-600 hover:to-red-700 transition-all shadow-lg"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Se déconnecter</span>
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 pt-8 border-t border-sky-200">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
                  <div className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                    {orders.length}
                  </div>
                  <div className="text-sm text-gray-600">Commandes</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
                  <div className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                    {orders.reduce((sum, order) => sum + order.total, 0).toFixed(0)}€
                  </div>
                  <div className="text-sm text-gray-600">Total dépensé</div>
                </div>
              </div>
            </div>
          </div>

          {/* Orders History */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-lg border border-sky-200">
            <div className="flex items-center space-x-3 mb-8">
              <Package className="w-6 h-6 text-sky-500" />
              <h2 className="text-2xl font-bold text-gray-800">Historique des commandes</h2>
              <TrendingUp className="w-6 h-6 text-cyan-500" />
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Package className="w-12 h-12 text-sky-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Aucune commande</h3>
                <p className="text-gray-600 mb-8">Vous n'avez pas encore passé de commande.</p>
                <a
                  href="/"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-6 py-3 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium shadow-lg"
                >
                  <span>Découvrir nos produits</span>
                </a>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-sky-200 rounded-2xl p-6 hover:shadow-lg transition-shadow bg-gradient-to-r from-sky-50/50 to-cyan-50/50"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-800">Commande #{order.id}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm font-medium">
                              {new Date(order.date).toLocaleDateString("fr-FR")}
                            </span>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              order.status === "Livré"
                                ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                                : "bg-sky-100 text-sky-700 border border-sky-200"
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                        {order.total.toFixed(2)} €
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      {order.items.map((item, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center text-sm bg-white p-3 rounded-xl border border-sky-200"
                        >
                          <span className="font-medium text-gray-800">
                            {item.name} <span className="text-gray-500">x{item.quantity}</span>
                          </span>
                          <span className="font-semibold text-gray-700">
                            {(item.price * item.quantity).toFixed(2)} €
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex space-x-3">
                      <button className="flex-1 bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-2 px-4 rounded-xl hover:from-sky-600 hover:to-cyan-600 transition-all text-sm font-medium shadow-lg">
                        Voir les détails
                      </button>
                      <button className="flex-1 border border-sky-300 text-gray-700 py-2 px-4 rounded-xl hover:bg-sky-50 transition-colors text-sm font-medium">
                        Télécharger facture
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
