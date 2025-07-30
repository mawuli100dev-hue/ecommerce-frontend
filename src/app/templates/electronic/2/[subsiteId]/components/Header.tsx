"use client"

import Link from "next/link"
import { ShoppingBag, User, Search, Menu, Waves, Bell } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useUser } from "../context/UserContext"
import { useState } from "react"

export default function Header() {
  const { state } = useCart()
  const { user } = useUser()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-white/95 backdrop-blur-xl border-b border-sky-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Waves className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              AquaShop
            </span>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Rechercher des produits..."
                className="w-full pl-12 pr-4 py-3 border border-sky-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent bg-sky-50/50 placeholder-sky-400"
              />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Accueil
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              Collections
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-sky-600 transition-colors font-medium">
              À propos
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button className="hidden md:block p-3 text-gray-700 hover:text-sky-600 transition-colors hover:bg-sky-50 rounded-xl">
              <Bell className="w-5 h-5" />
            </button>

            <Link
              href="/cart"
              className="relative p-3 text-gray-700 hover:text-sky-600 transition-colors hover:bg-sky-50 rounded-xl"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-sky-500 to-cyan-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-medium shadow-lg">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              href="/profile"
              className="p-3 text-gray-700 hover:text-sky-600 transition-colors hover:bg-sky-50 rounded-xl"
            >
              <User className="w-5 h-5" />
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-3 text-gray-700 hover:bg-sky-50 rounded-xl"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-sky-200">
            <div className="flex flex-col space-y-4 pt-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-sky-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  className="w-full pl-12 pr-4 py-3 border border-sky-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sky-400 bg-sky-50/50"
                />
              </div>
              <Link href="/" className="text-gray-700 hover:text-sky-600 font-medium py-2">
                Accueil
              </Link>
              <Link href="/categories" className="text-gray-700 hover:text-sky-600 font-medium py-2">
                Collections
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-sky-600 font-medium py-2">
                À propos
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
