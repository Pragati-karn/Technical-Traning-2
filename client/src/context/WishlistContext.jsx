import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from './AuthContext';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (user && user.wishlist) {
      if (typeof user.wishlist[0] === 'object') {
        setWishlist(user.wishlist.map((item) => item._id || item));
      } else {
        setWishlist(user.wishlist);
      }
    } else {
      setWishlist([]);
    }
  }, [user]);

  const toggleWishlist = async (productId) => {
    if (!user) {
      alert('Please login to add items to your wishlist');
      return false;
    }

    try {
      const { data } = await API.post(`/products/${productId}/wishlist`);
      setWishlist(data.wishlist);
      return data.inWishlist;
    } catch (err) {
      console.error('Wishlist toggle error:', err);
      return false;
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.includes(productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};
