import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ShoppingCart, 
  Star, 
  Heart, 
  Share2, 
  Truck, 
  Shield, 
  RefreshCw,
  Minus,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { products } from '@/data/products';
import type { Product } from '@/types';

interface ProduitProps {
  onAddToCart: (product: Product, quantity: number) => void;
}

const badgeColors: Record<string, string> = {
  'Nouveau': 'bg-green-500',
  'Promo': 'bg-red-500',
  'Populaire': 'bg-orange-500',
  'Épuisé': 'bg-slate-500'
};

export function Produit({ onAddToCart }: ProduitProps) {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const [isWishlist, setIsWishlist] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Produit non trouvé
          </h1>
          <Link to="/boutique">
            <Button>Retour à la boutique</Button>
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Link 
          to="/boutique" 
          className="inline-flex items-center text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour à la boutique
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <div className="relative aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <Badge className={`absolute top-4 left-4 ${badgeColors[product.badge]}`}>
                  {product.badge}
                </Badge>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-slate-500">({product.reviews} avis)</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                {product.name}
              </h1>
              <p className="text-slate-600">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-bold text-blue-600">
                {product.price.toLocaleString()} FCFA
              </span>
              {product.originalPrice && (
                <span className="text-xl text-slate-400 line-through">
                  {product.originalPrice.toLocaleString()} FCFA
                </span>
              )}
              <span className="text-slate-500">/ {product.unit}</span>
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${
                product.stock > 10 ? 'bg-green-500' : 'bg-orange-500'
              }`} />
              <span className="text-sm">
                {product.stock > 10 
                  ? `En stock (${product.stock} disponibles)` 
                  : `Plus que ${product.stock} en stock !`}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="font-medium">Quantité:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-slate-100"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2 hover:bg-slate-100"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button
                size="lg"
                className="flex-1 bg-blue-600 hover:bg-blue-700"
                onClick={() => onAddToCart(product, quantity)}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Ajouter au panier
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlist(!isWishlist)}
              >
                <Heart className={`h-5 w-5 ${isWishlist ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium">Livraison rapide</p>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium">Qualité garantie</p>
              </div>
              <div className="text-center">
                <RefreshCw className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <p className="text-sm font-medium">Retour facile</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12">
          <Tabs defaultValue="description">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="details">Détails</TabsTrigger>
              <TabsTrigger value="reviews">Avis ({product.reviews})</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="bg-white rounded-xl p-6 mt-4">
              <p className="text-slate-600 leading-relaxed">
                {product.description} Notre produit est soigneusement sélectionné pour 
                vous garantir la meilleure qualité. Tous nos animaux sont élevés dans 
                des conditions optimales et suivis par des vétérinaires qualifiés.
              </p>
            </TabsContent>
            <TabsContent value="details" className="bg-white rounded-xl p-6 mt-4">
              <ul className="space-y-2 text-slate-600">
                <li><strong>Catégorie:</strong> {product.category}</li>
                <li><strong>Unité:</strong> {product.unit}</li>
                <li><strong>Stock disponible:</strong> {product.stock}</li>
                <li><strong>Notation:</strong> {product.rating}/5</li>
              </ul>
            </TabsContent>
            <TabsContent value="reviews" className="bg-white rounded-xl p-6 mt-4">
              <p className="text-slate-600">
                Les avis des clients seront bientôt disponibles.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Produits similaires
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <Link
                  key={p.id}
                  to={`/produit/${p.id}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-slate-900 group-hover:text-blue-600">
                      {p.name}
                    </h3>
                    <p className="text-blue-600 font-bold">
                      {p.price.toLocaleString()} FCFA
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
