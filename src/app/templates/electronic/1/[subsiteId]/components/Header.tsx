"use client"

import Link from "next/link"
import { ShoppingCart, User, Home } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useUser } from "../context/UserContext"

export default function Header() {
  const { state } = useCart()
  const { user } = useUser()
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            ShopNext
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Accueil
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-blue-600 transition-colors">
              Catégories
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors">
              À propos
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/" className="md:hidden">
              <Home className="w-6 h-6 text-gray-700" />
            </Link>

            <Link href="/cart" className="relative">
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link href="/profile">
              <User className="w-6 h-6 text-gray-700" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
