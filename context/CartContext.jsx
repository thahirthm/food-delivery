'use client';

import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const savedCart = localStorage.getItem('foodDeliveryCart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    }
    setLoading(false);
  }, []);
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('foodDeliveryCart', JSON.stringify(cart));
    }
  }, [cart, loading]);

  const addToCart = (product) => {
    const newItem = {
      ...product,
      cartId: Date.now() + Math.random(),
      quantity: 1,
    };
    setCart([...cart, newItem]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartId);
    } else {
      setCart(
        cart.map((item) =>
          item.cartId === cartId ? { ...item, quantity } : item
        )
      );
    }
  };

  const increaseQuantity = (cartId) => {
    setCart(
      cart.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (cartId) => {
    setCart(
      cart.map((item) => {
        if (item.cartId === cartId) {
          const newQuantity = (item.quantity || 1) - 1;
          if (newQuantity <= 0) {
            return null;
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item !== null)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        clearCart: () => setCart([]),
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
