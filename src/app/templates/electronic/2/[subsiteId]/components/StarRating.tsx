"use client"

import { Star } from "lucide-react"

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: "sm" | "md" | "lg"
  showRating?: boolean
  reviewCount?: number
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = "md",
  showRating = true,
  reviewCount,
}: StarRatingProps) {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  }

  const textSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex items-center space-x-0.5">
        {[...Array(maxRating)].map((_, index) => {
          const starValue = index + 1
          const isFilled = starValue <= Math.floor(rating)
          const isHalfFilled = starValue === Math.ceil(rating) && rating % 1 !== 0

          return (
            <div key={index} className="relative">
              <Star className={`${sizeClasses[size]} text-gray-300`} fill="currentColor" />
              {(isFilled || isHalfFilled) && (
                <Star
                  className={`${sizeClasses[size]} text-amber-400 absolute top-0 left-0`}
                  fill="currentColor"
                  style={{
                    clipPath: isHalfFilled ? "inset(0 50% 0 0)" : "none",
                  }}
                />
              )}
            </div>
          )
        })}
      </div>

      {showRating && (
        <div className={`flex items-center space-x-1 ${textSizeClasses[size]} text-gray-600`}>
          <span className="font-medium">{rating.toFixed(1)}</span>
          {reviewCount !== undefined && <span className="text-gray-500">({reviewCount})</span>}
        </div>
      )}
    </div>
  )
}
