'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Bell, 
  Search, 
  Filter, 
  Check,
  X,
  Eye,
  Settings,
  ShoppingCart,
  DollarSign,
  Package,
  MessageSquare,
  AlertTriangle,
  Info,
  CheckCircle,
  Calendar
} from 'lucide-react';

const notifications = [
  {
    id: 1,
    type: 'order',
    title: 'Nouvelle commande reçue',
    message: 'Marie Dubois a passé une commande de 159.98€ (Commande #ORD-2024-001)',
    timestamp: '2024-01-18T14:30:00Z',
    read: false,
    priority: 'high',
    shop: 'Fashion Store Pro',
    actionUrl: '/orders/ORD-2024-001'
  },
  {
    id: 2,
    type: 'refund',
    title: 'Demande de remboursement',
    message: 'Pierre Martin demande un remboursement pour la commande #ORD-2024-002',
    timestamp: '2024-01-18T10:15:00Z',
    read: false,
    priority: 'medium',
    shop: 'Tech Gadgets Hub',
    actionUrl: '/refunds/REF-2024-001'
  },
  {
    id: 3,
    type: 'review',
    title: 'Nouvel avis client',
    message: 'Sophie Laurent a laissé un avis 5 étoiles sur "T-shirt Premium Cotton"',
    timestamp: '2024-01-18T09:45:00Z',
    read: true,
    priority: 'low',
    shop: 'Fashion Store Pro',
    actionUrl: '/reviews/3'
  },
  {
    id: 4,
    type: 'stock',
    title: 'Stock faible détecté',
    message: 'Le produit "Casque Audio Wireless Pro" a un stock de seulement 5 unités',
    timestamp: '2024-01-17T16:20:00Z',
    read: true,
    priority: 'medium',
    shop: 'Tech Gadgets Hub',
    actionUrl: '/products/3'
  },
  {
    id: 5,
    type: 'promotion',
    title: 'Promotion expirée',
    message: 'La promotion "WINTER2024" a expiré. 234 utilisations au total.',
    timestamp: '2024-01-17T00:00:00Z',
    read: true,
    priority: 'low',
    shop: 'Fashion Store Pro',
    actionUrl: '/promotions/1'
  }
];

const notificationSettings = [
  {
    category: 'Commandes',
    settings: [
      { key: 'new_order', label: 'Nouvelle commande', enabled: true },
      { key: 'order_cancelled', label: 'Commande annulée', enabled: true },
      { key: 'payment_failed', label: 'Échec de paiement', enabled: true }
    ]
  },
  {
    category: 'Produits',
    settings: [
      { key: 'low_stock', label: 'Stock faible', enabled: true },
      { key: 'out_of_stock', label: 'Rupture de stock', enabled: true },
      { key: 'new_review', label: 'Nouvel avis', enabled: false }
    ]
  },
  {
    category: 'Marketing',
    settings: [
      { key: 'promotion_started', label: 'Promotion démarrée', enabled: false },
      { key: 'promotion_expired', label: 'Promotion expirée', enabled: true },
      { key: 'newsletter_sent', label: 'Newsletter envoyée', enabled: false }
    ]
  },
  {
    category: 'Support',
    settings: [
      { key: 'new_ticket', label: 'Nouveau ticket', enabled: true },
      { key: 'refund_request', label: 'Demande de remboursement', enabled: true },
      { key: 'negative_review', label: 'Avis négatif', enabled: true }
    ]
  }
];

