'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  RotateCcw, 
  Search, 
  Filter, 
  Eye, 
  Check,
  X,
  Clock,
  DollarSign,
  User,
  Calendar,
  AlertTriangle,
  FileText
} from 'lucide-react';

const refunds = [
  {
    id: 'REF-2024-001',
    orderId: 'ORD-2024-001',
    customer: {
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com'
    },
    amount: 89.99,
    reason: 'defective',
    description: 'Le produit est arrivé endommagé, l\'écran ne fonctionne plus.',
    status: 'pending',
    requestDate: '2024-01-18T10:30:00Z',
    processedDate: null,
    refundMethod: 'original_payment',
    items: [
      { name: 'Casque Audio Wireless Pro', quantity: 1, price: 89.99 }
    ],
    images: ['defect1.jpg', 'defect2.jpg'],
    shop: 'Tech Gadgets Hub'
  },
  {
    id: 'REF-2024-002',
    orderId: 'ORD-2024-002',
    customer: {
      name: 'Pierre Martin',
      email: 'pierre.martin@email.com'
    },
    amount: 59.98,
    reason: 'not_as_described',
    description: 'Les t-shirts ne correspondent pas à la description, la taille est incorrecte.',
    status: 'approved',
    requestDate: '2024-01-17T15:45:00Z',
    processedDate: '2024-01-18T09:15:00Z',
    refundMethod: 'store_credit',
    items: [
      { name: 'T-shirt Premium Cotton', quantity: 2, price: 29.99 }
    ],
    images: [],
    shop: 'Fashion Store Pro'
  },
  {
    id: 'REF-2024-003',
    orderId: 'ORD-2024-003',
    customer: {
      name: 'Sophie Laurent',
      email: 'sophie.laurent@email.com'
    },
    amount: 129.99,
    reason: 'changed_mind',
    description: 'Finalement, ce produit ne me convient pas.',
    status: 'rejected',
    requestDate: '2024-01-16T12:20:00Z',
    processedDate: '2024-01-17T11:30:00Z',
    refundMethod: 'original_payment',
    items: [
      { name: 'Sneakers Sport Evolution', quantity: 1, price: 129.99 }
    ],
    images: [],
    shop: 'Fashion Store Pro',
    rejectionReason: 'Produit utilisé pendant plus de 30 jours'
  }
];

const statusConfig = {
  pending: {
    label: 'En attente',
    icon: Clock,
    color: 'bg-yellow-100 text-yellow-800',
    description: 'Demande en attente de traitement'
  },
  approved: {
    label: 'Approuvé',
    icon: Check,
    color: 'bg-green-100 text-green-800',
    description: 'Remboursement approuvé'
  },
  rejected: {
    label: 'Refusé',
    icon: X,
    color: 'bg-red-100 text-red-800',
    description: 'Demande refusée'
  },
  processing: {
    label: 'En cours',
    icon: RotateCcw,
    color: 'bg-blue-100 text-blue-800',
    description: 'Remboursement en cours de traitement'
  },
  completed: {
    label: 'Terminé',
    icon: Check,
    color: 'bg-emerald-100 text-emerald-800',
    description: 'Remboursement effectué'
  }
};

const reasonConfig = {
  defective: 'Produit défectueux',
  not_as_described: 'Non conforme à la description',
  changed_mind: 'Changement d\'avis',
  wrong_item: 'Mauvais article reçu',
  damaged_shipping: 'Endommagé pendant le transport',
  other: 'Autre raison'
};

