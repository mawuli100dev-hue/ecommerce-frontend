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
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Tag, 
  Plus, 
  Edit, 
  Trash2, 
  Percent,
  DollarSign,
  Calendar as CalendarIcon,
  Eye,
  Users,
  ShoppingCart,
  TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const promotions = [
  {
    id: 1,
    name: 'Soldes d\'Hiver 2024',
    code: 'WINTER2024',
    type: 'percentage',
    value: 20,
    description: 'Réduction de 20% sur toute la collection hiver',
    startDate: '2024-01-01',
    endDate: '2024-01-31',
    status: 'active',
    usageLimit: 1000,
    currentUsage: 234,
    minOrderAmount: 50,
    applicableProducts: ['T-shirt Premium Cotton', 'Hoodie Confort'],
    shop: 'Fashion Store Pro',
    createdAt: '2023-12-15'
  },
  {
    id: 2,
    name: 'Black Friday Tech',
    code: 'BLACKFRIDAY',
    type: 'fixed',
    value: 30,
    description: 'Réduction de 30€ sur les produits tech',
    startDate: '2024-11-24',
    endDate: '2024-11-30',
    status: 'scheduled',
    usageLimit: 500,
    currentUsage: 0,
    minOrderAmount: 100,
    applicableProducts: ['Casque Audio Wireless Pro'],
    shop: 'Tech Gadgets Hub',
    createdAt: '2023-11-01'
  },
  {
    id: 3,
    name: 'Première Commande',
    code: 'WELCOME10',
    type: 'percentage',
    value: 10,
    description: 'Offre de bienvenue pour les nouveaux clients',
    startDate: '2024-01-01',
    endDate: '2024-12-31',
    status: 'active',
    usageLimit: null,
    currentUsage: 89,
    minOrderAmount: 25,
    applicableProducts: [],
    shop: 'Fashion Store Pro',
    createdAt: '2024-01-01'
  }
];

const statusConfig = {
  active: {
    label: 'Active',
    color: 'bg-green-100 text-green-800',
    description: 'Promotion actuellement active'
  },
  scheduled: {
    label: 'Programmée',
    color: 'bg-blue-100 text-blue-800',
    description: 'Promotion programmée pour plus tard'
  },
  expired: {
    label: 'Expirée',
    color: 'bg-gray-100 text-gray-800',
    description: 'Promotion expirée'
  },
  disabled: {
    label: 'Désactivée',
    color: 'bg-red-100 text-red-800',
    description: 'Promotion désactivée'
  }
};

export default function PromotionsManager() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();

  const getStatusBadge = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
  };

  const PromotionForm = ({ promotion = null }: any) => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Nom de la promotion</Label>
          <Input id="name" defaultValue={promotion?.name} placeholder="Soldes d'été 2024" />
        </div>
        <div>
          <Label htmlFor="code">Code promo</Label>
          <Input id="code" defaultValue={promotion?.code} placeholder="SUMMER2024" />
        </div>
      </div>
      
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea 
          id="description" 
          defaultValue={promotion?.description}
          placeholder="Description de la promotion..."
          className="min-h-20"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="type">Type de réduction</Label>
          <Select defaultValue={promotion?.type || 'percentage'}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="percentage">Pourcentage (%)</SelectItem>
              <SelectItem value="fixed">Montant fixe (€)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="value">Valeur</Label>
          <Input 
            id="value" 
            type="number" 
            defaultValue={promotion?.value} 
            placeholder="20" 
          />
        </div>
        <div>
          <Label htmlFor="minOrder">Montant minimum (€)</Label>
          <Input 
            id="minOrder" 
            type="number" 
            defaultValue={promotion?.minOrderAmount} 
            placeholder="50" 
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Date de début</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {startDate ? format(startDate, "PP", { locale: fr }) : "Sélectionner une date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <Label>Date de fin</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {endDate ? format(endDate, "PP", { locale: fr }) : "Sélectionner une date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div>
        <Label htmlFor="usageLimit">Limite d'utilisation</Label>
        <Input 
          id="usageLimit" 
          type="number" 
          defaultValue={promotion?.usageLimit} 
          placeholder="1000 (optionnel)" 
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="active" defaultChecked={promotion?.status === 'active'} />
        <Label htmlFor="active">Promotion active</Label>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
          Annuler
        </Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          {promotion ? 'Mettre à jour' : 'Créer la promotion'}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Promotions</h1>
          <p className="text-slate-600 mt-2">Créez et gérez vos codes promo et réductions</p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle Promotion
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Créer une nouvelle promotion</DialogTitle>
            </DialogHeader>
            <PromotionForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Promotions actives</p>
                <p className="text-2xl font-bold text-slate-900">
                  {promotions.filter(p => p.status === 'active').length}
                </p>
              </div>
              <Tag className="h-8 w-8 text-emerald-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Utilisations totales</p>
                <p className="text-2xl font-bold text-slate-900">
                  {promotions.reduce((sum, p) => sum + p.currentUsage, 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Économies clients</p>
                <p className="text-2xl font-bold text-slate-900">2,456€</p>
              </div>
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Conversion</p>
                <p className="text-2xl font-bold text-slate-900">12.5%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Promotions List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {promotions.map((promotion) => {
          const statusInfo = getStatusBadge(promotion.status);
          const isPercentage = promotion.type === 'percentage';
          const usagePercentage = promotion.usageLimit 
            ? (promotion.currentUsage / promotion.usageLimit) * 100 
            : 0;

          return (
            <Card key={promotion.id} className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{promotion.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="font-mono">
                        {promotion.code}
                      </Badge>
                      <Badge className={statusInfo.color}>
                        {statusInfo.label}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-slate-600 text-sm">{promotion.description}</p>
                
                {/* Promotion Value */}
                <div className="flex items-center justify-center p-4 bg-emerald-50 rounded-lg">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 text-2xl font-bold text-emerald-600">
                      {isPercentage ? <Percent className="h-6 w-6" /> : <DollarSign className="h-6 w-6" />}
                      {promotion.value}{isPercentage ? '%' : '€'}
                    </div>
                    <div className="text-sm text-emerald-700">
                      {isPercentage ? 'de réduction' : 'de remise'}
                    </div>
                  </div>
                </div>

                {/* Usage Stats */}
                {promotion.usageLimit && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Utilisation</span>
                      <span className="font-medium">
                        {promotion.currentUsage} / {promotion.usageLimit}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(usagePercentage, 100)}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Date Range */}
                <div className="flex items-center justify-between text-sm text-slate-600 pt-2 border-t">
                  <div className="flex items-center gap-1">
                    <CalendarIcon className="h-4 w-4" />
                    Du {new Date(promotion.startDate).toLocaleDateString('fr-FR')}
                  </div>
                  <div>
                    au {new Date(promotion.endDate).toLocaleDateString('fr-FR')}
                  </div>
                </div>

                {/* Additional Info */}
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Commande min: {promotion.minOrderAmount}€</span>
                  <span>{promotion.shop}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Empty State */}
      {promotions.length === 0 && (
        <Card className="p-12 text-center">
          <Tag className="h-16 w-16 mx-auto text-slate-400 mb-4" />
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Aucune promotion</h3>
          <p className="text-slate-600 mb-6">Créez votre première promotion pour attirer vos clients</p>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Plus className="mr-2 h-4 w-4" />
            Créer ma première promotion
          </Button>
        </Card>
      )}
    </div>
  );
}