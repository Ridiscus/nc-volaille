import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { 
  Search, 
  ShoppingCart, 
  Star, 
  SlidersHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { products, categories } from '@/data/products';
import type { Product } from '@/types';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface BoutiqueProps {
  onAddToCart: (product: Product) => void;
}

const sortOptions = [
  { value: 'popular', label: 'Plus populaires' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'newest', label: 'Nouveautés' },
];

const badgeColors: Record<string, string> = {
  'Nouveau': 'bg-green-500',
  'Promo': 'bg-red-500',
  'Populaire': 'bg-orange-500',
  'Épuisé': 'bg-slate-500'
};

export function Boutique({ onAddToCart }: BoutiqueProps) {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('categorie') || 'all'
  );
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search
    if (searchQuery) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by price
    result = result.filter(p => 
      p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a) => (a.badge === 'Nouveau' ? -1 : 1));
        break;
      default:
        result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy, priceRange]);

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h4 className="font-semibold text-slate-900 mb-4">Catégories</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={selectedCategory === 'all'}
              onCheckedChange={() => setSelectedCategory('all')}
            />
            <span className="text-slate-600">Toutes les catégories</span>
          </label>
          {categories.map(cat => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={selectedCategory === cat.id}
                onCheckedChange={() => setSelectedCategory(cat.id)}
              />
              <span className="text-slate-600">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-slate-900 mb-4">Prix</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={priceRange[1] === 10000}
              onCheckedChange={(checked) => 
                setPriceRange(checked ? [0, 10000] : [0, 50000])
              }
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
            />
            <span className="text-slate-600">Moins de 10 000 FCFA</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={priceRange[0] === 10000 && priceRange[1] === 20000}
              onCheckedChange={(checked) => 
                setPriceRange(checked ? [10000, 20000] : [0, 50000])
              }
            />
            <span className="text-slate-600">10 000 - 20 000 FCFA</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={priceRange[0] === 20000}
              onCheckedChange={(checked) => 
                setPriceRange(checked ? [20000, 50000] : [0, 50000])
              }
            />
            <span className="text-slate-600">Plus de 20 000 FCFA</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Boutique</h1>
          <p className="text-slate-600">
            Découvrez tous nos produits avicoles de qualité
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Mobile Filter */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filtres
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filtres</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterSidebar />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Products Grid */}
          <div ref={ref} className="flex-1">
            <div className="mb-4 text-sm text-slate-600">
              {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl">
                <Search className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-2">
                  Aucun produit trouvé
                </h3>
                <p className="text-slate-600">
                  Essayez de modifier vos critères de recherche
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className={`group bg-white rounded-2xl overflow-hidden shadow-sm 
                      hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ 
                      transitionDelay: isVisible ? `${index * 50}ms` : '0ms'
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
                      
                      {/* Quick Add */}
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
                      <div className="flex items-center gap-1 mb-2">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-sm text-slate-500">({product.reviews})</span>
                      </div>

                      <Link to={`/produit/${product.id}`}>
                        <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>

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
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
