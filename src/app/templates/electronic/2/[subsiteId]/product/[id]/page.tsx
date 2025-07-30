"use client"

import { useState } from "react"
import Image from "next/image"
import { useParams } from "next/navigation"
import { products } from "../../data/products"
import { useCart } from "../../context/CartContext"
import { Minus, Plus, ShoppingBag, Heart, Share2, Shield, Truck, RotateCcw, Sparkles, Star } from "lucide-react"
import StarRating from "../../components/StarRating"
import CommentBadge from "../../components/CommentBadge"
import ReviewSection from "../../components/ReviewSection"

export default function ProductPage() {
  const params = useParams()
  const { dispatch } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [isAdding, setIsAdding] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)

  const product = products.find((p) => p.id === Number.parseInt(params.id as string))

  if (!product) {
    return (
      <div className="container mx-auto px-6 py-16">
        <div className="text-center max-w-md mx-auto">
          <div className="w-32 h-32 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="w-16 h-16 text-sky-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Produit introuvable</h1>
          <p className="text-gray-600 mb-8 text-lg">
            Le produit que vous recherchez n'existe pas ou n'est plus disponible.
          </p>
          <a
            href="/"
            className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium shadow-lg"
          >
            Retour à l'accueil
          </a>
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

  const images = [product.image, product.image, product.image] // Simulated multiple images

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative h-96 lg:h-[600px] rounded-3xl overflow-hidden bg-gradient-to-br from-sky-100 to-cyan-100 border border-sky-200">
              <Image
                src={images[selectedImage] || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
              />
              {product.badge && (
                <div className="absolute top-6 left-6 bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                  {product.badge}
                </div>
              )}
              {product.isNew && (
                <div className="absolute top-6 right-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-1 shadow-lg">
                  <Sparkles className="w-4 h-4" />
                  <span>Nouveau</span>
                </div>
              )}
              {product.isFeatured && (
                <div className="absolute bottom-6 left-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-2 rounded-full text-sm font-medium flex items-center space-x-1 shadow-lg">
                  <Star className="w-4 h-4" />
                  <span>Sélection</span>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedImage === index ? "border-sky-500 scale-105" : "border-sky-200 hover:border-sky-400"
                  }`}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <span className="bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-700 px-4 py-2 rounded-full text-sm font-medium border border-sky-200">
                  {product.category}
                </span>
                <CommentBadge count={product.reviewCount} size="md" />
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

              <div className="flex items-center space-x-4 mb-6">
                <StarRating rating={product.rating} size="lg" showRating={true} reviewCount={product.reviewCount} />
              </div>

              <p className="text-gray-600 text-lg leading-relaxed mb-6">{product.description}</p>
            </div>

            <div className="text-4xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent mb-8">
              {product.price.toFixed(2)} €
            </div>

            {/* Quantity & Add to Cart */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Quantité</label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="p-3 border border-sky-300 rounded-2xl hover:bg-sky-50 transition-colors"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="text-2xl font-semibold w-16 text-center">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="p-3 border border-sky-300 rounded-2xl hover:bg-sky-50 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className={`flex-1 flex items-center justify-center space-x-3 py-4 px-6 rounded-2xl text-white font-semibold text-lg transition-all shadow-lg ${
                    isAdding
                      ? "bg-emerald-500 scale-95"
                      : "bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 hover:scale-105 hover:shadow-xl"
                  }`}
                >
                  <ShoppingBag className="w-6 h-6" />
                  <span>{isAdding ? "Ajouté au panier!" : "Ajouter au panier"}</span>
                </button>

                <button className="p-4 border border-sky-300 rounded-2xl hover:bg-sky-50 transition-colors">
                  <Heart className="w-6 h-6 text-sky-600" />
                </button>

                <button className="p-4 border border-sky-300 rounded-2xl hover:bg-sky-50 transition-colors">
                  <Share2 className="w-6 h-6 text-sky-600" />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-sky-200">
              <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
                <Shield className="w-6 h-6 text-sky-500" />
                <div>
                  <p className="font-semibold text-sm">Garantie Premium</p>
                  <p className="text-xs text-gray-600">2 ans inclus</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
                <Truck className="w-6 h-6 text-sky-500" />
                <div>
                  <p className="font-semibold text-sm">Livraison Express</p>
                  <p className="text-xs text-gray-600">24-48h gratuite</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
                <RotateCcw className="w-6 h-6 text-sky-500" />
                <div>
                  <p className="font-semibold text-sm">Retour Facile</p>
                  <p className="text-xs text-gray-600">30 jours gratuit</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewSection reviews={product.reviews || []} rating={product.rating} reviewCount={product.reviewCount} />
      </div>
    </div>
  )
}
