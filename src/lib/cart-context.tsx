'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  ShopifyCart,
  getCart,
  createCart,
  addToCart as shopifyAddToCart,
  updateCartLines,
  removeFromCart as shopifyRemoveFromCart
} from '@/lib/shopify';

interface CartContextValue {
  cart: ShopifyCart | null;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  updateQuantity: (lineId: string, quantity: number) => Promise<void>;
  itemCount: number;
  isLoading: boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen(v => !v), []);

  // Initialize cart from localStorage or create a new one
  useEffect(() => {
    async function initCart() {
      setIsLoading(true);
      const savedCartId = localStorage.getItem('nairobi_sole_cart_id');

      if (savedCartId) {
        const existingCart = await getCart(savedCartId);
        if (existingCart) {
          setCart(existingCart);
          setIsLoading(false);
          return;
        }
      }

      // If no saved ID or cart not found, we don't create one until an item is added
      // to avoid creating empty carts on every first visit.
      setIsLoading(false);
    }
    initCart();
  }, []);

  const addItem = useCallback(async (variantId: string, quantity = 1) => {
    setIsLoading(true);
    let currentCartId = cart?.id || localStorage.getItem('nairobi_sole_cart_id');

    let updatedCart: ShopifyCart | null = null;

    if (!currentCartId) {
      updatedCart = await createCart([{ variantId, quantity }]);
      if (updatedCart) {
        localStorage.setItem('nairobi_sole_cart_id', updatedCart.id);
      }
    } else {
      updatedCart = await shopifyAddToCart(currentCartId, [{ variantId, quantity }]);
    }

    if (updatedCart) {
      setCart(updatedCart);
      setIsOpen(true);
    }
    setIsLoading(false);
  }, [cart]);

  const removeItem = useCallback(async (lineId: string) => {
    if (!cart?.id) return;
    setIsLoading(true);
    const updatedCart = await shopifyRemoveFromCart(cart.id, [lineId]);
    if (updatedCart) {
      setCart(updatedCart);
    }
    setIsLoading(false);
  }, [cart]);

  const updateQuantity = useCallback(async (lineId: string, quantity: number) => {
    if (!cart?.id) return;
    if (quantity <= 0) {
      await removeItem(lineId);
      return;
    }
    setIsLoading(true);
    const updatedCart = await updateCartLines(cart.id, [{ id: lineId, quantity }]);
    if (updatedCart) {
      setCart(updatedCart);
    }
    setIsLoading(false);
  }, [cart, removeItem]);

  const itemCount = cart?.totalQuantity || 0;

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        itemCount,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
