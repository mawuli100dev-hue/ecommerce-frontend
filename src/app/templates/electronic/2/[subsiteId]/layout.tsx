import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { CartProvider } from "./context/CartContext"
import { UserProvider } from "./context/UserContext"
import Header from "./components/Header"
import Footer from "./components/Footer"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "AquaShop - Boutique Moderne",
  description: "Votre boutique moderne avec une expérience shopping rafraîchissante",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <UserProvider>
          <CartProvider>
            <div className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50">
              <Header />
              <main className="min-h-screen">{children}</main>
              <Footer />
            </div>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  )
}
