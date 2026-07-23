import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  const tax = cartTotal * 0.05; // 5% GST
  const deliveryFee = cartTotal > 500 || cartTotal === 0 ? 0 : 49;
  const grandTotal = cartTotal + tax + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center max-w-md">
        <div className="w-20 h-20 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Looks like you haven't added any fresh groceries to your cart yet. Explore our top daily essentials and get them delivered in 10 minutes!
        </p>
        <Link
          to="/"
          className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-6 py-3 rounded-full shadow-lg transition"
        >
          Start Shopping Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Your FreshCart Items</h1>
          <p className="text-xs text-slate-500 font-medium">
            Review your order before proceeding to checkout
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-red-600 hover:underline flex items-center space-x-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => {
            const product = item.product || {};
            const priceToUse = item.price || product.discountPrice || product.price || 0;
            const subtotal = priceToUse * item.quantity;

            return (
              <div
                key={item.productId}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={product.image || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60'}
                    alt={product.name}
                    className="w-16 h-16 object-contain bg-gray-50 p-1.5 rounded-xl border border-gray-100"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm">{product.name || 'Grocery Item'}</h3>
                    <p className="text-xs text-gray-400 font-medium">{product.unit || '1 unit'}</p>
                    <p className="text-xs font-bold text-brand-700 mt-1">
                      ₹{priceToUse.toFixed(2)} each
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Quantity Modifier */}
                  <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl p-0.5">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-700 hover:bg-white rounded-lg transition"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-700 hover:bg-white rounded-lg transition"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <span className="font-extrabold text-sm text-slate-900 w-16 text-right">
                    ₹{subtotal.toFixed(2)}
                  </span>

                  {/* Delete Button */}
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="text-gray-400 hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Order Summary Card */}
        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl sticky top-24 space-y-6">
            <h3 className="font-black text-slate-900 text-lg pb-3 border-b border-gray-100">
              Order Summary
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Items Subtotal</span>
                <span>₹{cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>GST (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600 font-semibold">
                <span>Delivery Charge</span>
                <span className={deliveryFee === 0 ? 'text-brand-600 font-bold' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
                </span>
              </div>

              {cartTotal < 500 && (
                <div className="bg-amber-50 text-amber-800 p-2.5 rounded-xl text-[11px] font-semibold border border-amber-200 flex items-center space-x-1.5">
                  <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Add ₹{(500 - cartTotal).toFixed(2)} more for FREE delivery!</span>
                </div>
              )}

              <div className="border-t border-gray-200 pt-3 flex justify-between items-center text-sm font-black text-slate-900">
                <span>Grand Total</span>
                <span className="text-brand-700 text-lg">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2 text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center space-x-2 text-[11px] text-gray-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              <span>Cash on Delivery & UPI Available</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPage;
