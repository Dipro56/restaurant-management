"use client";

import { useState, useEffect } from "react";

// Types
interface MenuItem {
  id: number;
  name: string;
  desc: string;
  price: number;
  rating: number;
  prepTime: string;
  image: string;
  category: string;
  available: boolean;
}

interface Order {
  id: number;
  items: MenuItem[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  specialInstructions: string;
  createdAt: Date;
}

const initialMenu: MenuItem[] = [
  { 
    id: 1, 
    name: "Margherita Pizza", 
    desc: "Classic cheese & tomato with fresh basil", 
    price: 12, 
    rating: 4.8, 
    prepTime: "15-20 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    category: "Pizza",
    available: true
  },
  { 
    id: 2, 
    name: "Cheese Burger", 
    desc: "Juicy angus beef with aged cheddar", 
    price: 10, 
    rating: 4.6, 
    prepTime: "10-15 min",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    category: "Burgers",
    available: true
  },
  { 
    id: 3, 
    name: "Pasta Alfredo", 
    desc: "Handmade pasta in creamy garlic sauce", 
    price: 14, 
    rating: 4.9, 
    prepTime: "12-18 min",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    category: "Pasta",
    available: true
  },
  { 
    id: 4, 
    name: "French Fries", 
    desc: "Crispy golden fries with sea salt", 
    price: 6, 
    rating: 4.5, 
    prepTime: "8-12 min",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    category: "Sides",
    available: true
  },
  { 
    id: 5, 
    name: "Caesar Salad", 
    desc: "Fresh romaine, parmesan, croutons", 
    price: 11, 
    rating: 4.7, 
    prepTime: "7-10 min",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    category: "Salads",
    available: true
  },
  { 
    id: 6, 
    name: "Grilled Salmon", 
    desc: "Atlantic salmon with lemon butter", 
    price: 18, 
    rating: 4.9, 
    prepTime: "20-25 min",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    category: "Mains",
    available: true
  },
  { 
    id: 7, 
    name: "Tiramisu", 
    desc: "Classic Italian dessert", 
    price: 8, 
    rating: 4.8, 
    prepTime: "5 min",
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80",
    category: "Desserts",
    available: true
  },
  { 
    id: 8, 
    name: "Craft Lemonade", 
    desc: "Freshly squeezed with mint", 
    price: 5, 
    rating: 4.4, 
    prepTime: "3 min",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80",
    category: "Drinks",
    available: true
  },
];

const categories = ["All", "Pizza", "Burgers", "Pasta", "Sides", "Salads", "Mains", "Desserts", "Drinks"];

export default function RestaurantDashboard() {
  // State Management
  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState<'menu' | 'dashboard' | 'orders' | 'checkout'>('menu');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    address: '',
    specialInstructions: ''
  });

  // Dashboard Stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const preparingOrders = orders.filter(order => order.status === 'preparing').length;
  const completedOrders = orders.filter(order => order.status === 'delivered').length;

  // Filter menu by category
  const filteredMenu = selectedCategory === 'All' 
    ? menu 
    : menu.filter(item => item.category === selectedCategory);

  // Cart Functions
  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  // Menu Management Functions
  const [newItem, setNewItem] = useState({
    name: '',
    desc: '',
    price: '',
    category: 'Pizza',
    prepTime: '',
    image: ''
  });

  const addNewMenuItem = () => {
    if (!newItem.name || !newItem.price) return;
    
    const newMenuItem: MenuItem = {
      id: menu.length + 1,
      name: newItem.name,
      desc: newItem.desc,
      price: parseFloat(newItem.price),
      rating: 4.5,
      prepTime: newItem.prepTime || '15-20 min',
      image: newItem.image || 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      category: newItem.category,
      available: true
    };

    setMenu([...menu, newMenuItem]);
    setNewItem({
      name: '',
      desc: '',
      price: '',
      category: 'Pizza',
      prepTime: '',
      image: ''
    });
  };

  const toggleItemAvailability = (id: number) => {
    setMenu(menu.map(item => 
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  // Order Functions
  const placeOrder = () => {
    if (cart.length === 0 || !checkoutForm.customerName || !checkoutForm.customerPhone) return;

    const newOrder: Order = {
      id: orders.length + 1,
      items: [...cart],
      total: cartTotal + (cartTotal > 25 ? 1.99 : 5.98),
      status: 'pending',
      customerName: checkoutForm.customerName,
      customerEmail: checkoutForm.customerEmail,
      customerPhone: checkoutForm.customerPhone,
      address: checkoutForm.address,
      specialInstructions: checkoutForm.specialInstructions,
      createdAt: new Date()
    };

    setOrders([newOrder, ...orders]);
    setCheckoutComplete(true);
    clearCart();
    setCheckoutForm({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      address: '',
      specialInstructions: ''
    });

    // Reset checkout complete after 5 seconds
    setTimeout(() => setCheckoutComplete(false), 5000);
  };

  const updateOrderStatus = (orderId: number, newStatus: Order['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  useEffect(() => {
    // Load orders from localStorage on component mount
    const savedOrders = localStorage.getItem('restaurantOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  useEffect(() => {
    // Save orders to localStorage whenever orders change
    localStorage.setItem('restaurantOrders', JSON.stringify(orders));
  }, [orders]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 text-zinc-900 font-sans">

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 z-50 w-full bg-white/90 backdrop-blur-xl border-b border-zinc-200 shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600">
              <span className="text-2xl text-white">🍽️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-zinc-900">Epicurean Dashboard</h1>
              <p className="text-xs text-zinc-500">Restaurant Management System</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'menu' ? 'bg-amber-500 text-white' : 'text-zinc-700 hover:text-amber-600'}`}
            >
              Menu
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-amber-500 text-white' : 'text-zinc-700 hover:text-amber-600'}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'orders' ? 'bg-amber-500 text-white' : 'text-zinc-700 hover:text-amber-600'}`}
            >
              Orders ({pendingOrders})
            </button>
            <button
              onClick={() => setActiveTab('checkout')}
              className={`px-4 py-2 rounded-lg transition-colors ${activeTab === 'checkout' ? 'bg-amber-500 text-white' : 'text-zinc-700 hover:text-amber-600'}`}
            >
              Checkout
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setCartOpen(!cartOpen)}
              className="relative p-2 hover:bg-zinc-100 rounded-lg transition-colors"
            >
              <span className="text-2xl">🛒</span>
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-bold text-white">
                  {cart.length}
                </span>
              )}
            </button>
            <div className="text-sm">
              <span className="font-semibold">${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="pt-24 px-6 pb-12">
        <div className="mx-auto max-w-7xl">
          
          {/* ================= DASHBOARD TAB ================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-zinc-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">Total Revenue</p>
                      <h3 className="text-3xl font-bold text-zinc-900">${totalRevenue.toFixed(2)}</h3>
                    </div>
                    <span className="text-3xl text-green-500">💰</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-zinc-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">Pending Orders</p>
                      <h3 className="text-3xl font-bold text-zinc-900">{pendingOrders}</h3>
                    </div>
                    <span className="text-3xl text-amber-500">⏳</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-zinc-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">Preparing</p>
                      <h3 className="text-3xl font-bold text-zinc-900">{preparingOrders}</h3>
                    </div>
                    <span className="text-3xl text-blue-500">👨‍🍳</span>
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-zinc-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-500">Completed</p>
                      <h3 className="text-3xl font-bold text-zinc-900">{completedOrders}</h3>
                    </div>
                    <span className="text-3xl text-green-500">✅</span>
                  </div>
                </div>
              </div>

              {/* Menu Management Section */}
              <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-8">
                <h2 className="text-2xl font-bold text-zinc-900 mb-6">Menu Management</h2>
                
                {/* Add New Item Form */}
                <div className="mb-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl">
                  <h3 className="text-lg font-semibold text-zinc-900 mb-4">Add New Menu Item</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Item Name"
                      value={newItem.name}
                      onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={newItem.desc}
                      onChange={(e) => setNewItem({...newItem, desc: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <input
                      type="number"
                      placeholder="Price"
                      value={newItem.price}
                      onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    >
                      {categories.slice(1).map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Preparation Time"
                      value={newItem.prepTime}
                      onChange={(e) => setNewItem({...newItem, prepTime: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <input
                      type="text"
                      placeholder="Image URL"
                      value={newItem.image}
                      onChange={(e) => setNewItem({...newItem, image: e.target.value})}
                      className="px-4 py-3 rounded-lg border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                  <button
                    onClick={addNewMenuItem}
                    className="mt-4 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                  >
                    Add Item to Menu
                  </button>
                </div>

                {/* Current Menu Items */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-zinc-200">
                        <th className="text-left py-3 px-4">Item</th>
                        <th className="text-left py-3 px-4">Category</th>
                        <th className="text-left py-3 px-4">Price</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {menu.map(item => (
                        <tr key={item.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-zinc-500">{item.desc}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-3 py-1 rounded-full text-sm bg-amber-100 text-amber-800">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-semibold">${item.price}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded-full text-sm ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {item.available ? 'Available' : 'Unavailable'}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <button
                              onClick={() => toggleItemAvailability(item.id)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium ${item.available ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}
                            >
                              {item.available ? 'Mark Unavailable' : 'Mark Available'}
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

          {/* ================= MENU TAB ================= */}
          {activeTab === 'menu' && (
            <div className="space-y-8">
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full transition-all ${selectedCategory === category ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white' : 'bg-white text-zinc-700 hover:bg-zinc-100'}`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Menu Items Grid */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredMenu.map((item) => (
                  <div
                    key={item.id}
                    className={`group relative rounded-2xl bg-white border overflow-hidden hover:shadow-2xl transition-all duration-300 ${item.available ? 'border-zinc-100 hover:border-amber-200' : 'border-red-100 opacity-75'}`}
                  >
                    {!item.available && (
                      <div className="absolute inset-0 bg-white/80 z-20 flex items-center justify-center">
                        <span className="text-xl font-bold text-red-600">Currently Unavailable</span>
                      </div>
                    )}
                    
                    <div className="absolute top-4 right-4 z-10">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold">
                        <span className="text-amber-500">★</span>
                        {item.rating}
                      </span>
                    </div>
                    
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-zinc-900">{item.name}</h3>
                          <span className="text-xs text-zinc-500 bg-zinc-100 px-2 py-1 rounded">
                            {item.category}
                          </span>
                        </div>
                        <span className="text-xl font-bold text-zinc-900">${item.price}</span>
                      </div>
                      <p className="text-sm text-zinc-600 mb-4 min-h-[3rem]">
                        {item.desc}
                      </p>
                      <div className="flex items-center justify-between text-sm text-zinc-500 mb-6">
                        <span className="inline-flex items-center gap-1">
                          <span className="text-amber-500">⏱️</span>
                          {item.prepTime}
                        </span>
                        <span>🔥 450 cal</span>
                      </div>
                      <button
                        onClick={() => item.available && addToCart(item)}
                        disabled={!item.available}
                        className={`w-full rounded-xl py-3 font-semibold transition-all duration-200 ${item.available ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-lg hover:scale-[1.02]' : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'}`}
                      >
                        {item.available ? 'Add to Cart' : 'Unavailable'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= ORDERS TAB ================= */}
          {activeTab === 'orders' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pending Orders */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-6">
                    <h2 className="text-2xl font-bold text-zinc-900 mb-6">Active Orders</h2>
                    <div className="space-y-4">
                      {orders.filter(order => order.status !== 'delivered').map(order => (
                        <div key={order.id} className="border border-zinc-200 rounded-xl p-4 hover:bg-zinc-50 transition-colors">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h3 className="font-semibold text-zinc-900">Order #{order.id}</h3>
                              <p className="text-sm text-zinc-500">{order.customerName} • {order.customerPhone}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'preparing' ? 'bg-blue-100 text-blue-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                          
                          <div className="mb-4">
                            <p className="text-sm font-medium text-zinc-700 mb-2">Items:</p>
                            <div className="space-y-2">
                              {order.items.map((item, index) => (
                                <div key={index} className="flex items-center justify-between text-sm">
                                  <span className="text-zinc-600">{item.name}</span>
                                  <span className="font-medium">${item.price}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between pt-3 border-t border-zinc-200">
                            <div>
                              <p className="text-sm text-zinc-500">Total</p>
                              <p className="text-lg font-bold text-zinc-900">${order.total.toFixed(2)}</p>
                            </div>
                            <div className="flex gap-2">
                              {order.status === 'pending' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'preparing')}
                                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                                >
                                  Start Preparing
                                </button>
                              )}
                              {order.status === 'preparing' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'ready')}
                                  className="px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                                >
                                  Mark as Ready
                                </button>
                              )}
                              {order.status === 'ready' && (
                                <button
                                  onClick={() => updateOrderStatus(order.id, 'delivered')}
                                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                                >
                                  Mark as Delivered
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {orders.filter(order => order.status !== 'delivered').length === 0 && (
                        <div className="text-center py-8">
                          <span className="text-4xl mb-4 block">📦</span>
                          <p className="text-zinc-500">No active orders</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Order Stats and History */}
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-6">
                    <h3 className="font-semibold text-zinc-900 mb-4">Todays Stats</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-600">Total Orders</span>
                        <span className="font-semibold">{orders.length}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-600">Revenue</span>
                        <span className="font-semibold">${totalRevenue.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-600">Avg. Order Value</span>
                        <span className="font-semibold">
                          ${orders.length > 0 ? (totalRevenue / orders.length).toFixed(2) : '0.00'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 p-6">
                    <h3 className="font-semibold text-zinc-900 mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                      {orders.slice(0, 5).map(order => (
                        <div key={order.id} className="flex items-center justify-between pb-3 border-b border-zinc-100 last:border-0">
                          <div>
                            <p className="font-medium text-sm">Order #{order.id}</p>
                            <p className="text-xs text-zinc-500">{order.customerName}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${order.total.toFixed(2)}</p>
                            <p className={`text-xs ${order.status === 'delivered' ? 'text-green-600' : 'text-amber-600'}`}>
                              {order.status}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= CHECKOUT TAB ================= */}
          {activeTab === 'checkout' && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg border border-zinc-100 overflow-hidden">
                {/* Order Summary */}
                <div className="p-8 border-b border-zinc-200">
                  <h2 className="text-2xl font-bold text-zinc-900 mb-6">Checkout</h2>
                  
                  {cart.length === 0 ? (
                    <div className="text-center py-8">
                      <span className="text-6xl mb-4 block">🛒</span>
                      <h3 className="text-xl font-semibold text-zinc-700 mb-2">Your cart is empty</h3>
                      <p className="text-zinc-500 mb-6">Add some delicious items from our menu to get started!</p>
                      <button
                        onClick={() => setActiveTab('menu')}
                        className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                      >
                        Browse Menu
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="space-y-4">
                        {cart.map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-zinc-50">
                            <div className="flex items-center gap-4">
                              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                              <div>
                                <h4 className="font-semibold text-zinc-900">{item.name}</h4>
                                <p className="text-sm text-zinc-500">{item.category}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-6">
                              <span className="text-lg font-bold text-zinc-900">${item.price}</span>
                              <button
                                onClick={() => removeFromCart(index)}
                                className="text-zinc-400 hover:text-red-500 transition-colors text-xl"
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-6 border-t border-zinc-200">
                        <div className="space-y-3">
                          <div className="flex justify-between text-zinc-600">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-zinc-600">
                            <span>Delivery Fee</span>
                            <span className={cartTotal > 25 ? "text-green-600" : ""}>
                              {cartTotal > 25 ? "FREE" : "$3.99"}
                            </span>
                          </div>
                          <div className="flex justify-between text-zinc-600">
                            <span>Service Fee</span>
                            <span>$1.99</span>
                          </div>
                          <div className="pt-3 border-t border-zinc-200">
                            <div className="flex justify-between items-center">
                              <span className="text-lg font-semibold text-zinc-900">Total</span>
                              <span className="text-3xl font-bold text-zinc-900">
                                ${(cartTotal + (cartTotal > 25 ? 1.99 : 5.98)).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Customer Information Form */}
                {cart.length > 0 && (
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-zinc-900 mb-6">Customer Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={checkoutForm.customerName}
                          onChange={(e) => setCheckoutForm({...checkoutForm, customerName: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={checkoutForm.customerEmail}
                          onChange={(e) => setCheckoutForm({...checkoutForm, customerEmail: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={checkoutForm.customerPhone}
                          onChange={(e) => setCheckoutForm({...checkoutForm, customerPhone: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="(555) 123-4567"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-zinc-700 mb-2">
                          Delivery Address *
                        </label>
                        <input
                          type="text"
                          value={checkoutForm.address}
                          onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="123 Main St, City, State"
                          required
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-zinc-700 mb-2">
                          Special Instructions
                        </label>
                        <textarea
                          value={checkoutForm.specialInstructions}
                          onChange={(e) => setCheckoutForm({...checkoutForm, specialInstructions: e.target.value})}
                          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
                          placeholder="Delivery instructions, allergies, etc."
                          rows={3}
                        />
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-zinc-200">
                      <button
                        onClick={placeOrder}
                        disabled={!checkoutForm.customerName || !checkoutForm.customerPhone || !checkoutForm.address}
                        className={`w-full py-4 text-lg font-semibold rounded-xl transition-all ${!checkoutForm.customerName || !checkoutForm.customerPhone || !checkoutForm.address ? 'bg-zinc-300 text-zinc-500 cursor-not-allowed' : 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-xl hover:scale-[1.02]'}`}
                      >
                        Place Order - ${(cartTotal + (cartTotal > 25 ? 1.99 : 5.98)).toFixed(2)}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ================= CART SIDEBAR ================= */}
      {cartOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={() => setCartOpen(false)}
          />
          <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300">
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between p-6 border-b border-zinc-200">
                <div>
                  <h3 className="text-xl font-bold text-zinc-900">Your Cart</h3>
                  <p className="text-sm text-zinc-500">{cart.length} items</p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="rounded-lg p-2 hover:bg-zinc-100 transition-colors text-xl"
                >
                  ✕
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <span className="text-6xl mb-4 block">🛒</span>
                    <p className="text-zinc-500">Your cart is empty</p>
                  </div>
                ) : (
                  cart.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 py-4 border-b border-zinc-100 last:border-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-zinc-900">{item.name}</h4>
                        <p className="text-sm text-zinc-500">${item.price}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(index)}
                        className="text-zinc-400 hover:text-red-500 transition-colors text-xl"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
              
              <div className="border-t border-zinc-200 p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Delivery</span>
                    <span>{cartTotal > 25 ? "FREE" : "$3.99"}</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>Service Fee</span>
                    <span>$1.99</span>
                  </div>
                  <div className="pt-3 border-t border-zinc-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-zinc-900">Total</span>
                      <span className="text-2xl font-bold text-zinc-900">
                        ${(cartTotal + (cartTotal > 25 ? 1.99 : 5.98)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setActiveTab('checkout');
                  }}
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-3 font-semibold text-white hover:shadow-lg transition-all mb-3"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full rounded-xl border border-zinc-300 py-3 font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ================= ORDER CONFIRMATION TOAST ================= */}
      {checkoutComplete && (
        <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
          <div className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 p-6 shadow-2xl text-white">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                <span className="text-2xl">✅</span>
              </div>
              <div>
                <h4 className="font-bold text-lg">Order Placed Successfully!</h4>
                <p className="text-white/90">Your order is being prepared</p>
              </div>
            </div>
            <div className="mt-4 text-sm">
              <p>You can track your order in the Orders tab</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="bg-zinc-900 py-8 px-6 border-t border-zinc-800">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-zinc-400 text-sm">
            © 2024 Epicurean Restaurant Management System. All rights reserved.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('orders')}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Orders
            </button>
            <button 
              onClick={() => setActiveTab('menu')}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Menu
            </button>
            <button 
              onClick={clearCart}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </footer>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}