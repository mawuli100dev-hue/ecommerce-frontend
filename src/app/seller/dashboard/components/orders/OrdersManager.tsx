'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShoppingCart, 
  Search, 
  Filter, 
  Eye, 
  Truck,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  User,
  Calendar,
  MapPin
} from 'lucide-react';

const orders = [
  {
    id: 'ORD-2024-001',
    customer: {
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      phone: '+33 6 12 34 56 78'
    },
    status: 'delivered',
    total: 159.98,
    items: [
      { name: 'T-shirt Premium Cotton', quantity: 2, price: 29.99 },
      { name: 'Sneakers Sport Evolution', quantity: 1, price: 89.99 }
    ],
    address: {
      street: '123 Rue de la Paix',
      city: 'Paris',
      postal: '75001',
      country: 'France'
    },
    payment: {
      method: 'Carte bancaire',
      status: 'paid',
      transactionId: 'TXN-123456789'
    },
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-17T14:20:00Z',
    trackingNumber: 'FR123456789',
    shop: 'Fashion Store Pro'
  },
  {
    id: 'ORD-2024-002',
    customer: {
      name: 'Pierre Martin',
      email: 'pierre.martin@email.com',
      phone: '+33 6 98 76 54 32'
    },
    status: 'processing',
    total: 234.50,
    items: [
      { name: 'Casque Audio Wireless Pro', quantity: 1, price: 159.99 },
      { name: 'Câble USB-C Premium', quantity: 2, price: 24.99 }
    ],
    address: {
      street: '456 Avenue des Champs',
      city: 'Lyon',
      postal: '69001',
      country: 'France'
    },
    payment: {
      method: 'PayPal',
      status: 'paid',
      transactionId: 'TXN-987654321'
    },
    createdAt: '2024-01-16T15:45:00Z',
    updatedAt: '2024-01-16T16:00:00Z',
    trackingNumber: null,
    shop: 'Tech Gadgets Hub'
  },
  {
    id: 'ORD-2024-003',
    customer: {
      name: 'Sophie Laurent',
      email: 'sophie.laurent@email.com',
      phone: '+33 6 55 44 33 22'
    },
    status: 'pending',
    total: 89.99,
    items: [
      { name: 'Sac à dos Urbain', quantity: 1, price: 89.99 }
    ],
    address: {
      street: '789 Boulevard Saint-Germain',
      city: 'Marseille',
      postal: '13001',
      country: 'France'
    },
    payment: {
      method: 'Virement bancaire',
      status: 'pending',
      transactionId: 'TXN-456789123'
    },
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z',
    trackingNumber: null,
    shop: 'Fashion Store Pro'
  }
];

const statusConfig = {
  pending: { 
    label: 'En attente', 
    icon: Clock, 
    color: 'bg-yellow-100 text-yellow-800',
    description: 'Commande en attente de traitement'
  },
  processing: { 
    label: 'En traitement', 
    icon: Package, 
    color: 'bg-blue-100 text-blue-800',
    description: 'Commande en cours de préparation'
  },
  shipped: { 
    label: 'Expédiée', 
    icon: Truck, 
    color: 'bg-purple-100 text-purple-800',
    description: 'Commande expédiée'
  },
  delivered: { 
    label: 'Livrée', 
    icon: CheckCircle, 
    color: 'bg-green-100 text-green-800',
    description: 'Commande livrée'
  },
  cancelled: { 
    label: 'Annulée', 
    icon: XCircle, 
    color: 'bg-red-100 text-red-800',
    description: 'Commande annulée'
  }
};

