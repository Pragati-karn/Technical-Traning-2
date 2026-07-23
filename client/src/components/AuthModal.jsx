import React, { useState, useContext } from 'react';
import { X, User, Lock, Mail, Phone, ShoppingBag, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const AuthModal = ({ isOpen, onClose, initialMode = 'login' }) => {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');

  const { login, register, loading } = useContext(AuthContext);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    try {
      if (isRegister) {
        if (!name || !email || !password) {
          setFormError('Please fill in all required fields');
          return;
        }
        await register(name, email, password, phone, isAdminLogin ? 'admin' : 'customer');
      } else {
        if (!email || !password) {
          setFormError('Please enter your email and password');
          return;
        }
        await login(email, password);
      }
      onClose();
    } catch (err) {
      setFormError(err.message || 'Authentication failed');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 bg-gray-100 p-1.5 rounded-full z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-gradient-to-r from-brand-700 to-brand-600 p-6 text-white text-center relative">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3">
            <ShoppingBag className="w-7 h-7 text-white stroke-[2.5]" />
          </div>
          <h2 className="text-xl font-extrabold">
            {isRegister
              ? 'Create FreshCart Account'
              : isAdminLogin
              ? 'Admin Dashboard Login'
              : 'Welcome Back!'}
          </h2>
          <p className="text-xs text-brand-100 mt-1">
            {isRegister
              ? 'Join FreshCart for superfast 10-minute deliveries'
              : 'Sign in to access your orders and fresh cart'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          
          {/* Admin vs Customer Role Selector */}
          <div className="flex bg-gray-100 p-1 rounded-xl mb-5 text-xs font-bold">
            <button
              type="button"
              onClick={() => {
                setIsAdminLogin(false);
                setFormError('');
              }}
              className={`flex-1 py-1.5 rounded-lg transition ${
                !isAdminLogin ? 'bg-white text-brand-700 shadow-sm' : 'text-gray-500'
              }`}
            >
              Customer Access
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdminLogin(true);
                setFormError('');
              }}
              className={`flex-1 py-1.5 rounded-lg transition flex items-center justify-center space-x-1 ${
                isAdminLogin ? 'bg-brand-700 text-white shadow-sm' : 'text-gray-500'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </button>
          </div>

          {/* Quick Demo Credentials Reminder */}
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-2.5 rounded-xl text-xs mb-4">
            <p className="font-bold">⚡ Quick Test Accounts:</p>
            <p>Admin: <span className="font-mono">admin@grocery.com</span> | <span className="font-mono">adminpassword123</span></p>
            <p>Customer: <span className="font-mono">customer@grocery.com</span> | <span className="font-mono">customerpassword123</span></p>
          </div>

          {formError && (
            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-semibold mb-4 border border-red-100">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                />
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>

            {isRegister && (
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number (Optional)</label>
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:bg-white focus:border-brand-500 focus:outline-none"
                  />
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm py-3 rounded-xl shadow-lg transition-all"
            >
              {loading
                ? 'Processing...'
                : isRegister
                ? 'Create Account'
                : isAdminLogin
                ? 'Sign In to Admin Panel'
                : 'Sign In'}
            </button>
          </form>

          {/* Toggle Register vs Login */}
          <div className="mt-5 text-center text-xs text-gray-500">
            {isRegister ? (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => setIsRegister(false)}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Sign In
                </button>
              </p>
            ) : (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => setIsRegister(true)}
                  className="text-brand-600 font-bold hover:underline"
                >
                  Create one now
                </button>
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default AuthModal;
