import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState(() => {
    const local = localStorage.getItem('localCart');
    return local ? JSON.parse(local) : [];
  });

  const [loading, setLoading] = useState(false);

  // Sync with Backend Cart if user is logged in
  const fetchCart = async () => {
    if (user && user.token) {
      try {
        setLoading(true);
        const { data } = await API.get('/cart');
        if (data && data.items) {
          const formatted = data.items.map((item) => ({
            product: item.product,
            productId: item.product._id || item.product,
            quantity: item.quantity,
            price: item.price,
          }));
          setCartItems(formatted);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch backend cart:', err);
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchCart();
  }, [user]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem('localCart', JSON.stringify(cartItems));
    }
  }, [cartItems, user]);

  const addToCart = async (product, qty = 1) => {
    const priceToUse = product.discountPrice && product.discountPrice > 0 ? product.discountPrice : product.price;

    if (user && user.token) {
      try {
        await API.post('/cart', { productId: product._id, quantity: qty });
        await fetchCart();
      } catch (err) {
        console.error('Error adding to backend cart:', err);
      }
    } else {
      setCartItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.productId === product._id);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex].quantity += qty;
          return updated;
        } else {
          return [
            ...prev,
            {
              product,
              productId: product._id,
              quantity: qty,
              price: priceToUse,
            },
          ];
        }
      });
    }
  };

  const updateQuantity = async (productId, qty) => {
    if (user && user.token) {
      try {
        await API.put(`/cart/${productId}`, { quantity: qty });
        await fetchCart();
      } catch (err) {
        console.error('Error updating backend cart:', err);
      }
    } else {
      setCartItems((prev) => {
        if (qty <= 0) {
          return prev.filter((item) => item.productId !== productId);
        }
        return prev.map((item) =>
          item.productId === productId ? { ...item, quantity: qty } : item
        );
      });
    }
  };

  const removeFromCart = async (productId) => {
    if (user && user.token) {
      try {
        await API.delete(`/cart/${productId}`);
        await fetchCart();
      } catch (err) {
        console.error('Error removing from backend cart:', err);
      }
    } else {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId));
    }
  };

  const clearCart = async () => {
    if (user && user.token) {
      try {
        await API.delete('/cart');
      } catch (err) {
        console.error('Error clearing backend cart:', err);
      }
    }
    setCartItems([]);
    localStorage.removeItem('localCart');
  };

  const cartTotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.price || item.product?.discountPrice || item.product?.price || 0;
    return acc + itemPrice * item.quantity;
  }, 0);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
        loading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
