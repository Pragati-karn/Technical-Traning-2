import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../services/api';
import ProductCard from '../components/ProductCard';
import CategoryBar from '../components/CategoryBar';
import HeroBanner from '../components/HeroBanner';
import { Sparkles, SlidersHorizontal, PackageSearch } from 'lucide-react';

const HomePage = ({ searchTerm }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    // Check URL parameters for category or search
    const params = new URLSearchParams(location.search);
    const catParam = params.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [location]);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm, sortBy]);

  const fetchCategories = async () => {
    try {
      const { data } = await API.get('/categories');
      setCategories(data);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let queryParams = [];
      if (selectedCategory) queryParams.push(`category=${selectedCategory}`);
      if (searchTerm) queryParams.push(`search=${encodeURIComponent(searchTerm)}`);
      if (sortBy) queryParams.push(`sort=${sortBy}`);

      const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
      const { data } = await API.get(`/products${queryString}`);
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch products:', err);
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      
      {/* Hero Promo Banner */}
      {!searchTerm && !selectedCategory && <HeroBanner />}

      {/* Category Pills Slider */}
      <CategoryBar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => setSelectedCategory(catId)}
      />

      {/* Products Header & Controls */}
      <div id="products-section" className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-brand-600" />
            <span>
              {searchTerm
                ? `Search Results for "${searchTerm}"`
                : selectedCategory
                ? 'Filtered Category Products'
                : 'Featured Groceries & Daily Essentials'}
            </span>
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Showing {products.length} fresh items available for instant 10-min delivery
          </p>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center space-x-2 self-end sm:self-auto bg-white border border-gray-200 rounded-xl px-3 py-1.5 shadow-sm text-xs font-bold text-gray-700">
          <SlidersHorizontal className="w-4 h-4 text-brand-600" />
          <span>Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer font-bold text-brand-700"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-gray-100 animate-pulse space-y-3">
              <div className="bg-gray-200 h-36 rounded-xl w-full"></div>
              <div className="bg-gray-200 h-4 rounded w-3/4"></div>
              <div className="bg-gray-200 h-3 rounded w-1/2"></div>
              <div className="bg-gray-200 h-8 rounded-lg w-full pt-2"></div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm max-w-md mx-auto my-12">
          <div className="w-16 h-16 bg-brand-50 text-brand-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <PackageSearch className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-black text-gray-800 mb-1">No Products Found</h3>
          <p className="text-xs text-gray-500 mb-4">
            We couldn't find any grocery items matching your current search or category filter.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('');
              window.location.href = '/';
            }}
            className="bg-brand-600 text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-brand-700 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};

export default HomePage;
