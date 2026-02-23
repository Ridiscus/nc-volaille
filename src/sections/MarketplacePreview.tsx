import { Link } from 'react-router-dom';
import { ArrowRight, RefreshCw, Tag, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { marketplaceItems } from '@/data/products';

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

export function MarketplacePreview() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div 
            className={`text-white transition-all duration-600 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 
              backdrop-blur-sm rounded-full text-sm font-medium mb-6"
            >
              <RefreshCw className="h-4 w-4" />
              Espace communautaire
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Espace d'échange de produits
            </h2>

            <p className="text-lg text-blue-100 mb-8">
              Rejoignez notre communauté d'éleveurs et d'agriculteurs. 
              Échangez, vendez ou troquez vos produits en toute confiance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/marketplace">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-blue-50 group"
                >
                  Explorer le marketplace
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/inscription">
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10"
                >
                  Publier une annonce
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-10">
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

          {/* Preview Cards */}
          <div className="grid gap-4">
            {marketplaceItems.slice(0, 3).map((item, index) => (
              <div
                key={item.id}
                className={`bg-white rounded-xl p-4 shadow-lg hover:shadow-xl 
                  transition-all duration-300 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${(index + 1) * 150}ms` : '0ms'
                }}
              >
                <div className="flex gap-4">
                  {/* Image placeholder */}
                  <div className="w-20 h-20 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Tag className="h-8 w-8 text-slate-400" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge className={`${typeColors[item.type]} text-white text-xs mb-2`}>
                          {typeLabels[item.type]}
                        </Badge>
                        <h4 className="font-semibold text-slate-900 truncate">
                          {item.title}
                        </h4>
                      </div>
                      <p className="font-bold text-blue-600">
                        {item.price.toLocaleString()} FCFA
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-1 mt-1">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-xs">
                          {item.seller.firstName[0]}
                        </span>
                        {item.seller.firstName} {item.seller.lastName}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
