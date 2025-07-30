"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface User {
  id: number
  name: string
  email: string
  avatar: string
}

interface Order {
  id: number
  date: string
  total: number
  status: string
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
}

interface UserContextType {
  user: User | null
  orders: Order[]
  login: (userData: User) => void
  logout: () => void
}

const UserContext = createContext<UserContextType | null>(null)

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>({
    id: 1,
    name: "Marine Dubois",
    email: "marine.dubois@email.com",
    avatar: "/placeholder.svg?height=120&width=120",
  })

  const [orders] = useState<Order[]>([
    {
      id: 3001,
      date: "2024-01-15",
      total: 749.99,
      status: "Livré",
      items: [{ name: "Tablette Pro", quantity: 1, price: 749.99 }],
    },
    {
      id: 3002,
      date: "2024-01-10",
      total: 129.98,
      status: "En préparation",
      items: [{ name: "Pull Coton Bio", quantity: 2, price: 64.99 }],
    },
  ])

  const login = (userData: User) => {
    setUser(userData)
  }

  const logout = () => {
    setUser(null)
  }

  return <UserContext.Provider value={{ user, orders, login, logout }}>{children}</UserContext.Provider>
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
