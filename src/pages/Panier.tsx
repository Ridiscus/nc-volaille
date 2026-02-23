import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag,
  Truck,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { CartItem } from '@/types';

interface PanierProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemove: (productId: string) => void;
  totalPrice: number;
}

export function Panier({ items, onUpdateQuantity, onRemove, totalPrice }: PanierProps) {
  const shippingCost = totalPrice > 50000 ? 0 : 2000;
  const total = totalPrice + shippingCost;

  if (items.length === 0) {
    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-slate-400" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Votre panier est vide
            </h1>
            <p className="text-slate-600 mb-6">
              Découvrez nos produits et ajoutez-les à votre panier
            </p>
            <Link to="/boutique">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Continuer les achats
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <Link 
          to="/boutique" 
          className="inline-flex items-center text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Continuer les achats
        </Link>

        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Mon panier ({items.length} article{items.length > 1 ? 's' : ''})
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div 
                key={item.product.id}
                className="bg-white rounded-xl p-4 flex gap-4"
              >
                {/* Image */}
                <Link to={`/produit/${item.product.id}`}>
                  <div className="w-24 h-24 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link to={`/produit/${item.product.id}`}>
                    <h3 className="font-semibold text-slate-900 hover:text-blue-600 transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-slate-500 mb-2">
                    {item.product.unit}
                  </p>
                  <p className="font-bold text-blue-600">
                    {item.product.price.toLocaleString()} FCFA
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => onRemove(item.product.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>

                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="p-2 hover:bg-slate-100"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="p-2 hover:bg-slate-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-slate-900 mb-6">
                Récapitulatif
              </h2>

              {/* Promo Code */}
              <div className="flex gap-2 mb-6">
                <Input placeholder="Code promo" />
                <Button variant="outline">Appliquer</Button>
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-600">
                  <span>Sous-total</span>
                  <span>{totalPrice.toLocaleString()} FCFA</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    Livraison
                  </span>
                  <span>
                    {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toLocaleString()} FCFA`}
                  </span>
                </div>
                {shippingCost === 0 && (
                  <p className="text-sm text-green-600">
                    Livraison gratuite !
                  </p>
                )}
                <div className="border-t pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-blue-600">{total.toLocaleString()} FCFA</span>
                  </div>
                </div>
              </div>

              {/* Checkout */}
              <Button className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg">
                Passer la commande
              </Button>

              {/* Info */}
              <div className="mt-6 space-y-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  Livraison en 24-48h
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Partout en Côte d'Ivoire
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
