"use client"

import { Waves, Filter } from "lucide-react"

interface CategoryFilterProps {
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export default function CategoryFilter({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="mb-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Waves className="w-8 h-8 text-sky-500" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
            Nos Collections
          </h2>
          <Filter className="w-8 h-8 text-cyan-500" />
        </div>
        <p className="text-gray-600 text-lg">Découvrez nos produits soigneusement sélectionnés</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => onCategoryChange("all")}
          className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 shadow-md ${
            selectedCategory === "all"
              ? "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg scale-105 border border-sky-300"
              : "bg-white text-gray-700 hover:bg-sky-50 border border-sky-200 hover:border-sky-400 hover:scale-105"
          }`}
        >
          Toutes les collections
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 shadow-md ${
              selectedCategory === category
                ? "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg scale-105 border border-sky-300"
                : "bg-white text-gray-700 hover:bg-sky-50 border border-sky-200 hover:border-sky-400 hover:scale-105"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
