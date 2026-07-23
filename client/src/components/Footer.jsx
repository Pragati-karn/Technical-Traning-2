import React from 'react';
import { ShoppingBag, ShieldCheck, Truck, RefreshCw, PhoneCall, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 mt-16 border-t border-slate-800">
      <div className="container mx-auto px-4">
        {/* Value Value Props */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-10 border-b border-slate-800 text-center md:text-left">
          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="p-3 bg-brand-900/60 text-brand-400 rounded-xl">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Superfast Delivery</h4>
              <p className="text-xs text-slate-400">Under 15 mins at your door</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="p-3 bg-brand-900/60 text-brand-400 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Best Quality Guarantee</h4>
              <p className="text-xs text-slate-400">100% organic & farm fresh</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="p-3 bg-brand-900/60 text-brand-400 rounded-xl">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Easy Returns & Refunds</h4>
              <p className="text-xs text-slate-400">No questions asked return</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="p-3 bg-brand-900/60 text-brand-400 rounded-xl">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">24/7 Customer Support</h4>
              <p className="text-xs text-slate-400">Instant resolution team</p>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-10">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-brand-500 text-white p-1.5 rounded-lg">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">FreshCart</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4 max-w-sm">
              Your one-stop destination for ultra-fast grocery delivery. Fresh fruits, vegetables, dairy, snacks, and household essentials delivered in 10-15 minutes!
            </p>
            <div className="flex space-x-3 text-xs text-slate-400">
              <span className="bg-slate-800 px-3 py-1 rounded-full">⚡ 10 Min Guarantee</span>
              <span className="bg-slate-800 px-3 py-1 rounded-full">💵 Cash on Delivery</span>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-3">Categories</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/?category=Fresh Vegetables" className="hover:text-brand-400 transition">Fresh Vegetables</Link></li>
              <li><Link to="/?category=Fresh Fruits" className="hover:text-brand-400 transition">Fresh Fruits</Link></li>
              <li><Link to="/?category=Dairy & Eggs" className="hover:text-brand-400 transition">Dairy & Eggs</Link></li>
              <li><Link to="/?category=Bakery & Bread" className="hover:text-brand-400 transition">Bakery & Bread</Link></li>
              <li><Link to="/?category=Beverages & Drinks" className="hover:text-brand-400 transition">Beverages</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-3">Quick Links</h5>
            <ul className="space-y-2 text-xs">
              <li><Link to="/profile" className="hover:text-brand-400 transition">My Account</Link></li>
              <li><Link to="/orders" className="hover:text-brand-400 transition">Order History</Link></li>
              <li><Link to="/wishlist" className="hover:text-brand-400 transition">Saved Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-brand-400 transition">View Shopping Cart</Link></li>
              <li><Link to="/admin" className="hover:text-brand-400 transition text-brand-400 font-semibold">Admin Panel</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-3">Contact Us</h5>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-brand-400" />
                <span>support@freshcart.in</span>
              </li>
              <li className="flex items-center space-x-2">
                <PhoneCall className="w-3.5 h-3.5 text-brand-400" />
                <span>+91 1800 555 FRESH</span>
              </li>
              <li className="pt-2 text-[11px] text-slate-500">
                MG Road, Indiranagar, Bengaluru, Karnataka - 560038, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} FreshCart Grocery Delivery System. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
