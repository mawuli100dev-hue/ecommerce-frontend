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
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mail, 
  Plus, 
  Send, 
  Users, 
  TrendingUp,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  UserPlus,
  UserMinus,
  Calendar,
  Target
} from 'lucide-react';

const subscribers = [
  {
    id: 1,
    email: 'marie.dubois@email.com',
    name: 'Marie Dubois',
    status: 'active',
    subscribedAt: '2024-01-15T10:30:00Z',
    source: 'checkout',
    shop: 'Fashion Store Pro',
    tags: ['vip', 'frequent_buyer']
  },
  {
    id: 2,
    email: 'pierre.martin@email.com',
    name: 'Pierre Martin',
    status: 'active',
    subscribedAt: '2024-01-10T14:20:00Z',
    source: 'popup',
    shop: 'Tech Gadgets Hub',
    tags: ['tech_lover']
  },
  {
    id: 3,
    email: 'sophie.laurent@email.com',
    name: 'Sophie Laurent',
    status: 'unsubscribed',
    subscribedAt: '2024-01-05T09:15:00Z',
    unsubscribedAt: '2024-01-18T16:45:00Z',
    source: 'manual',
    shop: 'Fashion Store Pro',
    tags: []
  }
];

const campaigns = [
  {
    id: 1,
    name: 'Soldes d\'Hiver 2024',
    subject: '🔥 Jusqu\'à -50% sur toute la collection hiver !',
    status: 'sent',
    sentAt: '2024-01-15T08:00:00Z',
    recipients: 1245,
    opens: 456,
    clicks: 89,
    shop: 'Fashion Store Pro'
  },
  {
    id: 2,
    name: 'Nouveautés Tech Février',
    subject: '📱 Découvrez les derniers gadgets tech !',
    status: 'draft',
    createdAt: '2024-01-18T10:30:00Z',
    recipients: 0,
    opens: 0,
    clicks: 0,
    shop: 'Tech Gadgets Hub'
  }
];

