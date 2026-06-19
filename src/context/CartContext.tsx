'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductColor, Size } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, size: Size, color: ProductColor, quantity: number) => void;
  removeFromCart: (productId: string, size: Size, color: ProductColor) => void;
  updateQuantity: (productId: string, size: Size, color: ProductColor, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  subtotal: number;
  tax: number;
  shipping: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, size: Size, color: ProductColor, quantity: number) => {
    setItems(prev => {
      const existing = prev.find(
        item => item.product.id === product.id && item.size === size && item.color.name === color.name
      );
      
      if (existing) {
        return prev.map(item =>
          item === existing ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      
      return [...prev, { product, size, color, quantity }];
    });
    setIsOpen(true);
  };

  const removeFromCart = (productId: string, size: Size, color: ProductColor) => {
    setItems(prev => prev.filter(
      item => !(item.product.id === productId && item.size === size && item.color.name === color.name)
    ));
  };

  const updateQuantity = (productId: string, size: Size, color: ProductColor, quantity: number) => {
    if (quantity < 1) return;
    setItems(prev => prev.map(item =>
      item.product.id === productId && item.size === size && item.color.name === color.name
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => setItems([]);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.08;
  const totalPrice = subtotal + shipping + tax;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      items, addToCart, removeFromCart, updateQuantity, clearCart,
      totalItems, totalPrice, subtotal, tax, shipping, isOpen, setIsOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};