const typeConfig = {
  order: {
    icon: ShoppingCart,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  refund: {
    icon: DollarSign,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100'
  },
  review: {
    icon: MessageSquare,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  stock: {
    icon: Package,
    color: 'text-red-600',
    bgColor: 'bg-red-100'
  },
  promotion: {
    icon: AlertTriangle,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  system: {
    icon: Info,
    color: 'text-gray-600',
    bgColor: 'bg-gray-100'
  }
};

const priorityConfig = {
  low: {
    label: 'Faible',
    color: 'bg-gray-100 text-gray-800'
  },
  medium: {
    label: 'Moyenne',
    color: 'bg-yellow-100 text-yellow-800'
  },
  high: {
    label: 'Haute',
    color: 'bg-red-100 text-red-800'
  }
};

export default function NotificationsManager() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [readFilter, setReadFilter] = useState('all');

  const getTypeConfig = (type: string) => {
    return typeConfig[type as keyof typeof typeConfig] || typeConfig.system;
  };

  const getPriorityBadge = (priority: string) => {
    return priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.medium;
  };

  const markAsRead = (id: number) => {
    // Logique pour marquer comme lu
    console.log('Mark as read:', id);
  };

  const markAllAsRead = () => {
    // Logique pour marquer tout comme lu
    console.log('Mark all as read');
  };

  const deleteNotification = (id: number) => {
    // Logique pour supprimer
    console.log('Delete notification:', id);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
          <p className="text-slate-600 mt-2">Restez informé de l'activité de vos boutiques</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className="bg-red-100 text-red-800">
            {unreadCount} non lue(s)
          </Badge>
          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="mr-2 h-4 w-4" />
            Tout marquer comme lu
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Non lues</p>
                <p className="text-2xl font-bold text-slate-900">{unreadCount}</p>
              </div>
              <Bell className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Aujourd'hui</p>
                <p className="text-2xl font-bold text-slate-900">
                  {notifications.filter(n => {
                    const today = new Date().toDateString();
                    const notifDate = new Date(n.timestamp).toDateString();
                    return today === notifDate;
                  }).length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Haute priorité</p>
                <p className="text-2xl font-bold text-slate-900">
                  {notifications.filter(n => n.priority === 'high').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Cette semaine</p>
                <p className="text-2xl font-bold text-slate-900">{notifications.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="settings">Paramètres</TabsTrigger>
        </TabsList>

        <TabsContent value="notifications" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="Rechercher dans les notifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les types</SelectItem>
                    <SelectItem value="order">Commandes</SelectItem>
                    <SelectItem value="refund">Remboursements</SelectItem>
                    <SelectItem value="review">Avis</SelectItem>
                    <SelectItem value="stock">Stock</SelectItem>
                    <SelectItem value="promotion">Promotions</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={readFilter} onValueChange={setReadFilter}>
                  <SelectTrigger className="w-48">
                    <Eye className="mr-2 h-4 w-4" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    <SelectItem value="unread">Non lues</SelectItem>
                    <SelectItem value="read">Lues</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card>
            <CardContent className="p-0">
              <div className="divide-y divide-slate-100">
                {notifications.map((notification) => {
                  const typeInfo = getTypeConfig(notification.type);
                  const priorityInfo = getPriorityBadge(notification.priority);
                  const TypeIcon = typeInfo.icon;

                  return (
                    <div 
                      key={notification.id} 
                      className={`p-4 hover:bg-slate-50 transition-colors ${
                        !notification.read ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-full ${typeInfo.bgColor}`}>
                          <TypeIcon className={`h-5 w-5 ${typeInfo.color}`} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className={`font-medium ${!notification.read ? 'text-slate-900' : 'text-slate-700'}`}>
                              {notification.title}
                            </h3>
                            <div className="flex items-center gap-2 ml-4">
                              <Badge className={priorityInfo.color}>
                                {priorityInfo.label}
                              </Badge>
                              {!notification.read && (
                                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              )}
                            </div>
                          </div>
                          
                          <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs text-slate-500">
                              <span>{new Date(notification.timestamp).toLocaleString('fr-FR')}</span>
                              <span>{notification.shop}</span>
                            </div>
                            
                            <div className="flex items-center gap-2">
                              {!notification.read && (
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                              )}
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => deleteNotification(notification.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Paramètres de notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {notificationSettings.map((category) => (
                <div key={category.category} className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.settings.map((setting) => (
                      <div key={setting.key} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <Label htmlFor={setting.key} className="font-medium">
                          {setting.label}
                        </Label>
                        <Switch 
                          id={setting.key}
                          defaultChecked={setting.enabled}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <div className="pt-6 border-t">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Préférences générales
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <Label htmlFor="email-notifications">Notifications par email</Label>
                      <Switch id="email-notifications" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <Label htmlFor="push-notifications">Notifications push</Label>
                      <Switch id="push-notifications" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <Label htmlFor="digest-email">Email de résumé quotidien</Label>
                      <Switch id="digest-email" />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <Label htmlFor="marketing-notifications">Notifications marketing</Label>
                      <Switch id="marketing-notifications" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-6 border-t">
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Sauvegarder les paramètres
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}