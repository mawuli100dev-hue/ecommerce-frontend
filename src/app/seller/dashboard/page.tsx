"use client";

import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Dashboard from "./components/dashboard/Dashboard";
import ShopsManager from "./components/shops/ShopsManager";
import ProductsManager from "./components/products/ProductsManager";
import OrdersManager from "./components/orders/OrdersManager";
import PromotionsManager from "./components/promotions/PromotionsManager";
import RefundsManager from "./components/refunds/RefundsManager";
import NewsletterManager from "./components/newsletter/NewsletterManager";
import ReviewsManager from "./components/reviews/ReviewsManager";
import TicketsManager from "./components/tickets/TicketsManager";
import NotificationsManager from "./components/notifications/NotificationsManager";
import AnalyticsManager from "./components/analytics/AnalyticsManager";

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "shops":
        return <ShopsManager />;
      case "products":
        return <ProductsManager />;
      case "orders":
        return <OrdersManager />;
      case "promotions":
        return <PromotionsManager />;
      case "refunds":
        return <RefundsManager />;
      case "newsletter":
        return <NewsletterManager />;
      case "reviews":
        return <ReviewsManager />;
      case "tickets":
        return <TicketsManager />;
      case "notifications":
        return <NotificationsManager />;
      case "analytics":
        return <AnalyticsManager />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarOpen ? "ml-64" : "ml-16"
        }`}
      >
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 p-6 overflow-auto">{renderContent()}</main>
      </div>
    </div>
  );
}
