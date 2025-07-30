"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "../context/CartContext"
import { useCart } from "../context/CartContext"
import { ShoppingBag, Heart, Eye, Sparkles, Star } from "lucide-react"
import { useState } from "react"
import StarRating from "./StarRating"
import CommentBadge from "./CommentBadge"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)
    dispatch({ type: "ADD_TO_CART", payload: product })

    setTimeout(() => {
      setIsAdding(false)
    }, 600)
  }

  return (
    <div
      className="group bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-sky-100 hover:border-sky-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden">
        <Link href={`/product/${product.id}`}>
          <div className="relative h-64 w-full">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {product.badge && (
              <div className="absolute top-3 left-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-lg">
                {product.badge}
              </div>
            )}
            {product.isNew && (
              <div className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Nouveau</span>
              </div>
            )}
            {product.isFeatured && (
              <div className="absolute bottom-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                <Star className="w-3 h-3" />
                <span>Sélection</span>
              </div>
            )}
          </div>
        </Link>

        {/* Overlay Actions */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent flex items-center justify-center space-x-3 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
        >
          <button className="p-3 bg-white/95 rounded-full hover:bg-white transition-colors shadow-lg hover:scale-110">
            <Heart className="w-5 h-5 text-sky-600" />
          </button>
          <Link
            href={`/product/${product.id}`}
            className="p-3 bg-white/95 rounded-full hover:bg-white transition-colors shadow-lg hover:scale-110"
          >
            <Eye className="w-5 h-5 text-sky-600" />
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-sky-600 bg-sky-100 px-3 py-1 rounded-full border border-sky-200">
            {product.category}
          </span>
          <CommentBadge count={product.reviewCount} size="sm" />
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 text-gray-800 hover:text-sky-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <StarRating rating={product.rating} size="sm" showRating={true} reviewCount={product.reviewCount} />

        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              {product.price.toFixed(2)} €
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl font-medium transition-all duration-300 shadow-lg ${
              isAdding
                ? "bg-emerald-500 text-white scale-95"
                : "bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white hover:scale-105 hover:shadow-xl"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">{isAdding ? "Ajouté!" : "Ajouter"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
