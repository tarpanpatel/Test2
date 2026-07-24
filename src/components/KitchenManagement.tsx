import React, { useState } from 'react';
import {
  UtensilsCrossed,
  Plus,
  Clock,
  CheckCircle2,
  ChefHat,
  ShoppingBag,
  X,
  Boxes,
  AlertCircle,
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { Guest, Order, OrderItem, MenuItem, Requisition } from '../types';

interface KitchenManagementProps {
  guests: Guest[];
  orders: Order[];
  menu: MenuItem[];
  requisitions: Requisition[];
  onAddOrder: (order: Order) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  onAddMenuItem: (item: MenuItem) => void;
  onRequestMaterial: (req: Requisition) => void;
}

export const KitchenManagement: React.FC<KitchenManagementProps> = ({
  guests,
  orders,
  menu,
  requisitions,
  onAddOrder,
  onUpdateOrderStatus,
  onAddMenuItem,
  onRequestMaterial,
}) => {
  const [activeTab, setActiveTab] = useState<'kds' | 'new_order' | 'menu_catalog' | 'requisitions'>('kds');
  const [kdsFilter, setKdsFilter] = useState<'All' | 'Pending' | 'Preparing' | 'Fulfilled'>('All');

  // New Order Form State
  const activeGuests = guests.filter((g) => g.status === 'Active');
  const [selectedGuestId, setSelectedGuestId] = useState<string>(activeGuests[0]?.id || '');
  const [cartItems, setCartItems] = useState<{ menuItem: MenuItem; quantity: number }[]>([]);

  // Menu Modal State
  const [isNewMenuModalOpen, setIsNewMenuModalOpen] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<MenuItem['category']>('Main Course');
  const [newItemPrice, setNewItemPrice] = useState(350);
  const [newItemImagePath, setNewItemImagePath] = useState('');

  // Requisition Form State
  const [isReqModalOpen, setIsReqModalOpen] = useState(false);
  const [reqItemName, setReqItemName] = useState('');
  const [reqQty, setReqQty] = useState(10);
  const [reqUnit, setReqUnit] = useState('kg');

  // Add Item to Order Cart
  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.menuItem.id === item.id);
      if (existing) {
        return prev.map((i) => (i.menuItem.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.menuItem.id === itemId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  // Submit Order
  const handleOrderSubmit = () => {
    if (!selectedGuestId || cartItems.length === 0) return;
    const guest = guests.find((g) => g.id === selectedGuestId);
    if (!guest) return;

    const orderItems: OrderItem[] = cartItems.map((ci) => ({
      menuItemId: ci.menuItem.id,
      name: ci.menuItem.name,
      quantity: ci.quantity,
      unitPrice: ci.menuItem.price,
    }));

    const totalAmount = orderItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);

    const newOrder: Order = {
      id: `ORD-${Math.floor(100 + Math.random() * 900)}`,
      guestId: guest.id,
      guestName: guest.guestName,
      roomNumber: guest.roomNumber,
      orderTime: 'Just now',
      status: 'Pending',
      items: orderItems,
      totalAmount,
    };

    onAddOrder(newOrder);
    setCartItems([]);
    setActiveTab('kds');
  };

  // Submit New Menu Item
  const handleCreateMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName) return;

    const item: MenuItem = {
      id: `m-${Date.now().toString().slice(-4)}`,
      name: newItemName,
      category: newItemCategory,
      price: Number(newItemPrice),
      available: true,
      imagePath: newItemImagePath,
    };

    onAddMenuItem(item);
    setIsNewMenuModalOpen(false);
    setNewItemName('');
    setNewItemImagePath('');
  };

  // Submit Requisition
  const handleReqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqItemName) return;

    const req: Requisition = {
      id: `REQ-${Math.floor(100 + Math.random() * 900)}`,
      itemName: reqItemName,
      requestedQty: reqQty,
      unit: reqUnit,
      requestedAt: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
      status: 'Pending',
      requestedBy: 'Kitchen Staff',
    };

    onRequestMaterial(req);
    setIsReqModalOpen(false);
    setReqItemName('');
  };

  const filteredOrders = orders.filter((o) => kdsFilter === 'All' || o.status === kdsFilter);

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-5 rounded-lg border border-gray-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            Kitchen Ticketing & Requisition POS
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Manage live kitchen display system (KDS), create room orders, manage menu items & raw material requisitions
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('new_order')}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-2xs transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create Resident Order</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('kds')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'kds'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <UtensilsCrossed className="w-4 h-4 inline mr-1.5" />
          KDS Ticket Queue ({orders.filter((o) => o.status !== 'Fulfilled').length} Active)
        </button>

        <button
          onClick={() => setActiveTab('new_order')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'new_order'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4 inline mr-1.5" />
          Create Order POS
        </button>

        <button
          onClick={() => setActiveTab('menu_catalog')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'menu_catalog'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <ChefHat className="w-4 h-4 inline mr-1.5" />
          Food Menu Catalog ({menu.length})
        </button>

        <button
          onClick={() => setActiveTab('requisitions')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'requisitions'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Boxes className="w-4 h-4 inline mr-1.5" />
          Raw Material Requisitions ({requisitions.length})
        </button>
      </div>

      {/* TAB 1: KDS TICKET QUEUE */}
      {activeTab === 'kds' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-200 text-xs">
            <span className="font-semibold text-slate-700">Filter Order Status:</span>
            <div className="flex items-center gap-1.5">
              {(['All', 'Pending', 'Preparing', 'Fulfilled'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setKdsFilter(status)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    kdsFilter === status
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOrders.map((ord) => (
              <div
                key={ord.id}
                className={`bg-white rounded-xl border shadow-xs p-4 flex flex-col justify-between ${
                  ord.status === 'Pending'
                    ? 'border-amber-300 border-t-4 border-t-amber-500'
                    : ord.status === 'Preparing'
                    ? 'border-blue-300 border-t-4 border-t-blue-500'
                    : 'border-slate-200 border-t-4 border-t-emerald-500'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
                    <div>
                      <span className="font-bold text-slate-900 text-sm">{ord.id}</span>
                      <p className="text-slate-500 text-[11px]">
                        Resident: <strong>{ord.guestName}</strong> ({ord.roomNumber})
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ord.status === 'Pending'
                          ? 'bg-amber-100 text-amber-800'
                          : ord.status === 'Preparing'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {ord.status}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs mb-4">
                    <p className="text-[11px] font-bold text-slate-500 uppercase">Ordered Items:</p>
                    <ul className="divide-y divide-slate-50">
                      {ord.items.map((item, idx) => (
                        <li key={idx} className="py-1 flex justify-between items-center text-slate-800">
                          <span>
                            <strong>x{item.quantity}</strong> {item.name}
                          </span>
                          <span className="text-slate-500 text-[11px]">₹{item.quantity * item.unitPrice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-bold text-slate-900 pt-2 border-t border-slate-100 mb-3">
                    <span>Ticket Amount:</span>
                    <span className="text-emerald-700">₹{ord.totalAmount}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {ord.status === 'Pending' && (
                      <button
                        onClick={() => onUpdateOrderStatus(ord.id, 'Preparing')}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2 rounded-lg transition-colors"
                      >
                        Start Preparing →
                      </button>
                    )}
                    {ord.status === 'Preparing' && (
                      <button
                        onClick={() => onUpdateOrderStatus(ord.id, 'Fulfilled')}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Order Ready</span>
                      </button>
                    )}
                    {ord.status === 'Fulfilled' && (
                      <span className="w-full text-center py-1.5 text-emerald-700 font-bold text-xs bg-emerald-50 rounded-lg border border-emerald-200">
                        ✓ Order Fulfilled
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CREATE ORDER POS */}
      {activeTab === 'new_order' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Catalog Items Selection */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Select Food Items from Menu</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {menu.map((item) => (
                <div
                  key={item.id}
                  className="border border-slate-200 rounded-xl p-3 flex items-center justify-between bg-slate-50/50 hover:bg-emerald-50/40 hover:border-emerald-300 transition-all"
                >
                  <div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-xs mt-1">{item.name}</h4>
                    <p className="font-semibold text-slate-700 text-xs mt-0.5">₹{item.price}</p>
                  </div>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg shadow-xs transition-colors"
                  >
                    + Add
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cart & Guest Selector */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-2">
                Order Summary Cart
              </h3>

              <div>
                <label className="block text-slate-700 font-semibold text-xs mb-1">
                  Select Active Resident *
                </label>
                {activeGuests.length > 0 ? (
                  <select
                    value={selectedGuestId}
                    onChange={(e) => setSelectedGuestId(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {activeGuests.map((g) => (
                      <option key={g.id} value={g.id}>
                        {g.guestName} ({g.roomNumber})
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="text-red-600 text-xs italic bg-red-50 p-2 rounded border border-red-200">
                    No active residents checked in! Please check in a resident first.
                  </div>
                )}
              </div>

              <div className="divide-y divide-slate-100 text-xs">
                {cartItems.length > 0 ? (
                  cartItems.map((ci) => (
                    <div key={ci.menuItem.id} className="py-2 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-slate-800">{ci.menuItem.name}</span>
                        <p className="text-slate-500 text-[11px]">
                          ₹{ci.menuItem.price} x {ci.quantity}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleUpdateCartQuantity(ci.menuItem.id, -1)}
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 flex items-center justify-center"
                        >
                          -
                        </button>
                        <span className="font-bold px-1 text-xs">{ci.quantity}</span>
                        <button
                          onClick={() => handleUpdateCartQuantity(ci.menuItem.id, 1)}
                          className="w-6 h-6 rounded bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="py-6 text-center text-slate-400 text-xs italic">
                    Cart is empty. Click + Add on menu items.
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-sm font-bold text-slate-900 border-t border-slate-100 pt-3 mb-3">
                <span>Total Amount:</span>
                <span className="text-emerald-700">
                  ₹
                  {cartItems.reduce(
                    (sum, i) => sum + i.menuItem.price * i.quantity,
                    0
                  )}
                </span>
              </div>

              <button
                disabled={cartItems.length === 0 || !selectedGuestId}
                onClick={handleOrderSubmit}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-xs py-2.5 rounded-lg transition-colors shadow-xs"
              >
                Dispatch Ticket to Kitchen KDS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MENU CATALOG */}
      {activeTab === 'menu_catalog' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-sm">Resort Food & Beverage Catalog</h3>
            <button
              onClick={() => setIsNewMenuModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add Menu Item
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            {menu.map((item) => (
              <div key={item.id} className="border border-slate-200 rounded-xl p-3 bg-slate-50/50">
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  {item.category}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">{item.name}</h4>
                <p className="font-bold text-emerald-700 text-sm mt-0.5">₹{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: RAW MATERIAL REQUISITIONS */}
      {activeTab === 'requisitions' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-sm">Kitchen Raw Material Requisitions Log</h3>
            <button
              onClick={() => setIsReqModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2 rounded-lg flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Request Material Stock
            </button>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left text-slate-700">
              <thead className="bg-slate-50 font-bold border-b border-slate-200 uppercase text-[11px]">
                <tr>
                  <th className="py-2.5 px-3">Req ID</th>
                  <th className="py-2.5 px-3">Material Name</th>
                  <th className="py-2.5 px-3">Requested Qty</th>
                  <th className="py-2.5 px-3">Requested At</th>
                  <th className="py-2.5 px-3">Requested By</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {requisitions.map((req) => (
                  <tr key={req.id}>
                    <td className="py-2.5 px-3 font-bold">{req.id}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{req.itemName}</td>
                    <td className="py-2.5 px-3">
                      {req.requestedQty} {req.unit}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500">{req.requestedAt}</td>
                    <td className="py-2.5 px-3">{req.requestedBy}</td>
                    <td className="py-2.5 px-3">
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-200">
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* NEW MENU ITEM MODAL */}
      {isNewMenuModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-800 text-sm">Add New Food Menu Item</h3>
              <button onClick={() => setIsNewMenuModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateMenuItem} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Tandoori Butter Roti"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Category</label>
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                >
                  <option value="Starters">Starters</option>
                  <option value="Main Course">Main Course</option>
                  <option value="Beverages">Beverages</option>
                  <option value="Farm Specials">Farm Specials</option>
                  <option value="Desserts">Desserts</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Price (₹) *</label>
                <input
                  type="number"
                  required
                  value={newItemPrice}
                  onChange={(e) => setNewItemPrice(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Item Image Upload / URL</label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <label className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-2 rounded-xl cursor-pointer flex items-center gap-1.5 shadow-2xs text-xs shrink-0 transition-all">
                      <Upload className="w-4 h-4" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setNewItemImagePath(reader.result as string);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>

                    <input
                      type="text"
                      value={newItemImagePath}
                      onChange={(e) => setNewItemImagePath(e.target.value)}
                      placeholder="Or enter image URL / asset path..."
                      className="flex-1 p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-mono text-[11px]"
                    />
                  </div>

                  {/* Image Preview Box */}
                  {newItemImagePath && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-300 bg-slate-50">
                      <img
                        src={newItemImagePath}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setNewItemImagePath('')}
                        className="absolute top-1 right-1 bg-slate-900/80 text-white p-0.5 rounded-full hover:bg-slate-900"
                        title="Remove Image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsNewMenuModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg"
                >
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MATERIAL REQUISITION MODAL */}
      {isReqModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-800 text-sm">Request Raw Material Stock</h3>
              <button onClick={() => setIsReqModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleReqSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Material Name *</label>
                <input
                  type="text"
                  required
                  value={reqItemName}
                  onChange={(e) => setReqItemName(e.target.value)}
                  placeholder="e.g. Milk or Wheat Flour"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Quantity</label>
                  <input
                    type="number"
                    value={reqQty}
                    onChange={(e) => setReqQty(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Unit</label>
                  <select
                    value={reqUnit}
                    onChange={(e) => setReqUnit(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                  >
                    <option value="kg">kg</option>
                    <option value="liters">liters</option>
                    <option value="pcs">pcs</option>
                    <option value="packets">packets</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsReqModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg"
                >
                  Submit Requisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
