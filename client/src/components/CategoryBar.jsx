import React from 'react';
import { Layers } from 'lucide-react';

const CategoryBar = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="bg-white border-b border-gray-100 py-4 shadow-sm mb-6 sticky top-[60px] z-30">
      <div className="container mx-auto px-4">
        <div className="flex items-center space-x-3 overflow-x-auto no-scrollbar py-1">
          
          {/* All Categories Pill */}
          <button
            onClick={() => onSelectCategory('')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
              selectedCategory === ''
                ? 'bg-brand-600 text-white border-brand-600 shadow-md scale-105'
                : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>All Categories</span>
          </button>

          {/* Dynamic Categories */}
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat._id || selectedCategory === cat.name;
            return (
              <button
                key={cat._id}
                onClick={() => onSelectCategory(cat._id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
                  isSelected
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md scale-105'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-brand-50 hover:border-brand-200'
                }`}
              >
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-5 h-5 rounded-full object-cover"
                  />
                )}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
