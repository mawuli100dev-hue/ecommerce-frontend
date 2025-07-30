"use client"

import Image from "next/image"
import { useCart } from "../context/CartContext"
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft, CreditCard, Waves } from "lucide-react"

export default function CartPage() {
  const { state, dispatch } = useCart()

  const updateQuantity = (id: number, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  }

  const removeItem = (id: number) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id })
  }

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-md mx-auto">
            <div className="w-40 h-40 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag className="w-20 h-20 text-sky-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Votre panier est vide</h1>
            <p className="text-gray-600 mb-8 text-lg">
              Découvrez notre collection moderne et ajoutez vos produits favoris.
            </p>
            <a
              href="/"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium text-lg shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Découvrir nos produits</span>
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Waves className="w-8 h-8 text-sky-500" />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              Mon Panier
            </h1>
          </div>
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-600 font-medium flex items-center space-x-2 px-4 py-2 rounded-2xl hover:bg-red-50 transition-all border border-red-200"
          >
            <Trash2 className="w-4 h-4" />
            <span>Vider le panier</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {state.items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-3xl shadow-lg border border-sky-200">
                <div className="flex items-center space-x-6">
                  <div className="relative w-28 h-28 flex-shrink-0 rounded-2xl overflow-hidden border border-sky-200">
                    <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-800 mb-1">{item.name}</h3>
                    <p className="text-sky-600 text-sm font-medium mb-2 bg-sky-100 px-2 py-1 rounded-full inline-block border border-sky-200">
                      {item.category}
                    </p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                      {item.price.toFixed(2)} €
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3 bg-sky-50 rounded-2xl p-2 border border-sky-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-white rounded-xl transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-white rounded-xl transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-xl text-gray-800 mb-2">
                        {(item.price * item.quantity).toFixed(2)} €
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg border border-sky-200 h-fit">
            <div className="flex items-center space-x-2 mb-6">
              <Waves className="w-6 h-6 text-sky-500" />
              <h2 className="text-2xl font-bold text-gray-800">Résumé de commande</h2>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Sous-total</span>
                <span className="font-semibold">{state.total.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-gray-600">Livraison</span>
                <span className="font-semibold text-emerald-600">{state.total > 80 ? "Gratuite" : "8.99 €"}</span>
              </div>
              {state.total > 80 && (
                <div className="text-sm text-emerald-600 bg-emerald-50 p-3 rounded-2xl border border-emerald-200">
                  ✨ Félicitations ! Livraison gratuite activée
                </div>
              )}
              <div className="border-t border-sky-200 pt-4">
                <div className="flex justify-between text-2xl font-bold">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
                    {(state.total + (state.total > 80 ? 0 : 8.99)).toFixed(2)} €
                  </span>
                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-semibold text-lg flex items-center justify-center space-x-2 mb-4 shadow-lg">
              <CreditCard className="w-5 h-5" />
              <span>Procéder au paiement</span>
            </button>

            <a href="/" className="block text-center text-sky-600 hover:text-sky-700 font-medium py-2">
              Continuer mes achats
            </a>

            <div className="mt-6 pt-6 border-t border-sky-200">
              <h3 className="font-semibold text-gray-800 mb-3">Avantages AquaShop</h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>✓ Livraison express gratuite dès 80€</li>
                <li>✓ Retour gratuit sous 30 jours</li>
                <li>✓ Service client premium 24/7</li>
                <li>✓ Garantie satisfaction 100%</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
