import React, { useContext } from 'react';
import { Heart, Plus, Minus, Star, Zap } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const { cartItems, addToCart, updateQuantity } = useContext(CartContext);
  const { toggleWishlist, isInWishlist } = useContext(WishlistContext);

  const cartItem = cartItems.find((item) => item.productId === product._id);
  const qtyInCart = cartItem ? cartItem.quantity : 0;
  const inWishlist = isInWishlist(product._id);

  const price = product.price;
  const discountPrice = product.discountPrice;
  const hasDiscount = discountPrice && discountPrice > 0 && discountPrice < price;
  const finalPrice = hasDiscount ? discountPrice : price;
  const discountPercent = hasDiscount ? Math.round(((price - discountPrice) / price) * 100) : 0;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-3 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all duration-300 relative group">
      
      {/* Wishlist Button */}
      <button
        onClick={() => toggleWishlist(product._id)}
        className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-white/90 shadow-sm border border-gray-100 hover:scale-110 transition"
        title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart
          className={`w-4 h-4 ${
            inWishlist ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
          }`}
        />
      </button>

      {/* Discount Badge */}
      {hasDiscount && (
        <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-red-600 to-amber-500 text-white font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-md shadow-sm">
          {discountPercent}% OFF
        </span>
      )}

      {/* Image Container */}
      <Link to={`/product/${product._id}`} className="block overflow-hidden rounded-xl mb-3 aspect-square bg-gray-50 flex items-center justify-center p-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Category / Delivery Time */}
          <div className="flex items-center space-x-1 mb-1">
            <Zap className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span className="text-[11px] font-bold text-gray-500">10 MINS</span>
          </div>

          <Link to={`/product/${product._id}`}>
            <h3 className="font-bold text-gray-800 text-sm line-clamp-2 hover:text-brand-600 transition mb-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-gray-400 font-medium mb-2">{product.unit || '1 unit'}</p>
        </div>

        {/* Pricing & Add Button */}
        <div className="pt-2 border-t border-gray-50 flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-base font-extrabold text-slate-900">
                ₹{finalPrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-400 line-through">
                  ₹{price.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Add / Quantity Counter */}
          {qtyInCart === 0 ? (
            <button
              onClick={() => addToCart(product, 1)}
              disabled={product.stock <= 0}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm flex items-center space-x-1 ${
                product.stock > 0
                  ? 'bg-brand-50 text-brand-700 border border-brand-200 hover:bg-brand-600 hover:text-white'
                  : 'bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed'
              }`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{product.stock > 0 ? 'ADD' : 'OUT'}</span>
            </button>
          ) : (
            <div className="flex items-center bg-brand-600 text-white rounded-lg p-0.5 shadow-sm">
              <button
                onClick={() => updateQuantity(product._id, qtyInCart - 1)}
                className="w-6 h-6 flex items-center justify-center hover:bg-brand-700 rounded transition"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold px-2">{qtyInCart}</span>
              <button
                onClick={() => updateQuantity(product._id, qtyInCart + 1)}
                disabled={qtyInCart >= product.stock}
                className="w-6 h-6 flex items-center justify-center hover:bg-brand-700 rounded transition disabled:opacity-50"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
