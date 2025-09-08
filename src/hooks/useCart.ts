import { useState, useEffect } from 'react';
import { CartItem } from '@/lib/types';
import { getPriceByProductAndTier } from '@/lib/products';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  // Cargar carrito desde localStorage al inicializar
  useEffect(() => {
    const savedCart = localStorage.getItem('carrito');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  // Guardar carrito en localStorage cuando cambie
  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items));
  }, [items]);

  const addItem = (productId: number, planId: number, quantity: number) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(
        item => item.productId === productId && item.planId === planId
      );

      if (existingItem) {
        return prevItems.map(item =>
          item.productId === productId && item.planId === planId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { productId, planId, quantity }];
      }
    });
  };

  const removeItem = (productId: number, planId: number) => {
    setItems(prevItems =>
      prevItems.filter(
        item => !(item.productId === productId && item.planId === planId)
      )
    );
  };

  const updateQuantity = (productId: number, planId: number, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, planId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.productId === productId && item.planId === planId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const priceInfo = getPriceByProductAndTier(item.productId, item.planId);
      if (priceInfo && typeof priceInfo.price === 'number') {
        return total + priceInfo.price * item.quantity;
      }
      return total;
    }, 0);
  };

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
  };
}