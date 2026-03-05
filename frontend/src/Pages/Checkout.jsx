import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MapPin, CreditCard, Truck, ArrowRight, IndianRupee, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [address, setAddress] = useState({
    fullName: user?.addresses?.[0]?.fullName || user?.name || '',
    phone: user?.addresses?.[0]?.phone || user?.phone || '',
    street: user?.addresses?.[0]?.street || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || '',
    pincode: user?.addresses?.[0]?.pincode || '',
  });

  if (!isLoggedIn) {
    navigate('/login');
    return null;
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white pt-24">
        <p className="text-slate-400 mb-4">Your cart is empty</p>
        <Link to="/mobiles" className="text-emerald-400 hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  const tax = Math.round(cartTotal * 0.18);
  const shipping = cartTotal > 50000 ? 0 : 499;
  const total = cartTotal + tax + shipping;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    if (!address.fullName || !address.phone || !address.street || !address.city || !address.state || !address.pincode) {
      return toast.error('Please fill all address fields');
    }

    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          product: item._id || item.id,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod,
      };

      const { data } = await API.post('/orders', orderData);
      clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate(`/profile`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const paymentMethods = [
    { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' },
    { id: 'upi', label: 'UPI', desc: 'Google Pay / PhonePe' },
    { id: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard' },
    { id: 'netbanking', label: 'Net Banking', desc: 'All major banks' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link to="/cart" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition text-sm">
          <ArrowLeft size={16} /> Back to Cart
        </Link>
        
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left - Address & Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Address */}
              <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><MapPin size={20} className="text-emerald-400" /> Shipping Address</h2>
                
                {/* Saved addresses shortcuts */}
                {user?.addresses?.length > 0 && (
                  <div className="mb-4 space-y-2">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Saved Addresses</p>
                    <div className="flex flex-wrap gap-2">
                      {user.addresses.map(addr => (
                        <button key={addr._id} type="button" onClick={() => setAddress({ fullName: addr.fullName, phone: addr.phone, street: addr.street, city: addr.city, state: addr.state, pincode: addr.pincode })}
                          className="text-xs bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-slate-300 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition text-left">
                          {addr.fullName} - {addr.city}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'fullName', label: 'Full Name', type: 'text' },
                    { name: 'phone', label: 'Phone Number', type: 'tel' },
                    { name: 'street', label: 'Street Address', type: 'text', full: true },
                    { name: 'city', label: 'City', type: 'text' },
                    { name: 'state', label: 'State', type: 'text' },
                    { name: 'pincode', label: 'Pincode', type: 'text' },
                  ].map(field => (
                    <div key={field.name} className={field.full ? 'md:col-span-2' : ''}>
                      <label className="block text-xs text-slate-400 mb-1.5">{field.label}</label>
                      <input type={field.type} value={address[field.name]} onChange={(e) => setAddress({ ...address, [field.name]: e.target.value })} required
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-emerald-500 transition" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2"><CreditCard size={20} className="text-emerald-400" /> Payment Method</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {paymentMethods.map(pm => (
                    <button key={pm.id} type="button" onClick={() => setPaymentMethod(pm.id)}
                      className={`p-4 rounded-xl border text-left transition ${
                        paymentMethod === pm.id 
                          ? 'bg-emerald-500/10 border-emerald-500/30 ring-1 ring-emerald-500/20' 
                          : 'bg-slate-800/30 border-slate-700 hover:border-slate-600'
                      }`}>
                      <p className="font-semibold text-sm text-white">{pm.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{pm.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Order Summary */}
            <div className="h-fit sticky top-28">
              <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
                <h2 className="text-lg font-bold mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={item.id || item._id} className="flex items-center gap-3 bg-slate-800/30 p-2 rounded-xl">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-slate-400">x{item.quantity}</p>
                      </div>
                      <p className="text-emerald-400 text-sm font-bold flex items-center"><IndianRupee size={12} />{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 pt-4 space-y-3 text-sm">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal</span>
                    <span className="text-white flex items-center"><IndianRupee size={13} />{cartTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>GST (18%)</span>
                    <span className="text-white flex items-center"><IndianRupee size={13} />{tax.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-emerald-400' : 'text-white flex items-center'}>
                      {shipping === 0 ? 'FREE' : <><IndianRupee size={13} />{shipping}</>}
                    </span>
                  </div>
                  <div className="border-t border-white/5 pt-3 flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-bold text-white flex items-center"><IndianRupee size={18} />{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="w-full mt-6 bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-lg shadow-emerald-500/20">
                  {loading ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <>Place Order <ArrowRight size={18} /></>}
                </button>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                  <ShieldCheck size={14} className="text-emerald-400" /> Secure & Encrypted Payment
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
