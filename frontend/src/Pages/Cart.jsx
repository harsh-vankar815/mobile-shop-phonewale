import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, IndianRupee } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 50000 ? 0 : cartItems.length > 0 ? 499 : 0;
  const total = cartTotal + tax + shipping;

  const handleCheckout = () => {
    if (!isLoggedIn) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <ShoppingBag className="text-emerald-400" />
          Your Cart <span className="text-emerald-400 text-lg font-normal">({cartItems.length} items)</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 bg-slate-900 rounded-2xl border border-slate-800">
                <ShoppingBag className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 mb-4">Your cart is empty.</p>
                <Link to="/mobiles" className="text-emerald-400 hover:underline font-semibold">Continue Shopping</Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item._id || item.id} className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center gap-4 hover:border-slate-700 transition">
                  <Link to={`/product/${item._id || item.id}`}>
                    <img src={item.image} alt={item.name} className="w-24 h-24 bg-slate-800 rounded-xl object-cover hover:scale-105 transition-transform" />
                  </Link>
                  <div className="flex-1 text-center sm:text-left">
                    <Link to={`/product/${item._id || item.id}`} className="hover:text-emerald-400 transition">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                    </Link>
                    <p className="text-emerald-400 font-bold mt-1 flex items-center justify-center sm:justify-start">
                      <IndianRupee size={14} />{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center bg-slate-950 rounded-lg border border-slate-800">
                    <button onClick={() => updateQuantity(item._id || item.id, -1)} className="p-2 hover:text-emerald-400 transition"><Minus size={16} /></button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id || item.id, 1)} className="p-2 hover:text-emerald-400 transition"><Plus size={16} /></button>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-white font-bold flex items-center"><IndianRupee size={14} />{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                  <button onClick={() => removeFromCart(item._id || item.id)} className="p-2 text-slate-500 hover:text-red-500 transition">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          {cartItems.length > 0 && (
            <div className="h-fit bg-slate-900 p-6 rounded-2xl border border-slate-800 sticky top-28">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-3 text-sm text-slate-300">
                <div className="flex justify-between"><span>Subtotal</span><span className="text-white flex items-center"><IndianRupee size={13} />{cartTotal.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between"><span>GST (18%)</span><span className="text-white flex items-center"><IndianRupee size={13} />{tax.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-emerald-400 font-semibold' : 'text-white flex items-center'}>
                    {shipping === 0 ? 'FREE' : <><IndianRupee size={13} />{shipping}</>}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-emerald-400">Free shipping on orders above ₹50,000</p>
                )}
              </div>
              <div className="h-px bg-slate-800 my-6"></div>
              <div className="flex justify-between items-end mb-6">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-bold text-white flex items-center"><IndianRupee size={18} />{total.toLocaleString('en-IN')}</span>
              </div>
              <button onClick={handleCheckout} className="w-full bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20">
                Proceed to Checkout <ArrowRight size={18}/>
              </button>
              {!isLoggedIn && (
                <p className="text-xs text-slate-500 text-center mt-3">
                  <Link to="/login" className="text-emerald-400 hover:underline">Login</Link> to checkout
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;