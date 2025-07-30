"use client"

import { useState } from "react"
import ProductCard from "./components/ProductCard"
import CategoryFilter from "./components/CategoryFilter"
import { products } from "./data/products"
import { Waves, Sparkles, Shield, Truck, Award, RefreshCw } from "lucide-react"

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = Array.from(new Set(products.map((product) => product.category)))

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-100 via-cyan-100 to-blue-100 opacity-60"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Waves className="w-12 h-12 text-sky-500 animate-pulse" />
              <h1 className="text-5xl md:text-7xl font-bold">
                <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 bg-clip-text text-transparent">
                  AquaShop
                </span>
              </h1>
              <Sparkles className="w-12 h-12 text-cyan-500 animate-pulse" />
            </div>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed font-medium">
              Découvrez une expérience shopping{" "}
              <span className="bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent font-semibold">
                rafraîchissante
              </span>{" "}
              avec nos produits soigneusement sélectionnés pour vous inspirer au quotidien.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium">
              <div className="flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
                <Shield className="w-5 h-5 text-sky-500" />
                <span>Qualité Premium</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
                <Truck className="w-5 h-5 text-cyan-500" />
                <span>Livraison Rapide</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full shadow-md">
                <Award className="w-5 h-5 text-sky-500" />
                <span>Service Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <div className="w-32 h-32 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Waves className="w-16 h-16 text-sky-500" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">Aucun produit trouvé</h3>
                <p className="text-gray-600 text-lg">
                  Essayez une autre catégorie ou revenez plus tard pour découvrir de nouveaux produits.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-sky-50 via-cyan-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent mb-4">
              Pourquoi choisir AquaShop ?
            </h2>
            <p className="text-gray-700 text-lg">Une expérience shopping moderne et rafraîchissante</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg border border-sky-200 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Qualité Premium</h3>
              <p className="text-gray-600">
                Produits soigneusement sélectionnés pour leur qualité exceptionnelle et leur design moderne.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg border border-sky-200 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Truck className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Livraison Express</h3>
              <p className="text-gray-600">
                Livraison rapide et sécurisée pour que vous receviez vos produits dans les meilleurs délais.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-3xl shadow-lg border border-sky-200 hover:shadow-xl transition-all">
              <div className="w-20 h-20 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <RefreshCw className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Service Client</h3>
              <p className="text-gray-600">
                Support client réactif et bienveillant pour vous accompagner dans votre expérience shopping.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
