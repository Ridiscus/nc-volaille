import type { Product, Category, Testimonial, BlogPost, MarketplaceItem } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Poulet de chair',
    description: 'Poulet de chair de qualité supérieure, élevé en liberté avec une alimentation naturelle. Viande tendre et savoureuse.',
    price: 5000,
    image: '/product-poulet-chair.jpg',
    category: 'chairs',
    stock: 50,
    badge: 'Populaire',
    rating: 4.8,
    reviews: 124,
    unit: 'unité'
  },
  {
    id: '2',
    name: 'Pondeuse ISA Brown',
    description: 'Poule pondeuse de race ISA Brown, excellente productivité d\'œufs. Vaccinée et en bonne santé.',
    price: 3500,
    image: '/product-pondeuse.jpg',
    category: 'pondeuses',
    stock: 30,
    badge: 'Nouveau',
    rating: 4.9,
    reviews: 89,
    unit: 'unité'
  },
  {
    id: '3',
    name: 'Œufs frais (plateau 30)',
    description: 'Œufs frais du jour, provenant de nos poules élevées en plein air. Jaune orangé et blanc ferme.',
    price: 2000,
    image: '/product-oeufs.jpg',
    category: 'oeufs',
    stock: 100,
    rating: 4.7,
    reviews: 256,
    unit: 'plateau'
  },
  {
    id: '4',
    name: 'Aliment démarrage',
    description: 'Aliment de démarrage pour poussins, riche en protéines et vitamines essentielles pour une croissance optimale.',
    price: 15000,
    image: '/product-aliment.jpg',
    category: 'aliments',
    stock: 25,
    rating: 4.6,
    reviews: 67,
    unit: 'sac 50kg'
  },
  {
    id: '5',
    name: 'Poulet hybride',
    description: 'Poulet hybride de haute performance, croissance rapide avec une excellente conversion alimentaire.',
    price: 4500,
    image: '/product-poulet-hybride.jpg',
    category: 'hybrides',
    stock: 40,
    rating: 4.5,
    reviews: 78,
    unit: 'unité'
  },
  {
    id: '6',
    name: 'Volaille africaine',
    description: 'Poule de race locale africaine, rustique et résistante aux maladies. Parfaite pour l\'élevage traditionnel.',
    price: 6000,
    image: '/product-volaille-africaine.jpg',
    category: 'volailles-africaines',
    stock: 20,
    rating: 4.8,
    reviews: 45,
    unit: 'unité'
  },
  {
    id: '7',
    name: 'Abreuvoir automatique',
    description: 'Abreuvoir automatique pour volailles, capacité 10L, facile à nettoyer et durable.',
    price: 8500,
    image: '/product-abreuvoir.jpg',
    category: 'equipements',
    stock: 15,
    rating: 4.4,
    reviews: 34,
    unit: 'unité'
  },
  {
    id: '8',
    name: 'Mangeoire automatique',
    description: 'Mangeoire automatique en plastique résistant, capacité 15kg, idéale pour l\'alimentation en libre-service.',
    price: 5500,
    image: '/product-mangeoire.jpg',
    category: 'equipements',
    stock: 20,
    rating: 4.3,
    reviews: 28,
    unit: 'unité'
  }
];

