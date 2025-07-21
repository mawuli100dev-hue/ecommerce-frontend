"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import type { Product } from "../context/CartContext"
import { useCart } from "../context/CartContext"
import { ShoppingCart } from "lucide-react"
import { useState } from "react"
import StarRating from "./StarRating"
import CommentBadge from "./CommentBadge"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { dispatch } = useCart()
  const [isAdding, setIsAdding] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    setIsAdding(true)
    dispatch({ type: "ADD_TO_CART", payload: product })

    setTimeout(() => {
      setIsAdding(false)
    }, 500)
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/product/${product.id}`}>
        <div className="relative h-48 w-full">
          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
        </div>
      </Link>

      <div className="p-4">
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 transition-colors">{product.name}</h3>
        </Link>

        <p className="text-gray-600 text-sm mb-3">{product.category}</p>

        {/* Avis étoilés et badge commentaires */}
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={product.rating} size="sm" showRating={true} reviewCount={product.reviewCount} />
          <CommentBadge count={product.reviewCount} size="sm" />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">{product.price.toFixed(2)} €</span>

          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              isAdding ? "bg-green-500 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{isAdding ? "Ajouté!" : "Ajouter"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
