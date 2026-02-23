import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  Bell, 
  LogOut,
  Edit,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { User as UserType } from '@/types';

interface CompteProps {
  user: UserType | null;
  onLogout: () => void;
  onUpdateProfile: (data: Partial<UserType>) => void;
}

export function Compte({ user, onLogout, onUpdateProfile }: CompteProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  if (!user) {
    return (
      <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Veuillez vous connecter
          </h1>
          <p className="text-slate-600 mb-6">
            Connectez-vous pour accéder à votre espace client
          </p>
          <Link to="/connexion">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Se connecter
            </Button>
          </Link>
        </div>
      </main>
    );
  }

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const menuItems = [
    { icon: Package, label: 'Mes commandes', href: '/compte/commandes' },
    { icon: Heart, label: 'Mes favoris', href: '/compte/favoris' },
    { icon: MapPin, label: 'Mes adresses', href: '/compte/adresses' },
    { icon: CreditCard, label: 'Moyens de paiement', href: '/compte/paiement' },
    { icon: Bell, label: 'Notifications', href: '/compte/notifications' },
  ];

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          Mon compte
        </h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 mb-6">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar}
                  alt={user.firstName}
                  className="w-16 h-16 rounded-full bg-slate-100"
                />
                <div>
                  <p className="font-semibold text-slate-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                    {user.role === 'fournisseur' ? 'Fournisseur' : 'Client'}
                  </span>
                </div>
              </div>
            </div>

            <nav className="bg-white rounded-xl overflow-hidden">
              {menuItems.map((item, index) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors ${
                    index !== menuItems.length - 1 ? 'border-b' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-slate-400" />
                    <span className="text-slate-700">{item.label}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>
              ))}
              <button
                onClick={onLogout}
                className="w-full flex items-center gap-3 p-4 text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Déconnexion</span>
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="profile">
              <TabsList className="mb-6">
                <TabsTrigger value="profile">Profil</TabsTrigger>
                <TabsTrigger value="orders">Commandes récentes</TabsTrigger>
                <TabsTrigger value="security">Sécurité</TabsTrigger>
              </TabsList>

              <TabsContent value="profile">
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Informations personnelles</h2>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      {isEditing ? 'Enregistrer' : 'Modifier'}
                    </Button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Prénom</Label>
                      <Input
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Nom</Label>
                      <Input
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Téléphone</Label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="orders">
                <div className="bg-white rounded-xl p-6">
                  <h2 className="text-xl font-semibold mb-6">Commandes récentes</h2>
                  <div className="text-center py-12 text-slate-500">
                    <Package className="h-12 w-12 mx-auto mb-4 text-slate-300" />
                    <p>Vous n'avez pas encore de commandes</p>
                    <Link to="/boutique">
                      <Button className="mt-4 bg-blue-600 hover:bg-blue-700">
                        Découvrir la boutique
                      </Button>
                    </Link>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="security">
                <div className="bg-white rounded-xl p-6">
                  <h2 className="text-xl font-semibold mb-6">Sécurité du compte</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Mot de passe</p>
                        <p className="text-sm text-slate-500">Dernière modification il y a 3 mois</p>
                      </div>
                      <Button variant="outline">Modifier</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">Authentification à deux facteurs</p>
                        <p className="text-sm text-slate-500">Non activée</p>
                      </div>
                      <Button variant="outline">Activer</Button>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  );
}