export const categories: Category[] = [
  {
    id: 'pondeuses',
    name: 'Pondeuses',
    description: 'Poules pondeuses de race pure',
    icon: 'Egg',
    color: 'bg-amber-100 text-amber-600'
  },
  {
    id: 'chairs',
    name: 'Chairs',
    description: 'Poulets de chair de qualité',
    icon: 'Chicken',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    id: 'hybrides',
    name: 'Hybrides',
    description: 'Race hybride performante',
    icon: 'Layers',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    id: 'volailles-africaines',
    name: 'Volailles Africaines',
    description: 'Race locale traditionnelle',
    icon: 'Sun',
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    id: 'oeufs',
    name: 'Œufs',
    description: 'Œufs frais du jour',
    icon: 'Egg',
    color: 'bg-rose-100 text-rose-600'
  },
  {
    id: 'aliments',
    name: 'Aliments',
    description: 'Aliments nutritifs pour volailles',
    icon: 'Wheat',
    color: 'bg-green-100 text-green-600'
  },
  {
    id: 'equipements',
    name: 'Équipements',
    description: 'Matériel d\'élevage',
    icon: 'Settings',
    color: 'bg-slate-100 text-slate-600'
  },
  {
    id: 'conseils',
    name: 'Conseils',
    description: 'Expertise avicole',
    icon: 'BookOpen',
    color: 'bg-purple-100 text-purple-600'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Amadou Koné',
    role: 'Éleveur',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=amadou',
    content: 'Excellent service ! Les volailles sont de grande qualité et la livraison est rapide. Je recommande vivement N.C. Volaille à tous les éleveurs.',
    rating: 5
  },
  {
    id: '2',
    name: 'Marie Loba',
    role: 'Restauratrice',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marie',
    content: 'Je recommande N.C. Volaille pour leur professionnalisme et leur sérieux. Les produits sont toujours frais et de qualité constante.',
    rating: 5
  },
  {
    id: '3',
    name: 'Koffi Bamba',
    role: 'Fournisseur',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=koffi',
    content: 'La plateforme m\'a permis de trouver des clients pour mes produits. Le système est simple et les paiements sont sécurisés.',
    rating: 4
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Comment bien démarrer un élevage de poules pondeuses',
    excerpt: 'Découvrez les étapes essentielles pour lancer votre élevage de poules pondeuses avec succès, du choix de la race à la gestion quotidienne.',
    content: '',
    image: '/blog-elevage.jpg',
    category: 'Conseils',
    author: 'Expert N.C. Volaille',
    publishedAt: new Date('2024-01-15'),
    readTime: 8
  },
  {
    id: '2',
    title: 'Nouvelle promotion sur les poulets de chair',
    excerpt: 'Profitez de notre promotion spéciale sur les poulets de chair. Prix réduits pour les commandes en gros. Livraison gratuite disponible.',
    content: '',
    image: '/blog-promo.jpg',
    category: 'Promotions',
    author: 'Équipe N.C. Volaille',
    publishedAt: new Date('2024-01-12'),
    readTime: 3
  },
  {
    id: '3',
    title: 'Les bienfaits des œufs frais pour la santé',
    excerpt: 'Les œufs frais sont une excellente source de protéines et de nutriments essentiels. Découvrez leurs bienfaits pour votre santé.',
    content: '',
    image: '/blog-oeufs.jpg',
    category: 'Nutrition',
    author: 'Dr. Aminata Diallo',
    publishedAt: new Date('2024-01-10'),
    readTime: 5
  }
];

export const marketplaceItems: MarketplaceItem[] = [
  {
    id: '1',
    title: 'Poussins de 3 semaines',
    description: 'Poussins de 3 semaines, race locale, en bonne santé',
    price: 800,
    image: '/marketplace-1.jpg',
    seller: {
      id: 's1',
      email: 'seller1@example.com',
      firstName: 'Jean',
      lastName: 'Kouassi',
      phone: '+225 01 23 45 67',
      role: 'fournisseur'
    } as any,
    type: 'vente',
    category: 'pondeuses',
    location: 'Abidjan, Cocody',
    createdAt: new Date('2024-01-20')
  },
  {
    id: '2',
    title: 'Fumier de poule',
    description: 'Fumier de poule séché, excellent engrais naturel',
    price: 5000,
    image: '/marketplace-2.jpg',
    seller: {
      id: 's2',
      email: 'seller2@example.com',
      firstName: 'Aïcha',
      lastName: 'Touré',
      phone: '+225 02 34 56 78',
      role: 'fournisseur'
    } as any,
    type: 'vente',
    category: 'engrais',
    location: 'Bouaké',
    createdAt: new Date('2024-01-19')
  },
  {
    id: '3',
    title: 'Cage de transport',
    description: 'Cage de transport pour volailles, capacité 10 poules',
    price: 15000,
    image: '/marketplace-3.jpg',
    seller: {
      id: 's3',
      email: 'seller3@example.com',
      firstName: 'Paul',
      lastName: 'Yao',
      phone: '+225 03 45 67 89',
      role: 'client'
    } as any,
    type: 'echange',
    category: 'equipements',
    location: 'Yamoussoukro',
    createdAt: new Date('2024-01-18')
  }
];

export const stats = {
  clients: 500,
  products: 50,
  orders: 1200,
  satisfaction: 98
};