export default function OrdersManager() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const getStatusBadge = (status: string) => {
    const config = statusConfig[status as keyof typeof statusConfig];
    return config || statusConfig.pending;
  };

  const OrderDetails = ({ order }: any) => {
    const statusInfo = getStatusBadge(order.status);
    const StatusIcon = statusInfo.icon;

    return (
      <div className="space-y-6">
        {/* Order Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div>
            <h3 className="text-xl font-semibold">{order.id}</h3>
            <p className="text-sm text-slate-600">
              Commandé le {new Date(order.createdAt).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={statusInfo.color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {statusInfo.label}
            </Badge>
            <div className="text-right">
              <div className="text-xl font-bold text-slate-900">{order.total}€</div>
              <div className="text-sm text-slate-600">{order.items.length} article(s)</div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Détails</TabsTrigger>
            <TabsTrigger value="customer">Client</TabsTrigger>
            <TabsTrigger value="payment">Paiement</TabsTrigger>
            <TabsTrigger value="shipping">Livraison</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Articles commandés</h4>
              {order.items.map((item: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-sm text-slate-600">Quantité: {item.quantity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{(item.price * item.quantity).toFixed(2)}€</div>
                    <div className="text-sm text-slate-600">{item.price}€ / unité</div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="customer" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Informations client</h4>
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-600" />
                  <span className="font-medium">{order.customer.name}</span>
                </div>
                <div className="text-sm text-slate-600">{order.customer.email}</div>
                <div className="text-sm text-slate-600">{order.customer.phone}</div>
              </div>
              
              <h4 className="font-medium text-slate-900 mt-4">Adresse de livraison</h4>
              <div className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-slate-600 mt-1" />
                  <div className="text-sm">
                    <div>{order.address.street}</div>
                    <div>{order.address.postal} {order.address.city}</div>
                    <div>{order.address.country}</div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="payment" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Informations de paiement</h4>
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Mode de paiement:</span>
                  <span className="font-medium">{order.payment.method}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Statut:</span>
                  <Badge className={order.payment.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                    {order.payment.status === 'paid' ? 'Payé' : 'En attente'}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">ID Transaction:</span>
                  <span className="font-mono text-sm">{order.payment.transactionId}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="font-medium">Total:</span>
                  <span className="text-lg font-bold text-emerald-600">{order.total}€</span>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="shipping" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Informations de livraison</h4>
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Statut:</span>
                  <Badge className={statusInfo.color}>
                    <StatusIcon className="w-3 h-3 mr-1" />
                    {statusInfo.label}
                  </Badge>
                </div>
                {order.trackingNumber && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Numéro de suivi:</span>
                    <span className="font-mono text-sm">{order.trackingNumber}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Dernière mise à jour:</span>
                  <span className="text-sm">{new Date(order.updatedAt).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
              
              {order.status === 'processing' && (
                <div className="flex gap-2">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <Truck className="mr-2 h-4 w-4" />
                    Marquer comme expédiée
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Commandes</h1>
          <p className="text-slate-600 mt-2">Suivez et gérez toutes vos commandes</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Rechercher une commande..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="processing">En traitement</SelectItem>
                <SelectItem value="shipped">Expédiées</SelectItem>
                <SelectItem value="delivered">Livrées</SelectItem>
                <SelectItem value="cancelled">Annulées</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <Card>
        <CardContent className="p-0">
          <div className="space-y-4 p-4">
            {orders.map((order) => {
              const statusInfo = getStatusBadge(order.status);
              const StatusIcon = statusInfo.icon;

              return (
                <div key={order.id} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-900">{order.id}</h3>
                        <p className="text-sm text-slate-600">{order.customer.name}</p>
                      </div>
                      <Badge className={statusInfo.color}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-900">{order.total}€</div>
                        <div className="text-sm text-slate-600">
                          {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            Détails
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Détails de la commande</DialogTitle>
                          </DialogHeader>
                          <OrderDetails order={order} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Package className="h-4 w-4" />
                        {order.items.length} article(s)
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {order.payment.method}
                      </div>
                      {order.trackingNumber && (
                        <div className="flex items-center gap-1">
                          <Truck className="h-4 w-4" />
                          {order.trackingNumber}
                        </div>
                      )}
                    </div>
                    <div className="text-slate-500">
                      {order.shop}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}