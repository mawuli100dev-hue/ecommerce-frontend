"use client"

import Image from "next/image"
import { useUser } from "../context/UserContext"
import { LogOut, Package, UserIcon } from "lucide-react"

export default function ProfilePage() {
  const { user, orders, logout } = useUser()

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Connexion requise</h1>
          <p className="text-gray-600 mb-8">Veuillez vous connecter pour accéder à votre profil.</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Se connecter
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <Image
                src={user.avatar || "/placeholder.svg"}
                alt={user.name}
                fill
                className="object-cover rounded-full"
              />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">{user.name}</h2>
            <p className="text-gray-600 mb-6">{user.email}</p>

            <div className="space-y-3">
              <button className="w-full flex items-center justify-center space-x-2 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <UserIcon className="w-4 h-4" />
                <span>Modifier le profil</span>
              </button>

              <button
                onClick={logout}
                className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Se déconnecter</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center space-x-2 mb-6">
            <Package className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800">Historique des commandes</h2>
          </div>

          {orders.length === 0 ? (
            <p className="text-gray-600">Aucune commande pour le moment.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold">Commande #{order.id}</h3>
                      <p className="text-gray-600 text-sm">{new Date(order.date).toLocaleDateString("fr-FR")}</p>
                    </div>
                    <span className="font-bold text-blue-600">{order.total.toFixed(2)} €</span>
                  </div>

                  <div className="space-y-2">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span>
                          {item.name} x{item.quantity}
                        </span>
                        <span>{(item.price * item.quantity).toFixed(2)} €</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Voir les détails</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
