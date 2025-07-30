import type React from "react";
import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function TemplateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UserProvider>
      <CartProvider>
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-50">
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </div>
      </CartProvider>
    </UserProvider>
  );
}
