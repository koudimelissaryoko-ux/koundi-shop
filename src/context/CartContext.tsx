'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, User, Order } from '@/types';

interface CartContextType {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  register: (user: User, password: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<User>) => void;
  orders: Order[];
  createOrder: (address: string, city: string, phone: string) => Order | null;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Initialisation à partir du localStorage (uniquement côté client)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedCart = localStorage.getItem('koundi_cart');
      const storedWishlist = localStorage.getItem('koundi_wishlist');
      const storedUser = localStorage.getItem('koundi_user');
      const storedOrders = localStorage.getItem('koundi_orders');

      if (storedCart) setCart(JSON.parse(storedCart));
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedOrders) setOrders(JSON.parse(storedOrders));
    }
  }, []);

  // Persistance dans le localStorage
  useEffect(() => {
    localStorage.setItem('koundi_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('koundi_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('koundi_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('koundi_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('koundi_orders', JSON.stringify(orders));
  }, [orders]);

  // Actions Panier
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  // Actions Favoris
  const toggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId: number) => {
    return wishlist.some((p) => p.id === productId);
  };

  // Actions Utilisateur (Simulation d'authentification)
  const login = (email: string, password: string): boolean => {
    // Profil test par défaut
    if (email === "test@koundi.com" && password === "password") {
      setUser({
        firstName: "Melissa",
        lastName: "Kouamé",
        email: "test@koundi.com",
        phone: "+225 0707070707",
        address: "Cocody, Rue des Jardins",
        city: "Abidjan"
      });
      return true;
    }
    
    // Création d'une session temporaire si non existante
    setUser({
      firstName: email.split('@')[0],
      lastName: "Koundi Client",
      email: email,
      phone: "+225 0000000000",
      address: "",
      city: ""
    });
    return true;
  };

  const register = (newUser: User, password: string): boolean => {
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (profile: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...profile } : null));
  };

  // Créer une commande
  const createOrder = (address: string, city: string, phone: string): Order | null => {
    if (cart.length === 0) return null;
    
    const newOrder: Order = {
      id: "KND-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('fr-FR'),
      status: 'pending',
      items: [...cart],
      total: cartTotal
    };
    
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    
    // Mettre à jour l'adresse et téléphone de l'utilisateur s'il est connecté
    if (user) {
      updateProfile({ address, city, phone });
    }
    
    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        user,
        isLoggedIn: !!user,
        login,
        register,
        logout,
        updateProfile,
        orders,
        createOrder,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
