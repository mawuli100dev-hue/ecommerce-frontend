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
    name: "Jean Dupont",
    email: "jean.dupont@email.com",
    avatar: "/placeholder.svg?height=100&width=100",
  })

  const [orders] = useState<Order[]>([
    {
      id: 1,
      date: "2024-01-15",
      total: 299.98,
      items: [
        { name: "iPhone 15", quantity: 1, price: 999.99 },
        { name: "AirPods Pro", quantity: 1, price: 299.99 },
      ],
    },
    {
      id: 2,
      date: "2024-01-10",
      total: 89.99,
      items: [{ name: "T-shirt Premium", quantity: 2, price: 44.99 }],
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
