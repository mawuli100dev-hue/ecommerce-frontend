"use client"

import { useState } from "react"
import ProductCard from "./components/ProductCard"
import CategoryFilter from "./components/CategoryFilter"
import { products } from "./data/products"

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = Array.from(new Set(products.map((product) => product.category)))

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((product) => product.category === selectedCategory)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Bienvenue chez ShopNext</h1>
        <p className="text-xl text-gray-600">Découvrez notre sélection de produits de qualité</p>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Aucun produit trouvé dans cette catégorie.</p>
        </div>
      )}
    </div>
  )
}
