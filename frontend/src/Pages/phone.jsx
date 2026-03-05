import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Star, Truck, ShieldCheck, ArrowLeft, Check, Heart, Loader2, Send, IndianRupee, Cpu, HardDrive, Monitor, Battery, Camera, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const PhoneDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isLoggedIn, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (user?.wishlist && product) {
      setIsWishlisted(user.wishlist.some(w => (w._id || w) === product._id));
    }
  }, [user, product]);

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data.product);
      setReviews(data.reviews || []);
    } catch (err) {
      // Try fallback for old numeric IDs
      const fallback = fallbackProducts.find(p => p._id === id || p._id === String(id));
      if (fallback) {
        setProduct(fallback);
      } else {
        setError(err.response?.data?.message || 'Product load nahi hua. Backend server chal raha hai?');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      _id: product._id,
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
  };

  const handleToggleWishlist = async () => {
    if (!isLoggedIn) return toast.error('Please login to add to wishlist');
    try {
      const { data } = await API.post(`/auth/wishlist/${product._id}`);
      setIsWishlisted(!isWishlisted);
      toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist! ❤️');
    } catch (err) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) return toast.error('Please login to write a review');
    setSubmitting(true);
    try {
      const { data } = await API.post(`/products/${id}/reviews`, reviewForm);
      setReviews([data.review, ...reviews]);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review submitted! ⭐');
      fetchProduct(); // Refresh rating
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white gap-4 px-4">
        <h2 className="text-2xl font-bold">Product nahi mila</h2>
        {error && <p className="text-red-400 text-sm text-center max-w-md">{error}</p>}
        <p className="text-slate-500 text-sm text-center max-w-md">
          Kripya backend server check karein ya All Phones page pe wapas jayein.
        </p>
        <Link to="/mobiles" className="text-emerald-400 hover:underline mt-2">← Wapas All Phones</Link>
        <Link to="/" className="text-slate-400 hover:underline text-sm">Home Page</Link>
      </div>
    );
  }

  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans pt-24 pb-20">
      
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 mb-6">
        <Link to="/mobiles" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition text-sm">
          <ArrowLeft size={16} /> Back to All Phones
        </Link>
      </div>

      {/* Main Product Section */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Left: Image Section */}
          <div className="md:w-1/2 bg-slate-950/50 p-8 flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-emerald-500/5 blur-[80px] rounded-full pointer-events-none" />
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full max-w-sm object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500 relative z-10"
            />
          </div>

          {/* Right: Details Section */}
          <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center space-y-6">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-emerald-400 text-sm font-bold tracking-wider uppercase bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                  {product.brand}
                </span>
                {product.tag && (
                  <span className="text-xs font-bold text-slate-400 bg-slate-800 px-2 py-1 rounded-full">
                    {product.tag}
                  </span>
                )}
              </div>
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center text-yellow-400 text-sm bg-yellow-400/10 px-2 py-1 rounded border border-yellow-400/20">
                  <Star className="fill-current" size={14} />
                  <span className="ml-1 font-bold">{product.rating}</span>
                </div>
                <span className="text-slate-500 text-sm">{product.numReviews || 0} Reviews</span>
                <span className={`text-xs px-2 py-1 rounded-full font-semibold ${product.stock > 0 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-slate-400 leading-relaxed">{product.description}</p>
            
            {/* Specs List */}
            {product.specs?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {product.specs.map((spec, index) => (
                  <div key={index} className="flex items-center gap-1 text-xs text-slate-300 bg-slate-800 px-2 py-1 rounded-md">
                    <Check size={12} className="text-emerald-400"/> {spec}
                  </div>
                ))}
              </div>
            )}

            {/* Detailed Specs */}
            {product.detailedSpecs && (
              <div className="bg-slate-800/30 border border-white/5 rounded-xl p-4 space-y-2">
                <h3 className="text-sm font-bold text-white mb-2">Key Specifications</h3>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {product.detailedSpecs.processor && (
                    <div className="flex items-center gap-2 text-slate-400"><Cpu size={14} className="text-emerald-400" /> {product.detailedSpecs.processor}</div>
                  )}
                  {product.detailedSpecs.ram && (
                    <div className="flex items-center gap-2 text-slate-400"><HardDrive size={14} className="text-blue-400" /> {product.detailedSpecs.ram} RAM</div>
                  )}
                  {product.detailedSpecs.display && (
                    <div className="flex items-center gap-2 text-slate-400"><Monitor size={14} className="text-purple-400" /> {product.detailedSpecs.display}</div>
                  )}
                  {product.detailedSpecs.battery && (
                    <div className="flex items-center gap-2 text-slate-400"><Battery size={14} className="text-amber-400" /> {product.detailedSpecs.battery}</div>
                  )}
                  {product.detailedSpecs.camera && (
                    <div className="flex items-center gap-2 text-slate-400 col-span-2"><Camera size={14} className="text-pink-400" /> {product.detailedSpecs.camera}</div>
                  )}
                </div>
              </div>
            )}

            <div className="h-px bg-slate-800 w-full" />

            {/* Price */}
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold flex items-center"><IndianRupee size={28} />{product.price?.toLocaleString('en-IN')}</span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-500 line-through">₹{product.originalPrice?.toLocaleString('en-IN')}</span>
                )}
                {discount > 0 && (
                  <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full text-sm font-bold">{discount}% OFF</span>
                )}
              </div>
              <p className="text-emerald-400 text-sm mt-1 font-medium">Inclusive of all taxes</p>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-2">
              <button 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
              <button 
                onClick={handleToggleWishlist}
                className={`p-4 rounded-xl border transition-all ${
                  isWishlisted 
                    ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/30'
                }`}
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>
              
            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 text-xs text-slate-500 pt-2">
              <div className="flex items-center gap-2">
                <Truck size={16} className="text-emerald-400"/> Free Express Delivery
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400"/> 1 Year Warranty
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 bg-slate-900/60 border border-white/5 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews ({reviews.length})</h2>

          {/* Write Review */}
          {isLoggedIn && (
            <form onSubmit={handleSubmitReview} className="bg-slate-800/30 border border-white/5 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-bold mb-4">Write a Review</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button key={star} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                        className="transition hover:scale-110">
                        <Star size={24} fill={star <= reviewForm.rating ? '#facc15' : 'none'} className={star <= reviewForm.rating ? 'text-yellow-400' : 'text-slate-600'} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Your Review</label>
                  <textarea value={reviewForm.comment} onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })} rows={3} required placeholder="Share your experience..."
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-emerald-500 transition" />
                </div>
                <button type="submit" disabled={submitting}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl flex items-center gap-2 transition text-sm disabled:opacity-50">
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Submit Review
                </button>
              </div>
            </form>
          )}

          {!isLoggedIn && (
            <div className="bg-slate-800/30 border border-white/5 rounded-2xl p-6 mb-8 text-center">
              <p className="text-slate-400 mb-3">Login to write a review</p>
              <Link to="/login" className="text-emerald-400 hover:underline font-semibold">Sign In</Link>
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-slate-400 text-center py-8">No reviews yet. Be the first to review!</p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="bg-slate-800/20 border border-white/5 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xs font-bold text-white">
                        {review.userName?.charAt(0)?.toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{review.userName}</p>
                        <p className="text-xs text-slate-500">{new Date(review.createdAt).toLocaleDateString('en-IN')}</p>
                      </div>
                    </div>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill={i < review.rating ? 'currentColor' : 'none'} className={i < review.rating ? 'text-yellow-400' : 'text-slate-600'} />
                      ))}
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Fallback for when API is not running
const fallbackProducts = [
  { _id: '1', name: 'iPhone 15 Pro Max', brand: 'Apple', price: 148900, originalPrice: 159900, description: 'Titanium design with A17 Pro chip.', image: '/phones/iphone-15-pro-max.png', rating: 4.9, numReviews: 245, stock: 15, specs: ['256GB Storage', 'Titanium Body', 'A17 Pro Chip'], tag: 'Titanium' },
  { _id: '2', name: 'Samsung S24 Ultra', brand: 'Samsung', price: 129999, originalPrice: 144999, description: 'Galaxy AI with Snapdragon 8 Gen 3.', image: '/phones/samsung-s24-ultra.png', rating: 4.8, numReviews: 189, stock: 20, specs: ['Galaxy AI', '200MP Camera', 'S-Pen Included'], tag: 'AI Ready' },
  { _id: '3', name: 'Google Pixel 8 Pro', brand: 'Google', price: 98999, originalPrice: 106999, description: 'Best-in-class computational photography.', image: '/phones/google-pixel-8-pro.png', rating: 4.7, numReviews: 156, stock: 12, specs: ['Tensor G3', 'Best Camera', '7 Years Updates'], tag: 'Best Camera' },
  { _id: '4', name: 'OnePlus 12', brand: 'OnePlus', price: 64999, originalPrice: 69999, description: 'Smooth beyond belief with Trinity Engine.', image: '/phones/oneplus-12.png', rating: 4.6, numReviews: 210, stock: 25, specs: ['Snapdragon 8 Gen 3', '100W Charging', 'Hasselblad Camera'], tag: 'Fastest' },
  { _id: '5', name: 'Xiaomi 14 Ultra', brand: 'Xiaomi', price: 89999, originalPrice: 99999, description: 'Leica Summilux optical lens system.', image: '/phones/xiaomi-14-ultra.png', rating: 4.5, numReviews: 98, stock: 8, specs: ['Leica Quad Camera', 'Snapdragon 8 Gen 3', 'WQHD+ Display'], tag: 'Leica Lens' },
  { _id: '6', name: 'Nothing Phone (2)', brand: 'Nothing', price: 36999, originalPrice: 44999, description: 'Iconic Glyph Interface and OS 2.0.', image: '/phones/nothing-phone-2.png', rating: 4.4, numReviews: 312, stock: 30, specs: ['Glyph Interface', 'Nothing OS 2.0', 'Snapdragon 8+ Gen 1'], tag: 'Unique' },
];

export default PhoneDetails;