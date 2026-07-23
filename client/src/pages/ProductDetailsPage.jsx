import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import {
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Zap,
  Truck,
  ShieldCheck,
  Star,
  ArrowLeft,
} from 'lucide-react';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch product details:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-bold text-gray-800">Product Not Found</h2>
        <Link to="/" className="text-brand-600 font-bold hover:underline mt-4 inline-block">
          Return to Home
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const price = product.price;
  const discountPrice = product.discountPrice;
  const hasDiscount = discountPrice && discountPrice > 0 && discountPrice < price;
  const finalPrice = hasDiscount ? discountPrice : price;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-xs font-bold text-gray-600 hover:text-brand-600 mb-6 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Store</span>
      </Link>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Product Image */}
        <div className="relative bg-gray-50 rounded-2xl p-6 flex items-center justify-center border border-gray-100 aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain max-h-[350px]"
          />
          <button
            onClick={() => toggleWishlist(product._id)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-md border border-gray-100"
          >
            <Heart
              className={`w-5 h-5 ${
                inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            />
          </button>
        </div>

        {/* Right Details */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-700 font-extrabold text-xs px-3 py-1 rounded-full mb-3 border border-amber-200">
              <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Delivered in 10-15 Minutes</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-2">
              {product.name}
            </h1>
            <p className="text-sm font-semibold text-gray-400 mb-4">{product.unit || '1 unit'}</p>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-4 text-xs font-bold text-gray-600">
              <div className="flex items-center text-amber-400 bg-amber-50 px-2 py-0.5 rounded-md">
                <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" />
                <span>{product.rating || 4.8}</span>
              </div>
              <span>|</span>
              <span className="text-brand-700">Verified Organic Fresh</span>
            </div>

            {/* Price Box */}
            <div className="flex items-baseline space-x-3 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{finalPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-base text-gray-400 line-through font-semibold">
                  ₹{price.toFixed(2)}
                </span>
              )}
              {hasDiscount && (
                <span className="bg-red-100 text-red-600 text-xs font-extrabold px-2 py-0.5 rounded-md">
                  SAVE ₹{(price - discountPrice).toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1 mb-6">
              <h4 className="text-xs font-extrabold text-gray-700 uppercase tracking-wider">Product Description</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          </div>

          {/* Quantity Selector & Add Button */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-300 rounded-xl p-1 bg-gray-50">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-white rounded-lg transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-bold text-sm">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  disabled={qty >= product.stock}
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-white rounded-lg transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, qty)}
                disabled={product.stock <= 0}
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>{product.stock > 0 ? 'Add To FreshCart' : 'Out of Stock'}</span>
              </button>
            </div>

            {/* Assurance Badges */}
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-gray-600 pt-2">
              <div className="flex items-center space-x-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                <Truck className="w-4 h-4 text-brand-600" />
                <span>Express 10 Min Delivery</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                <ShieldCheck className="w-4 h-4 text-brand-600" />
                <span>100% Quality Inspected</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetailsPage;
