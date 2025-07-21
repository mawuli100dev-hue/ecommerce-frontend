"use client"

import { MessageCircle } from "lucide-react"

interface CommentBadgeProps {
  count: number
  size?: "sm" | "md" | "lg"
}

export default function CommentBadge({ count, size = "md" }: CommentBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-2.5 py-1.5",
    lg: "text-base px-3 py-2",
  }

  const iconSizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  }

  return (
    <div className={`inline-flex items-center space-x-1 bg-blue-100 text-blue-800 rounded-full ${sizeClasses[size]}`}>
      <MessageCircle className={iconSizeClasses[size]} />
      <span className="font-medium">{count}</span>
    </div>
  )
}
