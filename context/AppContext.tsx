import React, { createContext, useContext, useState } from 'react';
import {
  Product,
  CartItem,
  Category,
  mockProducts,
  MOCK_USER_ID,
  MOCK_USER_NAME,
} from '../data/mockProducts';

type NewListing = {
  title: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
};

type AppContextType = {
  listings: Product[];
  cart: CartItem[];
  myListings: Product[];
  addListing: (data: NewListing) => void;
  removeListing: (id: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateCartQty: (id: string, quantity: number) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState<Product[]>(mockProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const myListings = listings.filter(p => p.sellerId === MOCK_USER_ID);

  function addListing(data: NewListing) {
    const newProduct: Product = {
      ...data,
      id: Date.now().toString(),
      sellerId: MOCK_USER_ID,
      sellerName: MOCK_USER_NAME,
    };
    setListings(prev => [newProduct, ...prev]);
  }

  function removeListing(id: string) {
    setListings(prev => prev.filter(p => p.id !== id));
    setCart(prev => prev.filter(item => item.product.id !== id));
  }

  function addToCart(product: Product) {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCart(prev => prev.filter(item => item.product.id !== id));
  }

  function updateCartQty(id: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === id ? { ...item, quantity } : item
      )
    );
  }

  return (
    <AppContext.Provider
      value={{
        listings,
        cart,
        myListings,
        addListing,
        removeListing,
        addToCart,
        removeFromCart,
        updateCartQty,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
