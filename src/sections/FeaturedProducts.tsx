import { Link } from 'react-router-dom';
import { ShoppingCart, Star, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { products } from '@/data/products';
import type { Product } from '@/types';

interface FeaturedProductsProps {
  onAddToCart: (product: Product) => void;
}

const badgeColors: Record<string, string> = {
  'Nouveau': 'bg-green-500',
  'Promo': 'bg-red-500',
  'Populaire': 'bg-orange-500',
  'Épuisé': 'bg-slate-500'
};

export function FeaturedProducts({ onAddToCart }: FeaturedProductsProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const featuredProducts = products.slice(0, 4);

  return (
    <section ref={ref} className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`flex flex-col sm:flex-row sm:items-center sm:justify-between 
            gap-4 mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
              Nos produits populaires
            </h2>
            <p className="text-lg text-slate-600">
              Découvrez notre sélection de volailles et produits avicoles
            </p>
          </div>
          <Link to="/boutique">
            <Button variant="outline" className="group">
              Voir tous les produits
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm 
                hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.badge && (
                  <Badge className={`absolute top-3 left-3 ${badgeColors[product.badge]}`}>
                    {product.badge}
                  </Badge>
                )}
                
                {/* Quick Add Button */}
                <button
                  onClick={() => onAddToCart(product)}
                  className="absolute bottom-3 right-3 w-10 h-10 bg-white rounded-full 
                    shadow-lg flex items-center justify-center
                    opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                    transition-all duration-300 hover:bg-blue-600 hover:text-white"
                >
                  <ShoppingCart className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-slate-500">({product.reviews})</span>
                </div>

                {/* Title */}
                <Link to={`/produit/${product.id}`}>
                  <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                </Link>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-blue-600">
                      {product.price.toLocaleString()} FCFA
                    </span>
                    {product.originalPrice && (
                      <span className="ml-2 text-sm text-slate-400 line-through">
                        {product.originalPrice.toLocaleString()} FCFA
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-500">/{product.unit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
