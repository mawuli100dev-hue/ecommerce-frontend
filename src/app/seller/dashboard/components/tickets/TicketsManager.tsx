'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Headphones, 
  Plus, 
  Search, 
  Filter, 
  Eye,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Calendar,
  Tag
} from 'lucide-react';

const tickets = [
  {
    id: 'TKT-2024-001',
    title: 'Problème de paiement avec PayPal',
    category: 'payment',
    priority: 'high',
    status: 'open',
    description: 'Je n\'arrive pas à finaliser ma commande avec PayPal. Le paiement échoue systématiquement.',
    createdAt: '2024-01-18T10:30:00Z',
    updatedAt: '2024-01-18T14:20:00Z',
    shop: 'Fashion Store Pro',
    messages: [
      {
        id: 1,
        sender: 'customer',
        content: 'Je n\'arrive pas à finaliser ma commande avec PayPal. Le paiement échoue systématiquement.',
        timestamp: '2024-01-18T10:30:00Z'
      },
      {
        id: 2,
        sender: 'support',
        content: 'Bonjour, nous avons identifié le problème. Pouvez-vous essayer avec une autre méthode de paiement ?',
        timestamp: '2024-01-18T14:20:00Z'
      }
    ]
  },
  {
    id: 'TKT-2024-002',
    title: 'Demande de modification de commande',
    category: 'order',
    priority: 'medium',
    status: 'in_progress',
    description: 'Je souhaiterais modifier la taille de l\'article dans ma commande #ORD-2024-001.',
    createdAt: '2024-01-17T15:45:00Z',
    updatedAt: '2024-01-18T09:15:00Z',
    shop: 'Fashion Store Pro',
    messages: [
      {
        id: 1,
        sender: 'customer',
        content: 'Je souhaiterais modifier la taille de l\'article dans ma commande #ORD-2024-001.',
        timestamp: '2024-01-17T15:45:00Z'
      },
      {
        id: 2,
        sender: 'support',
        content: 'Nous allons vérifier si la modification est encore possible. Je vous tiens au courant.',
        timestamp: '2024-01-18T09:15:00Z'
      }
    ]
  },
  {
    id: 'TKT-2024-003',
    title: 'Question sur les frais de livraison',
    category: 'shipping',
    priority: 'low',
    status: 'resolved',
    description: 'Pouvez-vous m\'expliquer pourquoi les frais de livraison sont si élevés pour ma région ?',
    createdAt: '2024-01-16T12:20:00Z',
    updatedAt: '2024-01-17T11:30:00Z',
    resolvedAt: '2024-01-17T11:30:00Z',
    shop: 'Tech Gadgets Hub',
    messages: [
      {
        id: 1,
        sender: 'customer',
        content: 'Pouvez-vous m\'expliquer pourquoi les frais de livraison sont si élevés pour ma région ?',
        timestamp: '2024-01-16T12:20:00Z'
      },
      {
        id: 2,
        sender: 'support',
        content: 'Les frais dépendent de la distance et du transporteur. Nous proposons aussi la livraison gratuite à partir de 50€.',
        timestamp: '2024-01-17T11:30:00Z'
      }
    ]
  }
];

const statusConfig = {
  open: {
    label: 'Ouvert',
    icon: AlertTriangle,
    color: 'bg-red-100 text-red-800'
  },
  in_progress: {
    label: 'En cours',
    icon: Clock,
    color: 'bg-blue-100 text-blue-800'
  },
  resolved: {
    label: 'Résolu',
    icon: CheckCircle,
    color: 'bg-green-100 text-green-800'
  },
  closed: {
    label: 'Fermé',
    icon: CheckCircle,
    color: 'bg-gray-100 text-gray-800'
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
  },
  urgent: {
    label: 'Urgente',
    color: 'bg-purple-100 text-purple-800'
  }
};

const categoryConfig = {
  payment: 'Paiement',
  order: 'Commande',
  shipping: 'Livraison',
  product: 'Produit',
  account: 'Compte',
  technical: 'Technique',
  other: 'Autre'
};

