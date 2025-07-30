'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Star, 
  Search, 
  Filter, 
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Eye,
  Calendar,
  User,
  Package
} from 'lucide-react';

const reviews = [
  {
    id: 1,
    product: {
      name: 'T-shirt Premium Cotton',
      image: 'https://images.pexels.com/photos/1020585/pexels-photo-1020585.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    customer: {
      name: 'Marie Dubois',
      email: 'marie.dubois@email.com',
      verified: true
    },
    rating: 5,
    title: 'Excellent produit !',
    comment: 'Très bonne qualité, le tissu est doux et la coupe parfaite. Je recommande vivement !',
    date: '2024-01-18T14:30:00Z',
    status: 'published',
    helpful: 12,
    reported: 0,
    shop: 'Fashion Store Pro',
    orderVerified: true
  },
  {
    id: 2,
    product: {
      name: 'Casque Audio Wireless Pro',
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    customer: {
      name: 'Pierre Martin',
      email: 'pierre.martin@email.com',
      verified: true
    },
    rating: 4,
    title: 'Bon produit avec quelques défauts',
    comment: 'La qualité audio est excellente, mais la batterie pourrait durer plus longtemps. Dans l\'ensemble, je suis satisfait de mon achat.',
    date: '2024-01-17T10:15:00Z',
    status: 'published',
    helpful: 8,
    reported: 1,
    shop: 'Tech Gadgets Hub',
    orderVerified: true,
    response: {
      text: 'Merci pour votre retour ! Nous prenons note de votre remarque sur la batterie.',
      date: '2024-01-17T16:20:00Z'
    }
  },
  {
    id: 3,
    product: {
      name: 'Sneakers Sport Evolution',
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    customer: {
      name: 'Anonymous',
      email: 'user@example.com',
      verified: false
    },
    rating: 2,
    title: 'Décevant',
    comment: 'Les chaussures ne correspondent pas à la description. La qualité semble cheap pour le prix.',
    date: '2024-01-16T09:45:00Z',
    status: 'pending',
    helpful: 2,
    reported: 3,
    shop: 'Fashion Store Pro',
    orderVerified: false
  }
];

const statusConfig = {
  published: {
    label: 'Publié',
    color: 'bg-green-100 text-green-800'
  },
  pending: {
    label: 'En attente',
    color: 'bg-yellow-100 text-yellow-800'
  },
  hidden: {
    label: 'Masqué',
    color: 'bg-red-100 text-red-800'
  }
};

export default function ReviewsManager() {
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedReview, setSelectedReview] = useState(null);

  const getStatusBadge = (status: string) => {
    return statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  };

  const renderStars = (rating: number, size = 'sm') => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`${size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const ReviewDetails = ({ review }: any) => (
    <div className="space-y-6">
      {/* Review Header */}
      <div className="flex items-start gap-4 pb-4 border-b">
        <img 
          src={review.product.image} 
          alt={review.product.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold">{review.product.name}</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              {renderStars(review.rating)}
            </div>
            <span className="text-sm text-slate-600">({review.rating}/5)</span>
            <Badge {...getStatusBadge(review.status)}>
              {getStatusBadge(review.status).label}
            </Badge>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <User className="h-4 w-4 text-slate-600" />
            <span className="font-medium">{review.customer.name}</span>
            {review.customer.verified && (
              <Badge variant="outline" className="text-xs">
                Vérifié
              </Badge>
            )}
          </div>
          <div className="text-sm text-slate-600">{review.customer.email}</div>
          {review.orderVerified && (
            <div className="text-xs text-green-600 mt-1">✓ Achat vérifié</div>
          )}
        </div>
        
        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="h-4 w-4 text-slate-600" />
            <span className="font-medium">Date</span>
          </div>
          <div className="text-sm text-slate-600">
            {new Date(review.date).toLocaleDateString('fr-FR')}
          </div>
        </div>
      </div>

      {/* Review Content */}
      <div className="space-y-3">
        <h4 className="font-medium text-slate-900">{review.title}</h4>
        <p className="text-slate-600 leading-relaxed">{review.comment}</p>
      </div>

      {/* Review Stats */}
      <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-lg">
        <div className="flex items-center gap-2">
          <ThumbsUp className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium">{review.helpful}</span>
          <span className="text-sm text-slate-600">utile(s)</span>
        </div>
        {review.reported > 0 && (
          <div className="flex items-center gap-2">
            <ThumbsDown className="h-4 w-4 text-red-600" />
            <span className="text-sm font-medium">{review.reported}</span>
            <span className="text-sm text-slate-600">signalement(s)</span>
          </div>
        )}
      </div>

      {/* Existing Response */}
      {review.response && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline">Votre réponse</Badge>
            <span className="text-xs text-slate-600">
              {new Date(review.response.date).toLocaleDateString('fr-FR')}
            </span>
          </div>
          <p className="text-sm text-slate-700">{review.response.text}</p>
        </div>
      )}

      {/* Response Form */}
      <div className="space-y-3">
        <h4 className="font-medium text-slate-900">
          {review.response ? 'Modifier votre réponse' : 'Répondre à cet avis'}
        </h4>
        <Textarea 
          placeholder="Écrivez votre réponse..."
          defaultValue={review.response?.text || ''}
          className="min-h-24"
        />
        <div className="flex gap-2">
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <MessageSquare className="mr-2 h-4 w-4" />
            {review.response ? 'Modifier la réponse' : 'Publier la réponse'}
          </Button>
          {review.response && (
            <Button variant="outline" className="text-red-600 hover:text-red-700">
              Supprimer la réponse
            </Button>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t">
        {review.status === 'pending' && (
          <>
            <Button className="flex-1 bg-green-600 hover:bg-green-700">
              Approuver
            </Button>
            <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700">
              Refuser
            </Button>
          </>
        )}
        {review.status === 'published' && (
          <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700">
            Masquer l'avis
          </Button>
        )}
        {review.status === 'hidden' && (
          <Button className="flex-1 bg-green-600 hover:bg-green-700">
            Republier
          </Button>
        )}
      </div>
    </div>
  );

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: (reviews.filter(r => r.rating === rating).length / totalReviews) * 100
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Avis Clients</h1>
          <p className="text-slate-600 mt-2">Consultez et gérez les avis de vos clients</p>
        </div>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900 mb-2">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {renderStars(Math.round(averageRating), 'lg')}
              </div>
              <div className="text-sm text-slate-600">
                Basé sur {totalReviews} avis
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="font-medium text-slate-900 mb-4">Répartition des notes</h3>
            <div className="space-y-2">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center gap-2">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm">{rating}</span>
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  </div>
                  <div className="flex-1 bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-400 h-2 rounded-full"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-600 w-8">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Avis en attente</span>
                <span className="font-bold text-yellow-600">
                  {reviews.filter(r => r.status === 'pending').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Avis publiés</span>
                <span className="font-bold text-green-600">
                  {reviews.filter(r => r.status === 'published').length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Taux de réponse</span>
                <span className="font-bold text-blue-600">
                  {Math.round((reviews.filter(r => r.response).length / totalReviews) * 100)}%
                </span>
              </div>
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
                placeholder="Rechercher dans les avis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-48">
                <Star className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les notes</SelectItem>
                <SelectItem value="5">5 étoiles</SelectItem>
                <SelectItem value="4">4 étoiles</SelectItem>
                <SelectItem value="3">3 étoiles</SelectItem>
                <SelectItem value="2">2 étoiles</SelectItem>
                <SelectItem value="1">1 étoile</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="published">Publiés</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="hidden">Masqués</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <Card key={review.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <img 
                  src={review.product.image} 
                  alt={review.product.name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-slate-900">{review.product.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1">
                          {renderStars(review.rating)}
                        </div>
                        <Badge {...getStatusBadge(review.status)}>
                          {getStatusBadge(review.status).label}
                        </Badge>
                        {review.response && (
                          <Badge variant="outline">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Répondu
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="mr-2 h-4 w-4" />
                          Détails
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Détails de l'avis</DialogTitle>
                        </DialogHeader>
                        <ReviewDetails review={review} />
                      </DialogContent>
                    </Dialog>
                  </div>

                  <div className="mb-3">
                    <h4 className="font-medium text-slate-900 mb-1">{review.title}</h4>
                    <p className="text-slate-600 text-sm line-clamp-2">{review.comment}</p>
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {review.customer.name}
                        {review.orderVerified && (
                          <Badge variant="outline" className="text-xs ml-1">
                            Achat vérifié
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {new Date(review.date).toLocaleDateString('fr-FR')}
                      </div>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-4 w-4" />
                        {review.helpful} utile(s)
                      </div>
                    </div>
                    <span>{review.shop}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}