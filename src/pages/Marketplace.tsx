import { Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Tag, 
  RefreshCw,
  Plus,
  ArrowRight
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
import { marketplaceItems } from '@/data/products';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const typeLabels: Record<string, string> = {
  'vente': 'À vendre',
  'echange': 'Échange',
  'troc': 'Troc'
};

const typeColors: Record<string, string> = {
  'vente': 'bg-blue-500',
  'echange': 'bg-green-500',
  'troc': 'bg-orange-500'
};

export function Marketplace() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 mb-8 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm mb-4">
                <RefreshCw className="h-4 w-4" />
                Espace communautaire
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold mb-2">
                Marketplace
              </h1>
              <p className="text-blue-100 max-w-xl">
                Échangez, vendez ou troquez vos produits agricoles avec notre communauté 
                d'éleveurs et d'agriculteurs en Côte d'Ivoire.
              </p>
            </div>
            <Link to="/marketplace/ajouter">
              <Button className="bg-white text-blue-600 hover:bg-blue-50">
                <Plus className="h-5 w-5 mr-2" />
                Publier une annonce
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-8 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold">150+</p>
              <p className="text-blue-200">Annonces actives</p>
            </div>
            <div>
              <p className="text-3xl font-bold">80+</p>
              <p className="text-blue-200">Vendeurs</p>
            </div>
            <div>
              <p className="text-3xl font-bold">200+</p>
              <p className="text-blue-200">Échanges réussis</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
              type="text"
              placeholder="Rechercher une annonce..."
              className="pl-10"
            />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Type d'annonce" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              <SelectItem value="vente">À vendre</SelectItem>
              <SelectItem value="echange">Échange</SelectItem>
              <SelectItem value="troc">Troc</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Localisation" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toute la Côte d'Ivoire</SelectItem>
              <SelectItem value="abidjan">Abidjan</SelectItem>
              <SelectItem value="bouake">Bouaké</SelectItem>
              <SelectItem value="yamoussoukro">Yamoussoukro</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Listings */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketplaceItems.map((item, index) => (
            <div
              key={item.id}
              className={`bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg 
                transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
              }}
            >
              {/* Image Placeholder */}
              <div className="aspect-video bg-slate-100 flex items-center justify-center">
                <Tag className="h-12 w-12 text-slate-300" />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge className={`${typeColors[item.type]} text-white`}>
                    {typeLabels[item.type]}
                  </Badge>
                  <span className="text-lg font-bold text-blue-600">
                    {item.price.toLocaleString()} FCFA
                  </span>
                </div>

                <h3 className="font-semibold text-slate-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                  {item.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-slate-500">
                    <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                      {item.seller.firstName[0]}
                    </span>
                    <span>{item.seller.firstName}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500">
                    <MapPin className="h-4 w-4" />
                    {item.location}
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline">
                  Contacter le vendeur
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline">Charger plus d'annonces</Button>
        </div>
      </div>
    </main>
  );
}
