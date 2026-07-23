import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingBag,
  Users,
  Plus,
  Edit,
  Trash2,
  TrendingUp,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  X,
  RefreshCcw,
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('overview');

  // Stats & Summary State
  const [summary, setSummary] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [pName, setPName] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pPrice, setPPrice] = useState('');
  const [pDiscountPrice, setPDiscountPrice] = useState('');
  const [pCategory, setPCategory] = useState('');
  const [pStock, setPStock] = useState('');
  const [pUnit, setPUnit] = useState('1 unit');
  const [pImage, setPImage] = useState('');
  const [pFeatured, setPFeatured] = useState(false);

  // Category Modal State
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [cName, setCName] = useState('');
  const [cDesc, setCDesc] = useState('');
  const [cImage, setCImage] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const { data } = await API.get('/reports/summary');
        setSummary(data);
      } else if (activeTab === 'products') {
        const [pRes, cRes] = await Promise.all([API.get('/products'), API.get('/categories')]);
        setProducts(pRes.data);
        setCategories(cRes.data);
      } else if (activeTab === 'categories') {
        const { data } = await API.get('/categories');
        setCategories(data);
      } else if (activeTab === 'orders') {
        const { data } = await API.get('/orders');
        setOrders(data);
      } else if (activeTab === 'users') {
        const { data } = await API.get('/users');
        setUsersList(data);
      }
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
      setLoading(false);
    }
  };

  // --- Product Handlers ---
  const handleOpenProductModal = (product = null) => {
    if (product) {
      setEditProduct(product);
      setPName(product.name);
      setPDesc(product.description);
      setPPrice(product.price);
      setPDiscountPrice(product.discountPrice || 0);
      setPCategory(product.category?._id || product.category || '');
      setPStock(product.stock);
      setPUnit(product.unit || '1 unit');
      setPImage(product.image || '');
      setPFeatured(product.isFeatured || false);
    } else {
      setEditProduct(null);
      setPName('');
      setPDesc('');
      setPPrice('');
      setPDiscountPrice('');
      setPCategory(categories[0]?._id || '');
      setPStock('50');
      setPUnit('1 unit');
      setPImage('https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=60');
      setPFeatured(false);
    }
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: pName,
        description: pDesc,
        price: pPrice,
        discountPrice: pDiscountPrice,
        category: pCategory,
        stock: pStock,
        unit: pUnit,
        image: pImage,
        isFeatured: pFeatured,
      };

      if (editProduct) {
        await API.put(`/products/${editProduct._id}`, payload);
      } else {
        await API.post('/products', payload);
      }
      setShowProductModal(false);
      fetchDashboardData();
    } catch (err) {
      alert('Error saving product: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await API.delete(`/products/${id}`);
        fetchDashboardData();
      } catch (err) {
        alert('Error deleting product: ' + err.message);
      }
    }
  };

  // --- Category Handlers ---
  const handleOpenCategoryModal = (cat = null) => {
    if (cat) {
      setEditCategory(cat);
      setCName(cat.name);
      setCDesc(cat.description || '');
      setCImage(cat.image || '');
    } else {
      setEditCategory(null);
      setCName('');
      setCDesc('');
      setCImage('https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80');
    }
    setShowCategoryModal(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    try {
      const payload = { name: cName, description: cDesc, image: cImage };
      if (editCategory) {
        await API.put(`/categories/${editCategory._id}`, payload);
      } else {
        await API.post('/categories', payload);
      }
      setShowCategoryModal(false);
      fetchDashboardData();
    } catch (err) {
      alert('Error saving category: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await API.delete(`/categories/${id}`);
        fetchDashboardData();
      } catch (err) {
        alert('Error deleting category: ' + err.message);
      }
    }
  };

  // --- Order Handler ---
  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status: newStatus });
      fetchDashboardData();
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  // --- User Handler ---
  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await API.delete(`/users/${userId}`);
        fetchDashboardData();
      } catch (err) {
        alert('Failed to delete user: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-gray-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="bg-brand-100 text-brand-800 text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider">
              ADMIN CONTROL PANEL
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            Store Analytics & Inventory Management
          </h1>
        </div>

        <button
          onClick={fetchDashboardData}
          className="bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold px-4 py-2 rounded-xl border border-gray-200 shadow-sm flex items-center space-x-2"
        >
          <RefreshCcw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-2 border-b border-gray-200 overflow-x-auto no-scrollbar mb-8">
        {[
          { id: 'overview', label: 'Overview & Reports', icon: LayoutDashboard },
          { id: 'products', label: 'Products Inventory', icon: Package },
          { id: 'categories', label: 'Categories', icon: Layers },
          { id: 'orders', label: 'Orders Control', icon: ShoppingBag },
          { id: 'users', label: 'Customer Users', icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-3 border-b-2 font-bold text-xs sm:text-sm whitespace-nowrap transition ${
                isActive
                  ? 'border-brand-600 text-brand-700 bg-brand-50/50 rounded-t-xl'
                  : 'border-transparent text-gray-500 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Summary Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Total Revenue</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  ₹{summary?.totalRevenue?.toFixed(2) || '0.00'}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Total Orders</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  {summary?.totalOrders || 0}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Active Products</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  {summary?.totalProducts || 0}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <Package className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase">Customers</p>
                <h3 className="text-2xl font-black text-slate-900 mt-1">
                  {summary?.totalUsers || 0}
                </h3>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Low Stock Warning Section */}
          {summary?.lowStockProducts?.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6">
              <div className="flex items-center space-x-2 text-amber-800 mb-3">
                <AlertTriangle className="w-5 h-5 fill-amber-500 text-amber-900" />
                <h3 className="font-extrabold text-sm uppercase tracking-wider">Low Stock Inventory Warnings (&le; 5 units left)</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {summary.lowStockProducts.map((p) => (
                  <div key={p._id} className="bg-white p-3 rounded-2xl border border-amber-200 flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-800">{p.name}</span>
                    <span className="bg-red-100 text-red-700 font-black px-2 py-0.5 rounded-full">
                      Only {p.stock} left
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recent Orders Table */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-black text-slate-900 text-base mb-4">Recent Customer Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-3">Order ID</th>
                    <th className="py-3 px-3">Customer</th>
                    <th className="py-3 px-3">Total Amount</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 font-medium text-gray-700">
                  {summary?.recentOrders?.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50">
                      <td className="py-3 px-3 font-extrabold text-brand-700">
                        #{order._id.substring(order._id.length - 8).toUpperCase()}
                      </td>
                      <td className="py-3 px-3">{order.user?.name || 'Customer'}</td>
                      <td className="py-3 px-3 font-bold">₹{order.totalPrice?.toFixed(2)}</td>
                      <td className="py-3 px-3">
                        <span className="bg-brand-100 text-brand-800 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Products CRUD */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-slate-900 text-lg">Product Inventory ({products.length})</h3>
            <button
              onClick={() => handleOpenProductModal(null)}
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-1.5 shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase text-[10px] tracking-wider">
                    <th className="py-3.5 px-4">Item</th>
                    <th className="py-3.5 px-3">Category</th>
                    <th className="py-3.5 px-3">Price</th>
                    <th className="py-3.5 px-3">Discount</th>
                    <th className="py-3.5 px-3">Stock</th>
                    <th className="py-3.5 px-3">Featured</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                  {products.map((p) => (
                    <tr key={p._id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 flex items-center space-x-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 object-contain rounded-xl border bg-gray-50 p-1" />
                        <div>
                          <span className="font-bold text-gray-900 block">{p.name}</span>
                          <span className="text-[10px] text-gray-400">{p.unit}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-brand-700 font-bold">
                        {p.category?.name || 'Uncategorized'}
                      </td>
                      <td className="py-3 px-3 font-extrabold text-slate-900">₹{p.price?.toFixed(2)}</td>
                      <td className="py-3 px-3 text-red-600 font-bold">
                        {p.discountPrice > 0 ? `₹${p.discountPrice.toFixed(2)}` : '-'}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                          p.stock <= 5 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {p.stock} in stock
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        {p.isFeatured ? (
                          <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md text-[10px] font-bold">⭐ Featured</span>
                        ) : (
                          <span className="text-gray-400 text-[10px]">Standard</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenProductModal(p)}
                          className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p._id)}
                          className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Categories CRUD */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-black text-slate-900 text-lg">Category List ({categories.length})</h3>
            <button
              onClick={() => handleOpenCategoryModal(null)}
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-2xl flex items-center space-x-1.5 shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((c) => (
              <div key={c._id} className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img src={c.image} alt={c.name} className="w-12 h-12 rounded-2xl object-cover border" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{c.name}</h4>
                    <p className="text-xs text-gray-400 line-clamp-1">{c.description || 'No description'}</p>
                  </div>
                </div>

                <div className="flex space-x-1">
                  <button
                    onClick={() => handleOpenCategoryModal(c)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(c._id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Orders Management */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <h3 className="font-black text-slate-900 text-lg">Customer Orders Control</h3>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase text-[10px] tracking-wider">
                    <th className="py-3.5 px-4">Order Ref</th>
                    <th className="py-3.5 px-3">Customer</th>
                    <th className="py-3.5 px-3">Items Qty</th>
                    <th className="py-3.5 px-3">Total Cost</th>
                    <th className="py-3.5 px-3">Payment</th>
                    <th className="py-3.5 px-3">Live Status</th>
                    <th className="py-3.5 px-4 text-right">Update Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                  {orders.map((o) => (
                    <tr key={o._id} className="hover:bg-gray-50">
                      <td className="py-3.5 px-4 font-extrabold text-brand-700">
                        #{o._id.substring(o._id.length - 8).toUpperCase()}
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-gray-900 block">{o.user?.name || 'Customer'}</span>
                        <span className="text-[10px] text-gray-400">{o.shippingAddress?.phone}</span>
                      </td>
                      <td className="py-3.5 px-3">{o.orderItems?.length || 0} items</td>
                      <td className="py-3.5 px-3 font-extrabold text-slate-900">₹{o.totalPrice?.toFixed(2)}</td>
                      <td className="py-3.5 px-3">{o.paymentMethod}</td>
                      <td className="py-3.5 px-3">
                        <span className="bg-brand-100 text-brand-800 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                          {o.orderStatus}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => handleUpdateOrderStatus(o._id, e.target.value)}
                          className="bg-gray-100 text-gray-800 text-xs font-bold px-2 py-1 rounded-lg border border-gray-200 focus:outline-none"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Users Management */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <h3 className="font-black text-slate-900 text-lg">User Accounts ({usersList.length})</h3>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 uppercase text-[10px] tracking-wider">
                    <th className="py-3.5 px-4">Name</th>
                    <th className="py-3.5 px-3">Email</th>
                    <th className="py-3.5 px-3">Role</th>
                    <th className="py-3.5 px-3">Joined Date</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-semibold text-gray-700">
                  {usersList.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 font-bold text-gray-900">{u.name}</td>
                      <td className="py-3 px-3 text-gray-600">{u.email}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4 text-right">
                        {u.role !== 'admin' && (
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8">
            <div className="bg-brand-700 text-white p-5 flex justify-between items-center">
              <h3 className="font-extrabold text-base">
                {editProduct ? 'Edit Grocery Product' : 'Add New Grocery Product'}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={pPrice}
                    onChange={(e) => setPPrice(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Discount Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={pDiscountPrice}
                    onChange={(e) => setPDiscountPrice(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={pCategory}
                    onChange={(e) => setPCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3 py-2 font-bold text-brand-700"
                  >
                    {categories.map((c) => (
                      <option key={c._id} value={c._id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Stock Qty</label>
                  <input
                    type="number"
                    required
                    value={pStock}
                    onChange={(e) => setPStock(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Packaging Unit (e.g. '1 kg', 'Pack of 6')</label>
                <input
                  type="text"
                  value={pUnit}
                  onChange={(e) => setPUnit(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Image URL</label>
                <input
                  type="text"
                  value={pImage}
                  onChange={(e) => setPImage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={pDesc}
                  onChange={(e) => setPDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                ></textarea>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="pFeatured"
                  checked={pFeatured}
                  onChange={(e) => setPFeatured(e.target.checked)}
                  className="w-4 h-4 text-brand-600 rounded"
                />
                <label htmlFor="pFeatured" className="text-xs font-bold text-gray-700">
                  Highlight on Home Featured Carousel
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3 rounded-xl shadow-lg transition"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-brand-700 text-white p-5 flex justify-between items-center">
              <h3 className="font-extrabold text-base">
                {editCategory ? 'Edit Category' : 'Create New Category'}
              </h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Category Icon / Image URL</label>
                <input
                  type="text"
                  value={cImage}
                  onChange={(e) => setCImage(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={cDesc}
                  onChange={(e) => setCDesc(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-sm rounded-xl px-3.5 py-2"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3 rounded-xl shadow-lg transition"
              >
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
