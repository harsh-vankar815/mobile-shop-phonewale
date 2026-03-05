import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Package, Heart, LogOut, Plus, Trash2, Clock, CheckCircle, Truck, XCircle, IndianRupee } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, isLoggedIn, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({ fullName: '', phone: '', street: '', city: '', state: '', pincode: '' });

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    fetchOrders();
    fetchProfile();
  }, [isLoggedIn]);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders');
      setOrders(data.orders);
    } catch (err) { console.error(err); }
  };

  const fetchProfile = async () => {
    try {
      const { data } = await API.get('/auth/profile');
      updateUser(data.user);
      setWishlist(data.user.wishlist || []);
    } catch (err) { console.error(err); }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/address', addressForm);
      updateUser({ ...user, addresses: data.addresses });
      setShowAddressForm(false);
      setAddressForm({ fullName: '', phone: '', street: '', city: '', state: '', pincode: '' });
      toast.success('Address added!');
    } catch (err) { toast.error('Failed to add address'); }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      const { data } = await API.delete(`/auth/address/${addressId}`);
      updateUser({ ...user, addresses: data.addresses });
      toast.success('Address removed');
    } catch (err) { toast.error('Failed to delete address'); }
  };

  const handleCancelOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this order?')) return;
    try {
      await API.put(`/orders/${orderId}/cancel`);
      fetchOrders();
      toast.success('Order cancelled');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to cancel'); }
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const statusIcon = (status) => {
    const icons = {
      pending: <Clock className="w-4 h-4 text-yellow-400" />,
      confirmed: <CheckCircle className="w-4 h-4 text-blue-400" />,
      shipped: <Truck className="w-4 h-4 text-purple-400" />,
      delivered: <CheckCircle className="w-4 h-4 text-emerald-400" />,
      cancelled: <XCircle className="w-4 h-4 text-red-400" />,
    };
    return icons[status] || null;
  };

  const statusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
      confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    };
    return colors[status] || '';
  };

  if (!isLoggedIn) return null;

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: <Package size={18} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={18} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={18} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-emerald-500/20">
            {user?.name?.charAt(0)?.toUpperCase()}
          </div>
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold">{user?.name}</h1>
            <p className="text-slate-400 text-sm flex items-center justify-center md:justify-start gap-2 mt-1">
              <Mail size={14} /> {user?.email}
            </p>
            {user?.phone && (
              <p className="text-slate-400 text-sm flex items-center justify-center md:justify-start gap-2 mt-1">
                <Phone size={14} /> {user?.phone}
              </p>
            )}
          </div>
          <button onClick={handleLogout} className="px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl hover:bg-red-500/20 transition flex items-center gap-2 font-semibold text-sm">
            <LogOut size={16} /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                  : 'bg-slate-900/50 text-slate-400 border border-white/5 hover:bg-slate-800/50'
              }`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-white/5">
                <Package className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 mb-4">No orders yet</p>
                <Link to="/mobiles" className="text-emerald-400 hover:underline">Start Shopping</Link>
              </div>
            ) : (
              orders.map(order => (
                <div key={order._id} className="bg-slate-900/50 border border-white/5 rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs text-slate-500">Order #{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-xs text-slate-500 mt-1">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold capitalize border ${statusColor(order.status)}`}>
                        {statusIcon(order.status)} {order.status}
                      </span>
                      {['pending', 'confirmed'].includes(order.status) && (
                        <button onClick={() => handleCancelOrder(order._id)} className="text-xs text-red-400 hover:text-red-300 font-medium">Cancel</button>
                      )}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-4 bg-slate-800/30 p-3 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.name}</p>
                          <p className="text-xs text-slate-400">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-emerald-400 font-bold text-sm flex items-center"><IndianRupee size={13} />{item.price.toLocaleString('en-IN')}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-slate-400 text-sm">Total</span>
                    <span className="text-xl font-bold text-white flex items-center"><IndianRupee size={16} />{order.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Addresses Tab */}
        {activeTab === 'addresses' && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {user?.addresses?.map(addr => (
                <div key={addr._id} className="bg-slate-900/50 border border-white/5 rounded-2xl p-5 relative">
                  {addr.isDefault && <span className="absolute top-4 right-4 text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full font-bold border border-emerald-500/20">Default</span>}
                  <p className="font-bold text-white">{addr.fullName}</p>
                  <p className="text-slate-400 text-sm mt-1">{addr.street}</p>
                  <p className="text-slate-400 text-sm">{addr.city}, {addr.state} - {addr.pincode}</p>
                  <p className="text-slate-400 text-sm mt-1">{addr.phone}</p>
                  <button onClick={() => handleDeleteAddress(addr._id)} className="mt-3 text-red-400 hover:text-red-300 text-xs flex items-center gap-1">
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              ))}
            </div>
            
            {!showAddressForm ? (
              <button onClick={() => setShowAddressForm(true)} className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl hover:bg-emerald-500/20 transition flex items-center gap-2 font-semibold text-sm">
                <Plus size={16} /> Add New Address
              </button>
            ) : (
              <form onSubmit={handleAddAddress} className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 space-y-4">
                <h3 className="text-lg font-bold text-white">New Address</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'fullName', label: 'Full Name', type: 'text' },
                    { name: 'phone', label: 'Phone', type: 'tel' },
                    { name: 'street', label: 'Street Address', type: 'text' },
                    { name: 'city', label: 'City', type: 'text' },
                    { name: 'state', label: 'State', type: 'text' },
                    { name: 'pincode', label: 'Pincode', type: 'text' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="block text-xs text-slate-400 mb-1.5">{field.label}</label>
                      <input type={field.type} value={addressForm[field.name]} onChange={(e) => setAddressForm({ ...addressForm, [field.name]: e.target.value })} required
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-emerald-500 transition text-sm" />
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button type="submit" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-bold rounded-xl transition text-sm">Save Address</button>
                  <button type="button" onClick={() => setShowAddressForm(false)} className="px-6 py-3 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 transition text-sm">Cancel</button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Wishlist Tab */}
        {activeTab === 'wishlist' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.length === 0 ? (
              <div className="col-span-full text-center py-20 bg-slate-900/50 rounded-2xl border border-white/5">
                <Heart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 mb-4">Your wishlist is empty</p>
                <Link to="/mobiles" className="text-emerald-400 hover:underline">Browse Phones</Link>
              </div>
            ) : (
              wishlist.map(product => (
                <Link key={product._id} to={`/product/${product._id}`} className="bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-emerald-500/30 transition group">
                  <img src={product.image} alt={product.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="p-4">
                    <h3 className="font-bold text-white">{product.name}</h3>
                    <p className="text-emerald-400 font-bold mt-1 flex items-center"><IndianRupee size={14} />{product.price?.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
