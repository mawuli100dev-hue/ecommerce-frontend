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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  Filter,
  Grid3X3,
  List,
  Image as ImageIcon,
  Tag,
  DollarSign,
  Eye
} from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'T-shirt Premium Cotton',
    category: 'Vêtements',
    price: 29.99,
    stock: 150,
    sales: 45,
    status: 'active',
    image: 'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=400',
    variants: ['S', 'M', 'L', 'XL'],
    colors: ['Noir', 'Blanc', 'Gris'],
    shop: 'Fashion Store Pro'
  },
  {
    id: 2,
    name: 'Sneakers Sport Evolution',
    category: 'Chaussures',
    price: 89.99,
    stock: 75,
    sales: 23,
    status: 'active',
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    variants: ['39', '40', '41', '42', '43'],
    colors: ['Blanc', 'Noir', 'Rouge'],
    shop: 'Fashion Store Pro'
  },
  {
    id: 3,
    name: 'Casque Audio Wireless Pro',
    category: 'Électronique',
    price: 159.99,
    stock: 30,
    sales: 18,
    status: 'low_stock',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    variants: ['Standard'],
    colors: ['Noir', 'Blanc'],
    shop: 'Tech Gadgets Hub'
  }
];

const categories = ['Tous', 'Vêtements', 'Chaussures', 'Électronique', 'Accessoires'];

export default function ProductsManager() {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    const variants: { [key: string]: any } = {
      active: { className: 'bg-green-100 text-green-800' },
      inactive: { className: 'bg-gray-100 text-gray-800' },
      low_stock: { className: 'bg-yellow-100 text-yellow-800' },
      out_of_stock: { className: 'bg-red-100 text-red-800' },
    };
    return variants[status] || variants.active;
  };

  const ProductForm = () => (
    <Tabs defaultValue="general" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="general">Général</TabsTrigger>
        <TabsTrigger value="variants">Variantes</TabsTrigger>
        <TabsTrigger value="images">Images</TabsTrigger>
        <TabsTrigger value="seo">SEO</TabsTrigger>
      </TabsList>
      
      <TabsContent value="general" className="space-y-4 mt-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Nom du produit</Label>
            <Input id="name" placeholder="Nom du produit" />
          </div>
          <div>
            <Label htmlFor="category">Catégorie</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une catégorie" />
              </SelectTrigger>
              <SelectContent>
                {categories.slice(1).map(cat => (
                  <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" placeholder="Description du produit..." className="min-h-24" />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <Label htmlFor="price">Prix (€)</Label>
            <Input id="price" type="number" placeholder="29.99" />
          </div>
          <div>
            <Label htmlFor="stock">Stock</Label>
            <Input id="stock" type="number" placeholder="100" />
          </div>
          <div>
            <Label htmlFor="sku">SKU</Label>
            <Input id="sku" placeholder="SKU-001" />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Switch id="active" defaultChecked />
          <Label htmlFor="active">Produit actif</Label>
        </div>
      </TabsContent>

      <TabsContent value="variants" className="space-y-4 mt-4">
        <div className="space-y-4">
          <div>
            <Label>Tailles disponibles</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <Button key={size} variant="outline" size="sm" className="h-8">
                  {size}
                </Button>
              ))}
            </div>
          </div>
          
          <div>
            <Label>Couleurs disponibles</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {['Noir', 'Blanc', 'Gris', 'Rouge', 'Bleu', 'Vert'].map(color => (
                <Button key={color} variant="outline" size="sm" className="h-8">
                  {color}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="images" className="space-y-4 mt-4">
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
          <ImageIcon className="h-12 w-12 mx-auto text-slate-400 mb-4" />
          <p className="text-slate-600 mb-2">Glissez-déposez vos images ici</p>
          <Button variant="outline">Choisir des fichiers</Button>
        </div>
      </TabsContent>

      <TabsContent value="seo" className="space-y-4 mt-4">
        <div>
          <Label htmlFor="meta-title">Titre SEO</Label>
          <Input id="meta-title" placeholder="Titre pour les moteurs de recherche" />
        </div>
        
        <div>
          <Label htmlFor="meta-description">Description SEO</Label>
          <Textarea 
            id="meta-description" 
            placeholder="Description pour les moteurs de recherche..."
            className="min-h-20"
          />
        </div>

        <div>
          <Label htmlFor="keywords">Mots-clés</Label>
          <Input id="keywords" placeholder="mot-clé1, mot-clé2, mot-clé3" />
        </div>
      </TabsContent>

      <div className="flex justify-end space-x-2 pt-6 border-t">
        <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
          Annuler
        </Button>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          Créer le produit
        </Button>
      </div>
    </Tabs>
  );

  const ProductCard = ({ product }: any) => (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="aspect-square bg-slate-100 rounded-lg mb-4 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
          />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-slate-900 line-clamp-2">{product.name}</h3>
            <Badge {...getStatusBadge(product.status)} className="ml-2">
              {product.status === 'active' ? 'Actif' : 
               product.status === 'low_stock' ? 'Stock faible' : 'Inactif'}
            </Badge>
          </div>
          
          <p className="text-sm text-slate-600">{product.category}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-lg font-bold text-emerald-600">
              {product.price}€
            </div>
            <div className="text-sm text-slate-600">
              Stock: {product.stock}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="text-sm text-slate-600">
              {product.sales} ventes
            </div>
            <div className="flex gap-1">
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
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Gestion des Produits</h1>
          <p className="text-slate-600 mt-2">Gérez votre catalogue de produits</p>
        </div>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau Produit
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Créer un nouveau produit</DialogTitle>
            </DialogHeader>
            <ProductForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="text-left p-4 font-medium text-slate-900">Produit</th>
                    <th className="text-left p-4 font-medium text-slate-900">Catégorie</th>
                    <th className="text-left p-4 font-medium text-slate-900">Prix</th>
                    <th className="text-left p-4 font-medium text-slate-900">Stock</th>
                    <th className="text-left p-4 font-medium text-slate-900">Ventes</th>
                    <th className="text-left p-4 font-medium text-slate-900">Statut</th>
                    <th className="text-left p-4 font-medium text-slate-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b hover:bg-slate-50">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={product.image} 
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <div className="font-medium text-slate-900">{product.name}</div>
                            <div className="text-sm text-slate-600">{product.shop}</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-slate-600">{product.category}</td>
                      <td className="p-4 font-medium text-emerald-600">{product.price}€</td>
                      <td className="p-4">
                        <span className={product.stock < 50 ? 'text-red-600' : 'text-slate-900'}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="p-4 text-slate-900">{product.sales}</td>
                      <td className="p-4">
                        <Badge {...getStatusBadge(product.status)}>
                          {product.status === 'active' ? 'Actif' : 
                           product.status === 'low_stock' ? 'Stock faible' : 'Inactif'}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <div className="flex gap-1">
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
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}