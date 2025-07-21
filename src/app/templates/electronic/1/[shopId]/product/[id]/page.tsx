"use client"

import { useState } from "react"
import Image from "next/image"
import { useParams } from "next/navigation"
import { products } from "../../data/products"
import { useCart } from "../../context/CartContext"
import { Minus, Plus, ShoppingCart } from "lucide-react"
import StarRating from "../../components/StarRating"
import CommentBadge from "../../components/CommentBadge"
import ReviewSection from "../../components/ReviewSection"

export default function ProductPage() {
  const params = useParams()
  const { dispatch } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)

  const product = products.find((p) => p.id === Number.parseInt(params.id as string))

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Produit non trouvé</h1>
          <p className="text-gray-600">Le produit que vous recherchez n'existe pas.</p>
        </div>
      </div>
    )
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change))
  }

  const handleAddToCart = () => {
    setIsAdding(true)
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: "ADD_TO_CART", payload: product })
    }

    setTimeout(() => {
      setIsAdding(false)
    }, 1000)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative h-96 lg:h-[500px]">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-blue-600 font-medium mb-2">{product.category}</p>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>

            {/* Avis étoilés et badge commentaires */}
            <div className="flex items-center space-x-4 mb-4">
              <StarRating rating={product.rating} size="md" showRating={true} reviewCount={product.reviewCount} />
              <CommentBadge count={product.reviewCount} size="md" />
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>
          </div>

          <div className="text-3xl font-bold text-blue-600">{product.price.toFixed(2)} €</div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-lg text-white font-semibold transition-colors ${
                isAdding ? "bg-green-500" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{isAdding ? "Ajouté au panier!" : "Ajouter au panier"}</span>
            </button>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold text-gray-800 mb-2">Informations produit</h3>
            <ul className="text-gray-600 space-y-1">
              <li>• Livraison gratuite dès 50€</li>
              <li>• Retour gratuit sous 30 jours</li>
              <li>• Garantie constructeur</li>
              <li>• Service client 7j/7</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Section des avis */}
      <ReviewSection reviews={product.reviews || []} rating={product.rating} reviewCount={product.reviewCount} />
    </div>
  )
}
