import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, IndianRupee, ArrowRight, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import API from '../utils/api';

export default function FeaturedProducts() {
  const [hoveredId, setHoveredId] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchFeatured();
  }, []);

  const fetchFeatured = async () => {
    try {
      const { data } = await API.get('/products/featured');
      setProducts(data.products);
    } catch (err) {
      // Fallback to hardcoded data if API is not available
      setProducts(fallbackProducts);
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart({
      _id: product._id,
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const formatPrice = (price) => {
    return price?.toLocaleString('en-IN');
  };

  if (loading) {
    return (
      <section className="min-h-[60vh] bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block">
            <span className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
              Featured Collection
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Flagship <span className="text-emerald-400">Killers</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            Experience the pinnacle of mobile technology. Hand-picked smartphones offering the best performance, camera, and value.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {products.map((product) => {
            const productId = product._id || product.id;
            const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
            
            return (
              <div
                key={productId}
                onMouseEnter={() => setHoveredId(productId)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative"
              >
                <div className="h-full bg-slate-900/40 backdrop-blur-xl border border-white/5 hover:border-emerald-500/30 rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(16,185,129,0.2)] flex flex-col">
                  
                  {/* Image Section */}
                  <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => handleProductClick(productId)}>
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />

                    <div className="absolute top-4 left-4">
                       <span className="px-3 py-1 bg-slate-900/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider rounded-lg border border-white/10">
                         {product.tag || product.brand}
                       </span>
                    </div>

                    {discount > 0 && (
                      <div className="absolute top-4 right-4 bg-emerald-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg shadow-emerald-500/20">
                        -{discount}%
                      </div>
                    )}

                    {/* Quick Action Button */}
                    <div className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] transition-all duration-300 ${hoveredId === productId ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                       <button 
                          onClick={(e) => handleAddToCart(e, product)}
                          className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-xl flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors"
                       >
                          <ShoppingCart size={16} /> Add to Cart
                       </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "text-amber-400" : "text-slate-600"} />
                        ))}
                      </div>
                      <span className="text-xs text-slate-500 font-medium">({product.rating} • {product.numReviews || 0} Reviews)</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 cursor-pointer hover:text-emerald-400 transition-colors line-clamp-1" onClick={() => handleProductClick(productId)}>
                      {product.name}
                    </h3>
                    
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">
                      {product.description}
                    </p>

                    <div className="border-t border-white/5 my-4" />

                    <div className="flex items-center justify-between">
                      <div className="flex flex-col">
                          {product.originalPrice && (
                            <span className="text-slate-500 text-xs line-through decoration-slate-500/50">₹{formatPrice(product.originalPrice)}</span>
                          )}
                          <div className="flex items-center text-emerald-400 font-bold text-xl">
                              <IndianRupee size={18} strokeWidth={2.5}/>
                              {formatPrice(product.price)}
                          </div>
                      </div>

                      <button onClick={() => handleProductClick(productId)} className="group/btn flex items-center gap-2 text-sm text-white font-medium hover:text-emerald-400 transition-colors">
                          Details <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform"/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button onClick={() => navigate('/mobiles')} className="px-10 py-4 bg-transparent border border-white/10 hover:border-emerald-500/50 text-white rounded-full font-semibold transition-all duration-300 hover:bg-emerald-500/10 hover:scale-105">
            View All Collection
          </button>
        </div>
      </div>
    </section>
  );
}

// Fallback products if API is not available
const fallbackProducts = [
  { _id: '1', name: 'iPhone 15 Pro Max', price: 148900, originalPrice: 159900, description: 'Titanium design with A17 Pro chip.', image: '/phones/iphone-15-pro-max.png', rating: 4.9, numReviews: 245, tag: 'Titanium', brand: 'Apple' },
  { _id: '2', name: 'Samsung S24 Ultra', price: 129999, originalPrice: 144999, description: 'Galaxy AI with Snapdragon 8 Gen 3.', image: '/phones/samsung-s24-ultra.png', rating: 4.8, numReviews: 189, tag: 'AI Ready', brand: 'Samsung' },
  { _id: '3', name: 'Google Pixel 8 Pro', price: 98999, originalPrice: 106999, description: 'Best-in-class computational photography.', image: '/phones/google-pixel-8-pro.png', rating: 4.7, numReviews: 156, tag: 'Best Camera', brand: 'Google' },
  { _id: '4', name: 'OnePlus 12', price: 64999, originalPrice: 69999, description: 'Smooth beyond belief with Trinity Engine.', image: '/phones/oneplus-12.png', rating: 4.6, numReviews: 210, tag: 'Fastest', brand: 'OnePlus' },
  { _id: '5', name: 'Xiaomi 14 Ultra', price: 89999, originalPrice: 99999, description: 'Leica Summilux optical lens system.', image: '/phones/xiaomi-14-ultra.png', rating: 4.5, numReviews: 98, tag: 'Leica Lens', brand: 'Xiaomi' },
  { _id: '6', name: 'Nothing Phone (2)', price: 36999, originalPrice: 44999, description: 'New Glyph Interface and OS 2.0.', image: '/phones/nothing-phone-2.png', rating: 4.4, numReviews: 312, tag: 'Unique', brand: 'Nothing' },
];