export default function RefundsManager() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRefund, setSelectedRefund] = useState(null);

  const getStatusBadge = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const RefundDetails = ({ refund }: any) => {
    const statusInfo = getStatusBadge(refund.status);
    const StatusIcon = statusInfo.icon;

    return (
      <div className="space-y-6">
        {/* Refund Header */}
        <div className="flex items-center justify-between pb-4 border-b">
          <div>
            <h3 className="text-xl font-semibold">{refund.id}</h3>
            <p className="text-sm text-slate-600">
              Commande: {refund.orderId}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Badge className={statusInfo.color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {statusInfo.label}
            </Badge>
            <div className="text-right">
              <div className="text-xl font-bold text-slate-900">{refund.amount}€</div>
              <div className="text-sm text-slate-600">Montant demandé</div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Détails</TabsTrigger>
            <TabsTrigger value="customer">Client</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Raison du remboursement</h4>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <span className="font-medium">{reasonConfig[refund.reason as keyof typeof reasonConfig]}</span>
                  </div>
                  <p className="text-sm text-slate-600">{refund.description}</p>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-slate-900 mb-2">Articles concernés</h4>
                {refund.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-slate-600">Quantité: {item.quantity}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{(item.price * item.quantity).toFixed(2)}€</div>
                    </div>
                  </div>
                ))}
              </div>

              {refund.images && refund.images.length > 0 && (
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Photos jointes</h4>
                  <div className="flex gap-2">
                    {refund.images.map((image: string, index: number) => (
                      <div key={index} className="w-16 h-16 bg-slate-200 rounded-lg flex items-center justify-center">
                        <FileText className="h-6 w-6 text-slate-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-sm text-slate-600">Date de demande</div>
                  <div className="font-medium">
                    {new Date(refund.requestDate).toLocaleDateString('fr-FR')}
                  </div>
                </div>
                {refund.processedDate && (
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <div className="text-sm text-slate-600">Date de traitement</div>
                    <div className="font-medium">
                      {new Date(refund.processedDate).toLocaleDateString('fr-FR')}
                    </div>
                  </div>
                )}
              </div>

              {refund.rejectionReason && (
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Raison du refus</h4>
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-sm text-red-800">{refund.rejectionReason}</p>
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="customer" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Informations client</h4>
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-slate-600" />
                  <span className="font-medium">{refund.customer.name}</span>
                </div>
                <div className="text-sm text-slate-600">{refund.customer.email}</div>
              </div>
              
              <div className="p-4 bg-slate-50 rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Mode de remboursement:</span>
                  <span className="font-medium">
                    {refund.refundMethod === 'original_payment' ? 'Paiement original' : 
                     refund.refundMethod === 'store_credit' ? 'Crédit boutique' : 'Autre'}
                  </span>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="actions" className="space-y-4">
            {refund.status === 'pending' && (
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-900 mb-2">Traiter la demande</h4>
                  <div className="space-y-3">
                    <Textarea 
                      placeholder="Commentaire interne (optionnel)..."
                      className="min-h-20"
                    />
                    <div className="flex gap-2">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                        <Check className="mr-2 h-4 w-4" />
                        Approuver le remboursement
                      </Button>
                      <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700 hover:bg-red-50">
                        <X className="mr-2 h-4 w-4" />
                        Refuser la demande
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {refund.status === 'approved' && (
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <Check className="h-4 w-4" />
                    <span className="font-medium">Remboursement approuvé</span>
                  </div>
                  <p className="text-sm text-green-700 mt-1">
                    Le remboursement a été approuvé et sera traités sous 3-5 jours ouvrés.
                  </p>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Marquer comme traité
                </Button>
              </div>
            )}

            {refund.status === 'rejected' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-800">
                  <X className="h-4 w-4" />
                  <span className="font-medium">Demande refusée</span>
                </div>
                <p className="text-sm text-red-700 mt-1">
                  Cette demande de remboursement a été refusée.
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Remboursements</h1>
          <p className="text-slate-600 mt-2">Traitez les demandes de remboursement de vos clients</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">En attente</p>
                <p className="text-2xl font-bold text-slate-900">
                  {refunds.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Approuvés</p>
                <p className="text-2xl font-bold text-slate-900">
                  {refunds.filter(r => r.status === 'approved').length}
                </p>
              </div>
              <Check className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Refusés</p>
                <p className="text-2xl font-bold text-slate-900">
                  {refunds.filter(r => r.status === 'rejected').length}
                </p>
              </div>
              <X className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Montant total</p>
                <p className="text-2xl font-bold text-slate-900">
                  {refunds.reduce((sum, r) => sum + r.amount, 0).toFixed(0)}€
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Rechercher un remboursement..."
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
                <SelectItem value="approved">Approuvés</SelectItem>
                <SelectItem value="rejected">Refusés</SelectItem>
                <SelectItem value="completed">Terminés</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Refunds List */}
      <Card>
        <CardContent className="p-0">
          <div className="space-y-4 p-4">
            {refunds.map((refund) => {
              const statusInfo = getStatusBadge(refund.status);
              const StatusIcon = statusInfo.icon;

              return (
                <div key={refund.id} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-900">{refund.id}</h3>
                        <p className="text-sm text-slate-600">{refund.customer.name}</p>
                      </div>
                      <Badge className={statusInfo.color}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-slate-900">{refund.amount}€</div>
                        <div className="text-sm text-slate-600">
                          {new Date(refund.requestDate).toLocaleDateString('fr-FR')}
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
                            <DialogTitle>Détails du remboursement</DialogTitle>
                          </DialogHeader>
                          <RefundDetails refund={refund} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center gap-4">
                      <div>{reasonConfig[refund.reason as keyof typeof reasonConfig]}</div>
                      <div>Commande: {refund.orderId}</div>
                    </div>
                    <div className="text-slate-500">
                      {refund.shop}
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