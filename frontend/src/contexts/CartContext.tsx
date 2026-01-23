import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Cart, CartItem } from '../types/payment';

interface CartContextType {
  cart: Cart;
  addToCart: (item: CartItem) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const INITIAL_CART_STATE: Cart = {
  items: [],
  total: 0,
  finalTotal: 0,
  currency: 'INR',
  discount: 0
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(INITIAL_CART_STATE);

  const addToCart = (item: CartItem) => {
    setCart(prevCart => {
      // Check if item already exists in cart
      const existingItem = prevCart.items.find(
        cartItem => cartItem.courseId === item.courseId
      );

      if (existingItem) {
        return prevCart; // Item already in cart
      }

      const newItems = [...prevCart.items, item];
      const newTotal = newItems.reduce((sum, item) => sum + item.price, 0);
      const newDiscount = newItems.reduce((sum, item) => sum + (item.discount || 0), 0);
      const newFinalTotal = newTotal - newDiscount;

      return {
        ...prevCart,
        items: newItems,
        total: newTotal,
        discount: newDiscount,
        finalTotal: newFinalTotal
      };
    });
  };

  const removeFromCart = (courseId: string) => {
    setCart(prevCart => {
      const newItems = prevCart.items.filter(
        item => item.courseId !== courseId
      );
      const newTotal = newItems.reduce((sum, item) => sum + item.price, 0);
      const newDiscount = newItems.reduce((sum, item) => sum + (item.discount || 0), 0);
      const newFinalTotal = newTotal - newDiscount;

      return {
        ...prevCart,
        items: newItems,
        total: newTotal,
        discount: newDiscount,
        finalTotal: newFinalTotal
      };
    });
  };

  const clearCart = () => {
    setCart(INITIAL_CART_STATE);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
