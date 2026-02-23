import { useState, useCallback, useEffect } from 'react';
import type { User } from '@/types';

const AUTH_STORAGE_KEY = 'nc-volaille-auth';

// Mock user for demo
const mockUser: User = {
  id: '1',
  email: 'client@example.com',
  firstName: 'Kouamé',
  lastName: 'Kouassi',
  phone: '+225 01 23 45 67 89',
  role: 'client',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kouame',
  address: {
    street: 'Rue des Jardins',
    city: 'Abidjan',
    region: 'Lagunes',
    postalCode: '01'
  },
  createdAt: new Date('2024-01-01')
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  }, [user]);

  const login = useCallback(async (_email: string, _password: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setUser(mockUser);
    setIsLoading(false);
    return true;
  }, []);

  const register = useCallback(async (data: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    role: 'client' | 'fournisseur';
  }) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      role: data.role,
      createdAt: new Date()
    };
    setUser(newUser);
    setIsLoading(false);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  }, []);

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    updateProfile
  };
}
