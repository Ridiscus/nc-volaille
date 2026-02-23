import { Link } from 'react-router-dom';
import { 
  Egg, 
  Beef, 
  Layers, 
  Sun, 
  Wheat, 
  Settings, 
  BookOpen 
} from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { categories } from '@/data/products';

const iconMap: Record<string, React.ElementType> = {
  Egg,
  Chicken: Beef,
  Layers,
  Sun,
  Wheat,
  Settings,
  BookOpen
};

export function Categories() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`text-center mb-12 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Nos catégories
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Découvrez notre large gamme de produits avicoles pour tous vos besoins
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Egg;
            return (
              <Link
                key={category.id}
                to={`/boutique?categorie=${category.id}`}
                className={`group relative bg-white rounded-2xl p-6 border border-slate-100 
                  hover:shadow-xl hover:border-blue-100 transition-all duration-300
                  hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
                }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${category.color} 
                  flex items-center justify-center mb-4 
                  group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="h-7 w-7" />
                </div>

                {/* Content */}
                <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {category.description}
                </p>

                {/* Hover Arrow */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 
                  transition-opacity duration-300"
                >
                  <svg 
                    className="w-5 h-5 text-blue-600" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M9 5l7 7-7 7" 
                    />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
