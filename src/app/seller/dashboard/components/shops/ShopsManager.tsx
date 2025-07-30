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
import { 
  Store, 
  Plus, 
  Edit, 
  Globe, 
  Users, 
  Package, 
  DollarSign,
  Settings,
  Crown,
  Calendar
} from 'lucide-react';

const shops = [
  {
    id: 1,
    name: 'Fashion Store Pro',
    url: 'fashion-store-pro',
    description: 'Boutique de mode tendance avec des articles premium',
    status: 'active',
    subscription: 'premium',
    products: 45,
    orders: 234,
    revenue: '12,450€',
    customers: 156,
    createdAt: '2024-01-15',
    theme: 'modern',
    isActive: true
  },
  {
    id: 2,
    name: 'Tech Gadgets Hub',
    url: 'tech-gadgets-hub',
    description: 'Gadgets électroniques et accessoires high-tech',
    status: 'active',
    subscription: 'basic',
    products: 28,
    orders: 89,
    revenue: '5,670€',
    customers: 78,
    createdAt: '2024-02-20',
    theme: 'tech',
    isActive: true
  }
];

const subscriptionPlans = [
  { value: 'free', label: 'Gratuit', color: 'bg-gray-100 text-gray-800' },
  { value: 'basic', label: 'Basic', color: 'bg-blue-100 text-blue-800' },
  { value: 'premium', label: 'Premium', color: 'bg-purple-100 text-purple-800' },
  { value: 'enterprise', label: 'Enterprise', color: 'bg-gold-100 text-gold-800' }
];

export default function ShopsManager() {
  const [selectedShop, setSelectedShop] = useState(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const getSubscriptionBadge = (subscription: string) => {
    const plan = subscriptionPlans.find(p => p.value === subscription);
    return plan ? plan : subscriptionPlans[0];
  };

  const ShopForm = ({ shop = null, onClose }: any) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nom de la boutique</Label>
          <Input id="name" defaultValue={shop?.name} placeholder="Ma Super Boutique" />
        </div>
        <div>
          <Label htmlFor="url">URL de la boutique</Label>
          <Input id="url" defaultValue={shop?.url} placeholder="ma-super-boutique" />
        </div>
      </div>
      
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea 
          id="description" 
          defaultValue={shop?.description}
          placeholder="Description de votre boutique..."
          className="min-h-20"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="subscription">Plan d'abonnement</Label>
          <Select defaultValue={shop?.subscription || 'free'}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {subscriptionPlans.map(plan => (
                <SelectItem key={plan.value} value={plan.value}>
                  {plan.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="theme">Thème</Label>
          <Select defaultValue={shop?.theme || 'modern'}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Moderne</SelectItem>
              <SelectItem value="classic">Classique</SelectItem>
              <SelectItem value="minimal">Minimaliste</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="active" defaultChecked={shop?.isActive ?? true} />
        <Label htmlFor="active">Boutique active</Label>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={onClose}>Annuler</Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          {shop ? 'Mettre à jour' : 'Créer la boutique'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Boutiques</h1>
          <p className="text-slate-600 mt-2">Gérez vos boutiques en ligne et leurs paramètres</p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Boutique
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle boutique</DialogTitle>
            </DialogHeader>
            <ShopForm onClose={() => setIsCreateDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Shops Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {shops.map((shop) => (
          <Card key={shop.id} className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Store className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{shop.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Globe className="h-4 w-4 text-slate-500" />
                      <span className="text-sm text-slate-600">{shop.url}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getSubscriptionBadge(shop.subscription).color}>
                    <Crown className="w-3 h-3 mr-1" />
                    {getSubscriptionBadge(shop.subscription).label}
                  </Badge>
                  <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Modifier la boutique</DialogTitle>
                      </DialogHeader>
                      <ShopForm shop={shop} onClose={() => setIsEditDialogOpen(false)} />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-slate-600 text-sm">{shop.description}</p>
              
              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <Package className="h-5 w-5 mx-auto text-blue-600 mb-1" />
                  <div className="text-xl font-bold text-slate-900">{shop.products}</div>
                  <div className="text-xs text-slate-600">Produits</div>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <Users className="h-5 w-5 mx-auto text-green-600 mb-1" />
                  <div className="text-xl font-bold text-slate-900">{shop.customers}</div>
                  <div className="text-xs text-slate-600">Clients</div>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <DollarSign className="h-5 w-5 mx-auto text-emerald-600 mb-1" />
                  <div className="text-xl font-bold text-slate-900">{shop.revenue}</div>
                  <div className="text-xs text-slate-600">Revenus</div>
                </div>
                <div className="text-center p-3 bg-slate-50 rounded-lg">
                  <Calendar className="h-5 w-5 mx-auto text-purple-600 mb-1" />
                  <div className="text-xl font-bold text-slate-900">{shop.orders}</div>
                  <div className="text-xs text-slate-600">Commandes</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="h-4 w-4" />
                  Créée le {new Date(shop.createdAt).toLocaleDateString('fr-FR')}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Globe className="mr-2 h-4 w-4" />
                    Voir le site
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="mr-2 h-4 w-4" />
                    Paramètres
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {shops.length === 0 && (
        <Card className="p-12 text-center">
          <Store className="h-16 w-16 mx-auto text-slate-400 mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Aucune boutique</h3>
          <p className="text-slate-600 mb-6">Créez votre première boutique pour commencer à vendre en ligne</p>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="mr-2 h-4 w-4" />
            Créer ma première boutique
          </Button>
        </Card>
      )}
    </div>
  );
}