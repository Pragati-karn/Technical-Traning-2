import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Search,
  User,
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  Clock,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import AuthModal from './AuthModal';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const { cartCount, cartTotal } = useContext(CartContext);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [initialMode, setInitialMode] = useState('login');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);

  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      navigate(`/?search=${encodeURIComponent(searchTerm)}`);
    }
  };

  const openAuth = (mode = 'login') => {
    setInitialMode(mode);
    setIsAuthOpen(true);
    setUserDropdown(false);
  };

  return (
    <>
      {/* Top Banner */}
      <div className="bg-brand-800 text-white text-xs py-1.5 px-4 font-medium flex justify-between items-center">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Clock className="w-3.5 h-3.5 text-brand-300 animate-pulse" />
            <span>Delivery in <strong className="text-brand-300 font-bold">10-15 minutes</strong> to your location!</span>
          </div>
          <div className="hidden sm:flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <MapPin className="w-3.5 h-3.5 text-brand-300" />
              <span>Deliver to: <strong>{user?.address?.city || 'Select Location'}</strong></span>
            </span>
            <span>|</span>
            <Link to="/orders" className="hover:underline">Track Order</Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-tr from-brand-600 to-brand-500 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-200">
              <ShoppingBag className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
                FreshCart
              </span>
              <span className="block text-[10px] font-bold tracking-widest text-brand-600 uppercase -mt-1">
                GROCERY IN 10 MINS
              </span>
            </div>
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 max-w-xl hidden md:flex items-center relative"
          >
            <input
              type="text"
              placeholder="Search for 'milk', 'spinach', 'mangoes', 'bread'..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100/90 text-gray-800 text-sm font-medium pl-10 pr-4 py-2.5 rounded-full border border-transparent focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100 transition-all duration-200"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-2.5 text-xs text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full w-5 h-5 flex items-center justify-center"
              >
                ✕
              </button>
            )}
          </form>

          {/* Right Navigation Actions */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="hidden sm:flex items-center space-x-1 text-gray-700 hover:text-brand-600 p-2 rounded-lg hover:bg-gray-50 transition"
            >
              <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
              <span className="text-sm font-semibold hidden lg:inline">Wishlist</span>
            </Link>

            {/* Auth Dropdown / Buttons */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdown(!userDropdown)}
                  className="flex items-center space-x-2 bg-gray-50 hover:bg-brand-50 text-gray-800 border border-gray-200 px-3 py-1.5 rounded-full transition"
                >
                  <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-xs font-bold truncate max-w-[100px]">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                </button>

                {/* Dropdown Menu */}
                {userDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-500">Signed in as</p>
                      <p className="text-sm font-bold text-gray-800 truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[10px] bg-brand-100 text-brand-800 px-2 py-0.5 rounded-full font-bold uppercase">
                        {user.role}
                      </span>
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdown(false)}
                        className="flex items-center space-x-2 px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <User className="w-4 h-4 text-gray-400" />
                      <span>My Profile</span>
                    </Link>

                    <Link
                      to="/orders"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <ShoppingBag className="w-4 h-4 text-gray-400" />
                      <span>My Orders</span>
                    </Link>

                    <Link
                      to="/wishlist"
                      onClick={() => setUserDropdown(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <Heart className="w-4 h-4 text-gray-400" />
                      <span>Wishlist</span>
                    </Link>

                    <div className="border-t border-gray-100 my-1"></div>

                    <button
                      onClick={() => {
                        logout();
                        setUserDropdown(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left font-semibold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuth('login')}
                className="flex items-center space-x-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs sm:text-sm font-bold px-3 py-2 rounded-full transition"
              >
                <User className="w-4 h-4 text-gray-600" />
                <span>Login</span>
              </button>
            )}

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative flex items-center space-x-2 bg-brand-600 hover:bg-brand-700 text-white px-3.5 py-2 rounded-full font-bold shadow-md hover:shadow-lg transition-all"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-accent text-slate-900 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm hidden sm:inline">
                {cartTotal > 0 ? `₹${cartTotal.toFixed(2)}` : 'Cart'}
              </span>
            </Link>

            {/* Mobile Hamburger Menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600 p-1 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar & Menu Drawer */}
        <div className="px-4 pb-3 md:hidden">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search groceries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-100 text-gray-800 text-sm font-medium pl-9 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </form>
        </div>

        {/* Mobile Nav Links Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2 text-sm font-semibold">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-brand-600"
            >
              Home / Categories
            </Link>
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-gray-700 hover:text-brand-600"
            >
              Wishlist
            </Link>
            {user && (
              <>
                <Link
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-gray-700 hover:text-brand-600"
                >
                  My Orders
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-gray-700 hover:text-brand-600"
                >
                  Profile Settings
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-brand-700 font-bold"
                  >
                    Admin Panel
                  </Link>
                )}
              </>
            )}
          </div>
        )}
      </header>

      {/* Auth Modal */}
      {isAuthOpen && (
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          initialMode={initialMode}
        />
      )}
    </>
  );
};

export default Navbar;
