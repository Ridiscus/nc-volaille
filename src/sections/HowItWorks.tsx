import { Search, ShoppingBag, Truck, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const steps = [
  {
    icon: Search,
    title: 'Choisissez',
    description: 'Parcourez notre catalogue et sélectionnez vos produits préférés',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: ShoppingBag,
    title: 'Commandez',
    description: 'Ajoutez au panier et procédez au paiement sécurisé',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    icon: Truck,
    title: 'Livraison',
    description: 'Nous livrons partout en Côte d\'Ivoison dans les meilleurs délais',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: CheckCircle,
    title: 'Profitez',
    description: 'Recevez vos produits frais et de qualité supérieure',
    color: 'bg-purple-100 text-purple-600'
  }
];

export function HowItWorks() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div 
          className={`text-center mb-16 transition-all duration-600 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Commandez vos produits avicoles en quelques étapes simples
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-slate-200">
            <div 
              className={`h-full bg-blue-600 transition-all duration-1000 ${
                isVisible ? 'w-full' : 'w-0'
              }`}
              style={{ transitionDelay: '500ms' }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`relative text-center transition-all duration-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ 
                  transitionDelay: isVisible ? `${index * 150}ms` : '0ms'
                }}
              >
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 
                  bg-blue-600 text-white rounded-full flex items-center justify-center
                  text-sm font-bold z-10"
                >
                  {index + 1}
                </div>

                {/* Icon */}
                <div className={`w-20 h-20 ${step.color} rounded-2xl 
                  flex items-center justify-center mx-auto mb-6 
                  shadow-lg hover:scale-110 transition-transform duration-300`}
                >
                  <step.icon className="h-10 w-10" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
