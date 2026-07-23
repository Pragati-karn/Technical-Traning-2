import React from 'react';
import { Zap, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

const HeroBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-800 via-brand-700 to-emerald-900 text-white p-6 sm:p-10 mb-8 shadow-xl">
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-600/60 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-extrabold text-brand-200 border border-brand-500/40">
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>INSTANT DELIVERY IN 10 MINUTES</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Fresh Groceries <br />
            <span className="bg-gradient-to-r from-brand-300 to-amber-300 bg-clip-text text-transparent">
              Delivered To Your Doorstep!
            </span>
          </h1>

          <p className="text-brand-100 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
            Get farm-fresh vegetables, organic fruits, dairy essentials, bakery goods, and everyday munchies delivered lightning-fast with 100% freshness guarantee.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 items-center">
            <a
              href="#products-section"
              className="bg-amber-400 hover:bg-amber-500 text-slate-9 font-black px-6 py-3 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 text-sm flex items-center space-x-2 text-slate-950"
            >
              <span>Shop Essentials Now</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="flex items-center space-x-4 text-xs font-semibold text-brand-200">
              <span className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-brand-300" />
                <span>10 Min Guarantee</span>
              </span>
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-brand-300" />
                <span>Cash on Delivery</span>
              </span>
            </div>
          </div>
        </div>

        {/* Hero Visual Cards */}
        <div className="lg:col-span-4 hidden lg:flex justify-end relative">
          <div className="relative w-full max-w-xs aspect-square rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
              alt="Fresh Grocery Basket"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-4">
              <span className="text-xs font-extrabold text-amber-400 uppercase">Flash Offer</span>
              <span className="text-lg font-black text-white">Up to 40% OFF Today</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeroBanner;
