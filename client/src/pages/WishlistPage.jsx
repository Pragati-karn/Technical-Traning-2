import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import { WishlistContext } from '../context/WishlistContext';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const { wishlist } = useContext(WishlistContext);
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlistProducts();
  }, [wishlist]);

  const fetchWishlistProducts = async () => {
    if (!wishlist || wishlist.length === 0) {
      setWishlistProducts([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const { data } = await API.get('/products');
      const filtered = data.filter((p) => wishlist.includes(p._id));
      setWishlistProducts(filtered);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch wishlist items:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-red-50 text-red-500 rounded-xl">
          <Heart className="w-6 h-6 fill-red-500" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900">Your Saved Wishlist</h1>
          <p className="text-xs text-gray-500">
            {wishlistProducts.length} items saved for quick re-ordering
          </p>
        </div>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 max-w-md mx-auto my-8 shadow-sm">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-800 mb-1">Your Wishlist is Empty</h3>
          <p className="text-xs text-gray-500 mb-4">
            Tap the heart icon on any grocery product to save it here for later.
          </p>
          <Link
            to="/"
            className="inline-block bg-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-brand-700 transition"
          >
            Explore Groceries
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {wishlistProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
