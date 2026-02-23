import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { Boutique } from '@/pages/Boutique';
import { Produit } from '@/pages/Produit';
import { Panier } from '@/pages/Panier';
import { Connexion } from '@/pages/Connexion';
import { Inscription } from '@/pages/Inscription';
import { Compte } from '@/pages/Compte';
import { Marketplace } from '@/pages/Marketplace';
import { Blog } from '@/pages/Blog';
import { Contact } from '@/pages/Contact';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/hooks/useAuth';
import type { Product } from '@/types';
import './App.css';

function App() {
  const { 
    items, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    totalItems, 
    totalPrice 
  } = useCart();
  
  const { user, isLoading, login, register, logout, updateProfile } = useAuth();

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    addToCart(product, quantity);
    toast.success(`${product.name} ajouté au panier`, {
      description: `${quantity} x ${product.price.toLocaleString()} FCFA`,
      action: {
        label: 'Voir le panier',
        onClick: () => window.location.href = '/panier'
      }
    });
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header 
          cartCount={totalItems} 
          user={user} 
          onLogout={logout} 
        />
        
        <Routes>
          <Route 
            path="/" 
            element={<Home onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="/boutique" 
            element={<Boutique onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="/produit/:id" 
            element={<Produit onAddToCart={handleAddToCart} />} 
          />
          <Route 
            path="/panier" 
            element={
              <Panier 
                items={items} 
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
                totalPrice={totalPrice}
              />
            } 
          />
          <Route 
            path="/connexion" 
            element={<Connexion onLogin={login} isLoading={isLoading} />} 
          />
          <Route 
            path="/inscription" 
            element={<Inscription onRegister={register} isLoading={isLoading} />} 
          />
          <Route 
            path="/compte" 
            element={
              <Compte 
                user={user} 
                onLogout={logout}
                onUpdateProfile={updateProfile}
              />
            } 
          />
          <Route 
            path="/compte/*" 
            element={
              <Compte 
                user={user} 
                onLogout={logout}
                onUpdateProfile={updateProfile}
              />
            } 
          />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Fallback route */}
          <Route 
            path="*" 
            element={
              <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-slate-900 mb-4">404</h1>
                  <p className="text-slate-600 mb-6">Page non trouvée</p>
                  <a href="/" className="text-blue-600 hover:underline">
                    Retour à l'accueil
                  </a>
                </div>
              </main>
            } 
          />
        </Routes>
        
        <Footer />
        <Toaster position="top-right" richColors />
      </div>
    </BrowserRouter>
  );
}

export default App;
