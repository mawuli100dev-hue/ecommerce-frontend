"use client"

import { MessageSquare } from "lucide-react"

interface CommentBadgeProps {
  count: number
  size?: "sm" | "md" | "lg"
}

export default function CommentBadge({ count, size = "md" }: CommentBadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2",
  }

  const iconSizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  }

  return (
    <div
      className={`inline-flex items-center space-x-1.5 bg-gradient-to-r from-sky-100 to-cyan-100 text-sky-700 rounded-full font-medium border border-sky-200 ${sizeClasses[size]}`}
    >
      <MessageSquare className={iconSizeClasses[size]} />
      <span>{count}</span>
    </div>
  )
}
