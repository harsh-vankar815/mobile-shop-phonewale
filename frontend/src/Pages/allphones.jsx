import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Search, Filter, ChevronDown, Loader2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../utils/api';

const AllMobiles = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [brands, setBrands] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchBrands();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [search, selectedBrand, selectedCategory, sortBy, pagination.page]);

  const fetchBrands = async () => {
    try {
      const { data } = await API.get('/products/brands');
      setBrands(data.brands);
    } catch (err) {
      setBrands(['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Nothing']);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (selectedBrand) params.append('brand', selectedBrand);
      if (selectedCategory) params.append('category', selectedCategory);
      if (sortBy) params.append('sort', sortBy);
      params.append('page', pagination.page);
      params.append('limit', '12');

      const { data } = await API.get(`/products?${params.toString()}`);
      setProducts(data.products);
      setPagination(prev => ({ ...prev, ...data.pagination }));
    } catch (err) {
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart({
      _id: product._id,
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedBrand('');
    setSelectedCategory('');
    setSortBy('newest');
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const hasActiveFilters = search || selectedBrand || selectedCategory || sortBy !== 'newest';

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">All <span className="text-emerald-400">Smartphones</span></h1>
          <p className="text-slate-400">Browse our complete collection of premium smartphones</p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPagination(prev => ({ ...prev, page: 1 })); }}
                placeholder="Search phones..."
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition text-sm"
              />
            </div>

            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-emerald-500 transition min-w-[160px]">
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>

            {/* Filter toggle */}
            <button onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-300 hover:border-emerald-500/50 transition flex items-center gap-2 text-sm font-medium">
              <Filter size={16} /> Filters
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="flex flex-wrap gap-3 pt-2 border-t border-white/5">
              {/* Brand Filter */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold self-center mr-1">Brand:</span>
                {brands.map(b => (
                  <button key={b} onClick={() => { setSelectedBrand(selectedBrand === b ? '' : b); setPagination(prev => ({ ...prev, page: 1 })); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${selectedBrand === b ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}>
                    {b}
                  </button>
                ))}
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold self-center mr-1">Category:</span>
                {['flagship', 'mid-range', 'budget'].map(cat => (
                  <button key={cat} onClick={() => { setSelectedCategory(selectedCategory === cat ? '' : cat); setPagination(prev => ({ ...prev, page: 1 })); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${selectedCategory === cat ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800/50 text-slate-400 border border-slate-700 hover:border-slate-600'}`}>
                    {cat}
                  </button>
                ))}
              </div>

              {hasActiveFilters && (
                <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 ml-auto">
                  <X size={14} /> Clear All
                </button>
              )}
            </div>
          )}
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-400 mb-4">{pagination.total} products found</p>

        {/* Products Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-white/5">
            <p className="text-slate-400 mb-4">No products found</p>
            <button onClick={clearFilters} className="text-emerald-400 hover:underline">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((phone) => {
              const phoneId = phone._id || phone.id;
              return (
                <Link 
                  key={phoneId} 
                  to={`/product/${phoneId}`}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all group flex flex-col cursor-pointer"
                >
                  {/* Image */}
                  <div className="h-64 bg-slate-950 relative flex items-center justify-center p-4">
                     <img src={phone.image} alt={phone.name} className="h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                     {phone.tag && (
                       <span className="absolute top-3 left-3 px-2 py-1 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider rounded-lg border border-white/10">
                         {phone.tag}
                       </span>
                     )}
                     {phone.stock <= 5 && phone.stock > 0 && (
                       <span className="absolute top-3 right-3 px-2 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold rounded-lg border border-red-500/20">
                         Only {phone.stock} left
                       </span>
                     )}
                  </div>

                  {/* Info */}
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-bold text-lg mb-1 group-hover:text-emerald-400 transition">{phone.name}</h3>
                    <p className="text-xs text-slate-500 mb-2">{phone.brand}</p>
                    <div className="flex items-center gap-1 text-yellow-400 text-sm mb-3">
                      <Star size={14} fill="currentColor"/> {phone.rating} <span className="text-slate-500 text-xs">({phone.numReviews || 0})</span>
                    </div>
                    
                    <div className="mt-auto">
                      {phone.originalPrice && (
                        <span className="text-slate-500 text-xs line-through">₹{phone.originalPrice?.toLocaleString('en-IN')}</span>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-emerald-400">₹{phone.price?.toLocaleString('en-IN')}</span>
                        <button 
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToCart(phone); }}
                          className="w-10 h-10 rounded-full bg-emerald-500 hover:bg-emerald-600 text-black flex items-center justify-center transition-all shadow-lg shadow-emerald-500/20 active:scale-90"
                        >
                          <ShoppingCart size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
              <button key={page} onClick={() => setPagination(prev => ({ ...prev, page }))}
                className={`w-10 h-10 rounded-xl font-bold text-sm transition ${
                  pagination.page === page 
                    ? 'bg-emerald-500 text-black' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}>
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Fallback data
const fallbackProducts = [
  { _id: '1', name: "iPhone 15 Pro Max", price: 148900, originalPrice: 159900, rating: 4.9, numReviews: 245, brand: 'Apple', tag: 'Titanium', stock: 15, image: "/phones/iphone-15-pro-max.png" },
  { _id: '2', name: "Samsung S24 Ultra", price: 129999, originalPrice: 144999, rating: 4.8, numReviews: 189, brand: 'Samsung', tag: 'AI Ready', stock: 20, image: "/phones/samsung-s24-ultra.png" },
  { _id: '3', name: "Google Pixel 8 Pro", price: 98999, originalPrice: 106999, rating: 4.7, numReviews: 156, brand: 'Google', tag: 'Best Camera', stock: 12, image: "/phones/google-pixel-8-pro.png" },
  { _id: '4', name: "OnePlus 12", price: 64999, originalPrice: 69999, rating: 4.6, numReviews: 210, brand: 'OnePlus', tag: 'Fastest', stock: 25, image: "/phones/oneplus-12.png" },
  { _id: '5', name: "Nothing Phone 2", price: 36999, originalPrice: 44999, rating: 4.4, numReviews: 312, brand: 'Nothing', tag: 'Unique', stock: 30, image: "/phones/nothing-phone-2.png" },
  { _id: '6', name: "iPhone 14", price: 59900, originalPrice: 69900, rating: 4.8, numReviews: 450, brand: 'Apple', tag: 'Popular', stock: 35, image: "/phones/iphone-14.png" },
];

export default AllMobiles;