// Types pour N.C. Volaille

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  stock: number;
  badge?: 'Nouveau' | 'Promo' | 'Populaire' | 'Épuisé';
  rating: number;
  reviews: number;
  unit: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'client' | 'fournisseur' | 'admin';
  avatar?: string;
  address?: Address;
  createdAt: Date;
}

export interface Address {
  street: string;
  city: string;
  region: string;
  postalCode: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'en_attente' | 'confirmee' | 'en_cours' | 'livree' | 'annulee';
  paymentMethod: 'mobile_money' | 'carte' | 'especes';
  paymentStatus: 'en_attente' | 'payee' | 'remboursee';
  deliveryAddress: Address;
  createdAt: Date;
  updatedAt: Date;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  publishedAt: Date;
  readTime: number;
}

export interface MarketplaceItem {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  seller: User;
  type: 'vente' | 'echange' | 'troc';
  category: string;
  location: string;
  createdAt: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface Stats {
  clients: number;
  products: number;
  orders: number;
  satisfaction: number;
}
