'use client';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Store, 
  Package, 
  ShoppingCart, 
  Tag, 
  RotateCcw, 
  Mail, 
  Star, 
  Headphones, 
  Bell,
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'shops', label: 'Mes Boutiques', icon: Store },
  { id: 'products', label: 'Produits', icon: Package },
  { id: 'orders', label: 'Commandes', icon: ShoppingCart },
  { id: 'promotions', label: 'Promotions', icon: Tag },
  { id: 'refunds', label: 'Remboursements', icon: RotateCcw },
  { id: 'newsletter', label: 'Newsletter', icon: Mail },
  { id: 'reviews', label: 'Avis Clients', icon: Star },
  { id: 'tickets', label: 'Support', icon: Headphones },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Sidebar({ activeTab, setActiveTab, isOpen, onToggle }: SidebarProps) {
  return (
    <div className={cn(
      "fixed left-0 top-0 h-full bg-slate-900 text-white transition-all duration-300 z-50",
      isOpen ? "w-64" : "w-16"
    )}>
      <div className="flex items-center justify-between p-4 border-b border-slate-800">
        {isOpen && <h1 className="text-xl font-bold text-emerald-400">SellFlow</h1>}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="text-slate-400 hover:text-white hover:bg-slate-800"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </Button>
      </div>

      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full justify-start gap-3 h-11 transition-all duration-200",
                isActive 
                  ? "bg-emerald-600 text-white hover:bg-emerald-700" 
                  : "text-slate-300 hover:text-white hover:bg-slate-800",
                !isOpen && "justify-center px-2"
              )}
            >
              <Icon size={20} />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </Button>
          );
        })}
      </nav>
    </div>
  );
}