"use client"

import { useState } from "react"
import StarRating from "./StarRating"
import type { Review } from "../context/CartContext"

interface ReviewSectionProps {
  reviews: Review[]
  rating: number
  reviewCount: number
}

export default function ReviewSection({ reviews, rating, reviewCount }: ReviewSectionProps) {
  const [showAllReviews, setShowAllReviews] = useState(false)
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3)

  return (
    <div className="mt-12">
      <div className="border-t pt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Avis clients</h2>
          <div className="text-right">
            <StarRating rating={rating} size="lg" showRating={true} reviewCount={reviewCount} />
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>Aucun avis pour ce produit pour le moment.</p>
            <p className="text-sm mt-2">Soyez le premier à laisser un avis !</p>
          </div>
        ) : (
          <div className="space-y-6">
            {displayedReviews.map((review) => (
              <div key={review.id} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.userName}</h4>
                    <StarRating rating={review.rating} size="sm" showRating={false} />
                  </div>
                  <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString("fr-FR")}</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}

            {reviews.length > 3 && (
              <div className="text-center">
                <button
                  onClick={() => setShowAllReviews(!showAllReviews)}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  {showAllReviews ? "Voir moins d'avis" : `Voir tous les avis (${reviews.length})`}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-3">Laisser un avis</h3>
          <p className="text-gray-600 mb-4">Partagez votre expérience avec ce produit</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Écrire un avis
          </button>
        </div>
      </div>
    </div>
  )
}