export default function NewsletterManager() {
  const [activeTab, setActiveTab] = useState('subscribers');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    const variants: { [key: string]: any } = {
      active: { className: 'bg-green-100 text-green-800' },
      unsubscribed: { className: 'bg-gray-100 text-gray-800' }
    };
    return variants[status] || variants.active;
  };

  const getCampaignStatusBadge = (status: string) => {
    const variants: { [key: string]: any } = {
      draft: { className: 'bg-gray-100 text-gray-800' },
      scheduled: { className: 'bg-blue-100 text-blue-800' },
      sent: { className: 'bg-green-100 text-green-800' },
      sending: { className: 'bg-yellow-100 text-yellow-800' }
    };
    return variants[status] || variants.draft;
  };

  const CampaignForm = () => (
    <Tabs defaultValue="content" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="content">Contenu</TabsTrigger>
        <TabsTrigger value="audience">Audience</TabsTrigger>
        <TabsTrigger value="settings">Paramètres</TabsTrigger>
      </TabsList>
      
      <TabsContent value="content" className="space-y-4 mt-4">
        <div>
          <Label htmlFor="campaign-name">Nom de la campagne</Label>
          <Input id="campaign-name" placeholder="Ma campagne newsletter" />
        </div>
        
        <div>
          <Label htmlFor="subject">Objet de l'email</Label>
          <Input id="subject" placeholder="🎉 Offre spéciale limitée !" />
        </div>

        <div>
          <Label htmlFor="content">Contenu de l'email</Label>
          <Textarea 
            id="content" 
            placeholder="Rédigez votre message..."
            className="min-h-32"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="cta-text">Texte du bouton</Label>
            <Input id="cta-text" placeholder="Découvrir l'offre" />
          </div>
          <div>
            <Label htmlFor="cta-url">Lien du bouton</Label>
            <Input id="cta-url" placeholder="https://monsite.com/promo" />
          </div>
        </div>
      </TabsContent>

      <TabsContent value="audience" className="space-y-4 mt-4">
        <div>
          <Label>Audience cible</Label>
          <Select defaultValue="all">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les abonnés actifs</SelectItem>
              <SelectItem value="vip">Clients VIP uniquement</SelectItem>
              <SelectItem value="recent">Nouveaux abonnés (30 jours)</SelectItem>
              <SelectItem value="frequent">Acheteurs fréquents</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Aperçu de l'audience</span>
            <span className="text-sm text-slate-600">Environ 1,245 destinataires</span>
          </div>
          <div className="text-sm text-slate-600">
            Cette campagne sera envoyée à tous vos abonnés actifs.
          </div>
        </div>
      </TabsContent>

      <TabsContent value="settings" className="space-y-4 mt-4">
        <div className="flex items-center space-x-2">
          <Switch id="schedule" />
          <Label htmlFor="schedule">Programmer l'envoi</Label>
        </div>

        <div>
          <Label htmlFor="sender-name">Nom de l'expéditeur</Label>
          <Input id="sender-name" defaultValue="Fashion Store Pro" />
        </div>

        <div>
          <Label htmlFor="sender-email">Email de l'expéditeur</Label>
          <Input id="sender-email" defaultValue="noreply@fashionstore.com" />
        </div>

        <div className="flex items-center space-x-2">
          <Switch id="track-opens" defaultChecked />
          <Label htmlFor="track-opens">Suivre l'ouverture des emails</Label>
        </div>

        <div className="flex items-center space-x-2">
          <Switch id="track-clicks" defaultChecked />
          <Label htmlFor="track-clicks">Suivre les clics</Label>
        </div>
      </TabsContent>

      <div className="flex justify-end space-x-2 pt-6 border-t">
        <Button variant="outline" onClick={() => setIsCreateCampaignOpen(false)}>
          Annuler
        </Button>
        <Button variant="outline">
          Sauvegarder le brouillon
        </Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <Send className="mr-2 h-4 w-4" />
          Envoyer maintenant
        </Button>
      </div>
    </Tabs>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion Newsletter</h1>
          <p className="text-slate-600 mt-2">Gérez vos abonnés et campagnes email</p>
        </div>
        
        <Dialog open={isCreateCampaignOpen} onOpenChange={setIsCreateCampaignOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Campagne
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Créer une campagne newsletter</DialogTitle>
            </DialogHeader>
            <CampaignForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Abonnés actifs</p>
                <p className="text-2xl font-bold text-slate-900">
                  {subscribers.filter(s => s.status === 'active').length}
                </p>
              </div>
              <Users className="h-8 w-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Campagnes envoyées</p>
                <p className="text-2xl font-bold text-slate-900">
                  {campaigns.filter(c => c.status === 'sent').length}
                </p>
              </div>
              <Send className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Taux d'ouverture</p>
                <p className="text-2xl font-bold text-slate-900">36.6%</p>
              </div>
              <Eye className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Taux de clic</p>
                <p className="text-2xl font-bold text-slate-900">7.1%</p>
              </div>
              <Target className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="subscribers">Abonnés</TabsTrigger>
          <TabsTrigger value="campaigns">Campagnes</TabsTrigger>
        </TabsList>

        <TabsContent value="subscribers" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                  <Input
                    placeholder="Rechercher un abonné..."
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
                    <SelectItem value="active">Actifs</SelectItem>
                    <SelectItem value="unsubscribed">Désabonnés</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Subscribers List */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b">
                    <tr>
                      <th className="text-left p-4 font-medium text-slate-900">Abonné</th>
                      <th className="text-left p-4 font-medium text-slate-900">Statut</th>
                      <th className="text-left p-4 font-medium text-slate-900">Source</th>
                      <th className="text-left p-4 font-medium text-slate-900">Date d'abonnement</th>
                      <th className="text-left p-4 font-medium text-slate-900">Tags</th>
                      <th className="text-left p-4 font-medium text-slate-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.map((subscriber) => (
                      <tr key={subscriber.id} className="border-b hover:bg-slate-50">
                        <td className="p-4">
                          <div>
                            <div className="font-medium text-slate-900">{subscriber.name}</div>
                            <div className="text-sm text-slate-600">{subscriber.email}</div>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge {...getStatusBadge(subscriber.status)}>
                            {subscriber.status === 'active' ? 'Actif' : 'Désabonné'}
                          </Badge>
                        </td>
                        <td className="p-4 text-slate-600 capitalize">{subscriber.source}</td>
                        <td className="p-4 text-slate-600">
                          {new Date(subscriber.subscribedAt).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="p-4">
                          <div className="flex gap-1">
                            {subscriber.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className={subscriber.status === 'active' ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                            >
                              {subscriber.status === 'active' ? <UserMinus className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          {/* Campaigns List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {campaigns.map((campaign) => (
              <Card key={campaign.id} className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl">{campaign.name}</CardTitle>
                      <p className="text-sm text-slate-600 mt-1">{campaign.subject}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge {...getCampaignStatusBadge(campaign.status)}>
                        {campaign.status === 'draft' ? 'Brouillon' :
                         campaign.status === 'sent' ? 'Envoyée' :
                         campaign.status === 'scheduled' ? 'Programmée' : 'En cours'}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {campaign.status === 'sent' && (
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <Send className="h-5 w-5 mx-auto text-blue-600 mb-1" />
                        <div className="text-lg font-bold text-slate-900">{campaign.recipients}</div>
                        <div className="text-xs text-slate-600">Envoyés</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <Eye className="h-5 w-5 mx-auto text-green-600 mb-1" />
                        <div className="text-lg font-bold text-slate-900">{campaign.opens}</div>
                        <div className="text-xs text-slate-600">Ouvertures</div>
                      </div>
                      <div className="text-center p-3 bg-slate-50 rounded-lg">
                        <Target className="h-5 w-5 mx-auto text-purple-600 mb-1" />
                        <div className="text-lg font-bold text-slate-900">{campaign.clicks}</div>
                        <div className="text-xs text-slate-600">Clics</div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {campaign.status === 'sent' 
                        ? `Envoyée le ${new Date(campaign.sentAt!).toLocaleDateString('fr-FR')}`
                        : `Créée le ${new Date(campaign.createdAt!).toLocaleDateString('fr-FR')}`
                      }
                    </div>
                    <span>{campaign.shop}</span>
                  </div>

                  {campaign.status === 'draft' && (
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" className="flex-1" size="sm">
                        <Eye className="mr-2 h-4 w-4" />
                        Aperçu
                      </Button>
                      <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700" size="sm">
                        <Send className="mr-2 h-4 w-4" />
                        Envoyer
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}