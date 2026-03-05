import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Package, ShoppingCart, Users, MessageSquare, Plus, Edit, Trash2, 
  IndianRupee, TrendingUp, Eye, ChevronDown, X, Save, Search, Filter,
  Clock, CheckCircle, Truck, XCircle, ArrowLeft, LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', brand: '', description: '', price: '', originalPrice: '', image: '',
    category: 'flagship', stock: '10', tag: '', isFeatured: false,
    specs: '', // comma-separated
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    fetchDashboard();
  }, [isAdmin]);

  useEffect(() => {
    if (activeTab === 'products') fetchProducts();
    if (activeTab === 'orders') fetchOrders();
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'contacts') fetchContacts();
  }, [activeTab]);

  const fetchDashboard = async () => {
    try {
      const { data } = await API.get('/admin/dashboard');
      setStats(data.stats);
      setRecentOrders(data.recentOrders);
    } catch (err) { console.error(err); }
  };

  const fetchProducts = async () => {
    try {
      const { data } = await API.get('/products?limit=100');
      setProducts(data.products);
    } catch (err) { console.error(err); }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/admin/orders');
      setOrders(data.orders);
    } catch (err) { console.error(err); }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await API.get('/admin/users');
      setUsers(data.users);
    } catch (err) { console.error(err); }
  };

  const fetchContacts = async () => {
    try {
      const { data } = await API.get('/admin/contacts');
      setContacts(data.contacts);
    } catch (err) { console.error(err); }
  };

  // Product CRUD
  const openProductModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setProductForm({
        name: product.name, brand: product.brand, description: product.description,
        price: product.price.toString(), originalPrice: product.originalPrice.toString(),
        image: product.image, category: product.category, stock: product.stock.toString(),
        tag: product.tag, isFeatured: product.isFeatured, specs: product.specs?.join(', ') || '',
      });
    } else {
      setEditingProduct(null);
      setProductForm({ name: '', brand: '', description: '', price: '', originalPrice: '', image: '', category: 'flagship', stock: '10', tag: '', isFeatured: false, specs: '' });
    }
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...productForm,
        price: Number(productForm.price),
        originalPrice: Number(productForm.originalPrice),
        stock: Number(productForm.stock),
        specs: productForm.specs.split(',').map(s => s.trim()).filter(Boolean),
      };

      if (editingProduct) {
        await API.put(`/admin/products/${editingProduct._id}`, payload);
        toast.success('Product updated!');
      } else {
        await API.post('/admin/products', payload);
        toast.success('Product created!');
      }
      setShowProductModal(false);
      fetchProducts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/admin/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch (err) { toast.error('Failed to delete'); }
  };

  // Order status update
  const handleUpdateOrder = async (orderId, status) => {
    try {
      await API.put(`/admin/orders/${orderId}`, { status });
      toast.success(`Order ${status}`);
      fetchOrders();
      fetchDashboard();
    } catch (err) { toast.error('Failed to update'); }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      toast.success('User deleted');
      fetchUsers();
    } catch (err) { toast.error('Failed to delete'); }
  };

  // Contact status update
  const handleUpdateContact = async (id, status) => {
    try {
      await API.put(`/admin/contacts/${id}`, { status });
      fetchContacts();
    } catch (err) { toast.error('Failed to update'); }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  if (!isAdmin) return null;

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'products', label: 'Products', icon: <Package size={18} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart size={18} /> },
    { id: 'users', label: 'Users', icon: <Users size={18} /> },
    { id: 'contacts', label: 'Messages', icon: <MessageSquare size={18} /> },
  ];

  const statusColor = (s) => ({
    pending: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
  }[s] || '');

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">Admin Panel</h1>
            <p className="text-slate-400 text-sm mt-1">Welcome, {user?.name}</p>
          </div>
          <button onClick={handleLogout} className="px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/20 transition flex items-center gap-2 text-sm font-medium">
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

        {/* ==== DASHBOARD TAB ==== */}
        {activeTab === 'dashboard' && stats && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: `₹${stats.totalRevenue?.toLocaleString('en-IN')}`, icon: <IndianRupee />, color: 'from-emerald-500 to-teal-600' },
                { label: 'Total Orders', value: stats.totalOrders, icon: <ShoppingCart />, color: 'from-blue-500 to-indigo-600' },
                { label: 'Total Users', value: stats.totalUsers, icon: <Users />, color: 'from-purple-500 to-pink-600' },
                { label: 'Products', value: stats.totalProducts, icon: <Package />, color: 'from-amber-500 to-orange-600' },
              ].map((card, i) => (
                <div key={i} className="bg-slate-900/60 border border-white/5 rounded-2xl p-5 relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${card.color} rounded-full blur-2xl opacity-20`} />
                  <div className="relative z-10">
                    <p className="text-slate-400 text-xs uppercase tracking-wider font-semibold">{card.label}</p>
                    <p className="text-2xl font-bold mt-2 text-white">{card.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-slate-400 text-xs uppercase border-b border-white/5">
                      <th className="text-left py-3 px-2">Order ID</th>
                      <th className="text-left py-3 px-2">Customer</th>
                      <th className="text-left py-3 px-2">Amount</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order._id} className="border-b border-white/5 hover:bg-slate-800/30">
                        <td className="py-3 px-2 font-mono text-xs">#{order._id.slice(-8).toUpperCase()}</td>
                        <td className="py-3 px-2">{order.user?.name || 'N/A'}</td>
                        <td className="py-3 px-2 text-emerald-400 font-bold flex items-center"><IndianRupee size={13} />{order.totalAmount?.toLocaleString('en-IN')}</td>
                        <td className="py-3 px-2"><span className={`px-2 py-1 rounded-lg text-xs font-bold capitalize border ${statusColor(order.status)}`}>{order.status}</span></td>
                        <td className="py-3 px-2 text-slate-400">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==== PRODUCTS TAB ==== */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">All Products ({products.length})</h3>
              <button onClick={() => openProductModal()} className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl font-bold text-sm flex items-center gap-2 transition shadow-lg shadow-emerald-500/20">
                <Plus size={16} /> Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map(product => (
                <div key={product._id} className="bg-slate-900/60 border border-white/5 rounded-2xl overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-white">{product.name}</h4>
                        <p className="text-xs text-slate-400">{product.brand} • Stock: {product.stock}</p>
                      </div>
                      {product.isFeatured && <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold border border-emerald-500/20">Featured</span>}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-emerald-400 font-bold flex items-center"><IndianRupee size={14} />{product.price?.toLocaleString('en-IN')}</span>
                      <span className="text-slate-500 text-xs line-through">₹{product.originalPrice?.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => openProductModal(product)} className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium flex items-center justify-center gap-1 transition"><Edit size={14} /> Edit</button>
                      <button onClick={() => handleDeleteProduct(product._id)} className="py-2 px-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition"><Trash2 size={14} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==== ORDERS TAB ==== */}
        {activeTab === 'orders' && (
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4">All Orders ({orders.length})</h3>
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order._id} className="bg-slate-800/30 border border-white/5 rounded-xl p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                      <p className="font-mono text-xs text-slate-500">#{order._id.slice(-8).toUpperCase()}</p>
                      <p className="text-sm font-medium mt-1">{order.user?.name} • {order.user?.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-lg text-xs font-bold capitalize border ${statusColor(order.status)}`}>{order.status}</span>
                      <span className="text-emerald-400 font-bold flex items-center"><IndianRupee size={14} />{order.totalAmount?.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 mb-3">
                    {order.items?.map(i => i.name).join(', ')} • {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </div>
                  {order.status !== 'cancelled' && order.status !== 'delivered' && (
                    <div className="flex gap-2 flex-wrap">
                      {order.status === 'pending' && <button onClick={() => handleUpdateOrder(order._id, 'confirmed')} className="text-xs px-3 py-1.5 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg hover:bg-blue-500/20 transition font-semibold">Confirm</button>}
                      {order.status === 'confirmed' && <button onClick={() => handleUpdateOrder(order._id, 'shipped')} className="text-xs px-3 py-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg hover:bg-purple-500/20 transition font-semibold">Ship</button>}
                      {order.status === 'shipped' && <button onClick={() => handleUpdateOrder(order._id, 'delivered')} className="text-xs px-3 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/20 transition font-semibold">Delivered</button>}
                      <button onClick={() => handleUpdateOrder(order._id, 'cancelled')} className="text-xs px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition font-semibold">Cancel</button>
                    </div>
                  )}
                </div>
              ))}
              {orders.length === 0 && <p className="text-slate-400 text-center py-10">No orders yet</p>}
            </div>
          </div>
        )}

        {/* ==== USERS TAB ==== */}
        {activeTab === 'users' && (
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-bold mb-4">All Users ({users.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-slate-400 text-xs uppercase border-b border-white/5">
                    <th className="text-left py-3 px-2">Name</th>
                    <th className="text-left py-3 px-2">Email</th>
                    <th className="text-left py-3 px-2">Phone</th>
                    <th className="text-left py-3 px-2">Role</th>
                    <th className="text-left py-3 px-2">Joined</th>
                    <th className="text-left py-3 px-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id} className="border-b border-white/5 hover:bg-slate-800/30">
                      <td className="py-3 px-2 font-medium">{u.name}</td>
                      <td className="py-3 px-2 text-slate-400">{u.email}</td>
                      <td className="py-3 px-2 text-slate-400">{u.phone || '-'}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-lg text-xs font-bold capitalize ${u.role === 'admin' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-700/50 text-slate-300'}`}>{u.role}</span>
                      </td>
                      <td className="py-3 px-2 text-slate-400">{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                      <td className="py-3 px-2">
                        {u.role !== 'admin' && (
                          <button onClick={() => handleDeleteUser(u._id)} className="text-red-400 hover:text-red-300"><Trash2 size={14} /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ==== CONTACTS TAB ==== */}
        {activeTab === 'contacts' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Support Messages ({contacts.length})</h3>
            {contacts.map(c => (
              <div key={c._id} className={`bg-slate-900/60 border rounded-2xl p-5 ${c.status === 'new' ? 'border-emerald-500/20' : 'border-white/5'}`}>
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="font-bold text-white">{c.name}</p>
                    <p className="text-xs text-slate-400">{c.email} • {new Date(c.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <select value={c.status} onChange={(e) => handleUpdateContact(c._id, e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-lg text-xs px-2 py-1.5 text-slate-300 focus:outline-none focus:border-emerald-500">
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="replied">Replied</option>
                  </select>
                </div>
                <p className="text-slate-300 text-sm">{c.message}</p>
              </div>
            ))}
            {contacts.length === 0 && <p className="text-slate-400 text-center py-10">No messages yet</p>}
          </div>
        )}

        {/* ==== PRODUCT MODAL ==== */}
        {showProductModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowProductModal(false)}>
            <div onClick={(e) => e.stopPropagation()} className="bg-slate-900 border border-white/10 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-slate-800 rounded-lg transition"><X size={20} /></button>
              </div>
              
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'name', label: 'Product Name', type: 'text', required: true },
                    { name: 'brand', label: 'Brand', type: 'text', required: true },
                    { name: 'price', label: 'Sale Price (₹)', type: 'number', required: true },
                    { name: 'originalPrice', label: 'Original Price (₹)', type: 'number', required: true },
                    { name: 'image', label: 'Image URL', type: 'url', required: true },
                    { name: 'stock', label: 'Stock', type: 'number', required: true },
                    { name: 'tag', label: 'Tag (e.g. Best Seller)', type: 'text' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="block text-xs text-slate-400 mb-1.5">{field.label}</label>
                      <input type={field.type} value={productForm[field.name]} onChange={(e) => setProductForm({ ...productForm, [field.name]: e.target.value })} required={field.required}
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 px-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition" />
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">Category</label>
                    <select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 px-3 text-white text-sm focus:outline-none focus:border-emerald-500">
                      <option value="flagship">Flagship</option>
                      <option value="mid-range">Mid-Range</option>
                      <option value="budget">Budget</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Description</label>
                  <textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} rows={3} required
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 px-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition" />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1.5">Specs (comma separated)</label>
                  <input type="text" value={productForm.specs} onChange={(e) => setProductForm({ ...productForm, specs: e.target.value })} placeholder="e.g. Snapdragon 8 Gen 3, 200MP Camera, 120Hz"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg py-2.5 px-3 text-white text-sm focus:outline-none focus:border-emerald-500 transition" />
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={productForm.isFeatured} onChange={(e) => setProductForm({ ...productForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-emerald-500 focus:ring-emerald-500" />
                    <span className="text-sm text-slate-300">Featured Product</span>
                  </label>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={loading} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50 text-sm">
                    {loading ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : <><Save size={16} /> {editingProduct ? 'Update' : 'Create'} Product</>}
                  </button>
                  <button type="button" onClick={() => setShowProductModal(false)} className="px-6 py-3 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700 transition text-sm">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
