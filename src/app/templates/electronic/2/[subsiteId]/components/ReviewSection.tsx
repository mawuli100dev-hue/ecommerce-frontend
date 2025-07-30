"use client"

import { useState } from "react"
import StarRating from "./StarRating"
import type { Review } from "../context/CartContext"
import { MessageSquare, ThumbsUp, Waves } from "lucide-react"

interface ReviewSectionProps {
  reviews: Review[]
  rating: number
  reviewCount: number
}

export default function ReviewSection({ reviews, rating, reviewCount }: ReviewSectionProps) {
  const [showAllReviews, setShowAllReviews] = useState(false)
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 3)

  return (
    <div className="mt-16">
      <div className="bg-white rounded-3xl p-8 shadow-lg border border-sky-200">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-sky-600 to-cyan-600 bg-clip-text text-transparent">
              Avis Clients
            </h2>
          </div>
          <div className="text-right">
            <StarRating rating={rating} size="lg" showRating={true} reviewCount={reviewCount} />
          </div>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-r from-sky-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Waves className="w-12 h-12 text-sky-500" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Aucun avis pour le moment</h3>
            <p className="text-gray-600 mb-8 text-lg">Soyez le premier à partager votre expérience avec ce produit !</p>
            <button className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium shadow-lg">
              Laisser le premier avis
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {displayedReviews.map((review) => (
              <div
                key={review.id}
                className="bg-gradient-to-r from-sky-50 to-cyan-50 p-6 rounded-2xl border border-sky-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-lg">
                      {review.userName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-lg">{review.userName}</h4>
                      <StarRating rating={review.rating} size="sm" showRating={false} />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-500 font-medium">
                      {new Date(review.date).toLocaleDateString("fr-FR")}
                    </span>
                    <button className="ml-4 p-2 text-gray-400 hover:text-sky-500 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>
            ))}

            {reviews.length > 3 && (
              <div className="text-center pt-6">
                <button
                  onClick={() => setShowAllReviews(!showAllReviews)}
                  className="bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-700 px-8 py-4 rounded-2xl hover:from-sky-200 hover:to-cyan-200 transition-all font-medium border border-sky-200"
                >
                  {showAllReviews ? "Voir moins d'avis" : `Voir tous les avis (${reviews.length})`}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 p-6 bg-gradient-to-r from-sky-50 to-cyan-50 rounded-2xl border border-sky-200">
          <h3 className="font-semibold text-gray-800 mb-3 text-xl">Partagez votre expérience</h3>
          <p className="text-gray-600 mb-4 text-lg">Votre avis compte ! Aidez les autres clients à faire leur choix.</p>
          <button className="bg-gradient-to-r from-sky-500 to-cyan-500 text-white px-8 py-4 rounded-2xl hover:from-sky-600 hover:to-cyan-600 transition-all font-medium shadow-lg">
            Écrire un avis
          </button>
        </div>
      </div>
    </div>
  )
}