export default function TicketsManager() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const getStatusBadge = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
  };

  const getPriorityBadge = (priority: string) => {
    return priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig.medium;
  };

  const TicketForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="title">Titre du ticket</Label>
          <Input id="title" placeholder="Problème avec..." />
        </div>
        <div>
          <Label htmlFor="category">Catégorie</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(categoryConfig).map(([key, label]) => (
                <SelectItem key={key} value={key}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="priority">Priorité</Label>
          <Select defaultValue="medium">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Faible</SelectItem>
              <SelectItem value="medium">Moyenne</SelectItem>
              <SelectItem value="high">Haute</SelectItem>
              <SelectItem value="urgent">Urgente</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="shop">Boutique concernée</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une boutique" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fashion-store-pro">Fashion Store Pro</SelectItem>
              <SelectItem value="tech-gadgets-hub">Tech Gadgets Hub</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label htmlFor="description">Description du problème</Label>
        <Textarea 
          id="description" 
          placeholder="Décrivez votre problème en détail..."
          className="min-h-24"
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
          Annuler
        </Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          Créer le ticket
        </Button>
      </div>
    </div>
  );

  const TicketDetails = ({ ticket }: any) => {
    const statusInfo = getStatusBadge(ticket.status);
    const priorityInfo = getPriorityBadge(ticket.priority);
    const StatusIcon = statusInfo.icon;

    return (
      <div className="space-y-6">
        {/* Ticket Header */}
        <div className="flex items-start justify-between pb-4 border-b">
          <div>
            <h3 className="text-xl font-semibold">{ticket.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{ticket.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={statusInfo.color}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {statusInfo.label}
            </Badge>
            <Badge className={priorityInfo.color}>
              {priorityInfo.label}
            </Badge>
          </div>
        </div>

        {/* Ticket Info */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600">Catégorie</div>
            <div className="font-medium">{categoryConfig[ticket.category as keyof typeof categoryConfig]}</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600">Créé le</div>
            <div className="font-medium">{new Date(ticket.createdAt).toLocaleDateString('fr-FR')}</div>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <div className="text-sm text-slate-600">Boutique</div>
            <div className="font-medium">{ticket.shop}</div>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-4">
          <h4 className="font-medium text-slate-900">Conversation</h4>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {ticket.messages.map((message: any) => (
              <div 
                key={message.id} 
                className={`p-4 rounded-lg ${
                  message.sender === 'customer' 
                    ? 'bg-slate-50 border-l-4 border-l-blue-500' 
                    : 'bg-emerald-50 border-l-4 border-l-emerald-500'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-slate-600" />
                    <span className="font-medium text-sm">
                      {message.sender === 'customer' ? 'Client' : 'Support'}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">
                    {new Date(message.timestamp).toLocaleString('fr-FR')}
                  </span>
                </div>
                <p className="text-sm text-slate-700">{message.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reply Form */}
        {ticket.status !== 'resolved' && ticket.status !== 'closed' && (
          <div className="space-y-3">
            <h4 className="font-medium text-slate-900">Ajouter une réponse</h4>
            <Textarea 
              placeholder="Tapez votre réponse..."
              className="min-h-24"
            />
            <div className="flex gap-2">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <MessageSquare className="mr-2 h-4 w-4" />
                Envoyer la réponse
              </Button>
              <Select defaultValue={ticket.status}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="open">Laisser ouvert</SelectItem>
                  <SelectItem value="in_progress">Marquer en cours</SelectItem>
                  <SelectItem value="resolved">Marquer résolu</SelectItem>
                  <SelectItem value="closed">Fermer le ticket</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {ticket.status === 'resolved' && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 text-green-800">
              <CheckCircle className="h-4 w-4" />
              <span className="font-medium">Ticket résolu</span>
            </div>
            <p className="text-sm text-green-700 mt-1">
              Ce ticket a été marqué comme résolu le {new Date(ticket.resolvedAt!).toLocaleDateString('fr-FR')}.
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Support & Tickets</h1>
          <p className="text-slate-600 mt-2">Gérez vos demandes de support</p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer un nouveau ticket</DialogTitle>
            </DialogHeader>
            <TicketForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Tickets ouverts</p>
                <p className="text-2xl font-bold text-slate-900">
                  {tickets.filter(t => t.status === 'open').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">En cours</p>
                <p className="text-2xl font-bold text-slate-900">
                  {tickets.filter(t => t.status === 'in_progress').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Résolus</p>
                <p className="text-2xl font-bold text-slate-900">
                  {tickets.filter(t => t.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Temps de réponse</p>
                <p className="text-2xl font-bold text-slate-900">2.4h</p>
              </div>
              <MessageSquare className="h-8 w-8 text-purple-600" />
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
                placeholder="Rechercher un ticket..."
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
                <SelectItem value="open">Ouverts</SelectItem>
                <SelectItem value="in_progress">En cours</SelectItem>
                <SelectItem value="resolved">Résolus</SelectItem>
                <SelectItem value="closed">Fermés</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-48">
                <Tag className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les priorités</SelectItem>
                <SelectItem value="urgent">Urgente</SelectItem>
                <SelectItem value="high">Haute</SelectItem>
                <SelectItem value="medium">Moyenne</SelectItem>
                <SelectItem value="low">Faible</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Tickets List */}
      <Card>
        <CardContent className="p-0">
          <div className="space-y-4 p-4">
            {tickets.map((ticket) => {
              const statusInfo = getStatusBadge(ticket.status);
              const priorityInfo = getPriorityBadge(ticket.priority);
              const StatusIcon = statusInfo.icon;

              return (
                <div key={ticket.id} className="p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="font-semibold text-slate-900">{ticket.title}</h3>
                        <p className="text-sm text-slate-600">{ticket.id}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                        <Badge className={priorityInfo.color}>
                          {priorityInfo.label}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-slate-600">
                          {new Date(ticket.createdAt).toLocaleDateString('fr-FR')}
                        </div>
                        <div className="text-xs text-slate-500">
                          Mis à jour: {new Date(ticket.updatedAt).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            Voir
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Détails du ticket</DialogTitle>
                          </DialogHeader>
                          <TicketDetails ticket={ticket} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center gap-4">
                      <div>{categoryConfig[ticket.category as keyof typeof categoryConfig]}</div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        {ticket.messages.length} message(s)
                      </div>
                    </div>
                    <div className="text-slate-500">
                      {ticket.shop}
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