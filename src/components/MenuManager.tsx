import React, { useState } from 'react';
import {
  Utensils,
  Navigation as NavIcon,
  Plus,
  Edit2,
  Trash2,
  Search,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Check,
  X,
  ShieldCheck,
  CheckSquare,
  Square,
  Sparkles,
  DollarSign,
  Tag,
  Grid,
  ListFilter,
  Image as ImageIcon,
  Upload,
  LayoutDashboard,
  Users,
  UtensilsCrossed,
  Boxes,
  Wallet,
  UserCheck,
  BarChart3,
  ScrollText,
  Settings,
  Bot
} from 'lucide-react';
import { MenuItem, NavMenuItem } from '../types';

interface MenuManagerProps {
  foodMenu: MenuItem[];
  onAddFoodItem: (newItem: MenuItem) => void;
  onUpdateFoodItem: (id: string, updated: Partial<MenuItem>) => void;
  onDeleteFoodItem: (id: string) => void;
  navItems: NavMenuItem[];
  onUpdateNavItems: (items: NavMenuItem[]) => void;
  activeRole: string;
}

const AVAILABLE_ICONS = [
  { name: 'LayoutDashboard', icon: LayoutDashboard },
  { name: 'Users', icon: Users },
  { name: 'UtensilsCrossed', icon: UtensilsCrossed },
  { name: 'Boxes', icon: Boxes },
  { name: 'Wallet', icon: Wallet },
  { name: 'UserCheck', icon: UserCheck },
  { name: 'BarChart3', icon: BarChart3 },
  { name: 'ScrollText', icon: ScrollText },
  { name: 'Settings', icon: Settings },
  { name: 'Bot', icon: Bot },
  { name: 'Utensils', icon: Utensils },
  { name: 'NavIcon', icon: NavIcon },
];

const ROLES_LIST = ['Super Admin', 'Manager', 'Chef', 'Staff', 'Housekeeping'];

export const MenuManager: React.FC<MenuManagerProps> = ({
  foodMenu,
  onAddFoodItem,
  onUpdateFoodItem,
  onDeleteFoodItem,
  navItems,
  onUpdateNavItems,
  activeRole,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'food_menu' | 'nav_menu'>('food_menu');

  // Food Menu state
  const [foodSearch, setFoodSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAddFoodModalOpen, setIsAddFoodModalOpen] = useState(false);
  const [editingFoodItem, setEditingFoodItem] = useState<MenuItem | null>(null);

  // New/Edit Food Form State
  const [foodForm, setFoodForm] = useState<{
    name: string;
    category: string;
    price: number;
    available: boolean;
    imagePath: string;
  }>({
    name: '',
    category: 'Starters',
    price: 150,
    available: true,
    imagePath: '',
  });

  // Nav Menu state
  const [editingNavItemId, setEditingNavItemId] = useState<string | null>(null);
  const [iconPickerTargetId, setIconPickerTargetId] = useState<string | null>(null);

  const foodCategories = [
    'All',
    'Starters',
    'Chinese',
    'Pizza & Sandwich',
    'Main Course',
    'Rice & Roti',
    'Breakfast',
    'Raita & Salad',
    'Beverages',
  ];

  const filteredFoodItems = foodMenu.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(foodSearch.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  // Food Handlers
  const handleOpenAddFood = () => {
    setEditingFoodItem(null);
    setFoodForm({
      name: '',
      category: 'Starters',
      price: 150,
      available: true,
      imagePath: '',
    });
    setIsAddFoodModalOpen(true);
  };

  const handleOpenEditFood = (item: MenuItem) => {
    setEditingFoodItem(item);
    setFoodForm({
      name: item.name,
      category: item.category,
      price: item.price,
      available: item.available,
      imagePath: item.imagePath || '',
    });
    setIsAddFoodModalOpen(true);
  };

  const handleSaveFoodItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodForm.name.trim()) return;

    if (editingFoodItem) {
      onUpdateFoodItem(editingFoodItem.id, {
        name: foodForm.name,
        category: foodForm.category,
        price: Number(foodForm.price),
        available: foodForm.available,
        imagePath: foodForm.imagePath,
      });
    } else {
      const newId = `m-${Date.now().toString().slice(-4)}`;
      onAddFoodItem({
        id: newId,
        name: foodForm.name,
        category: foodForm.category,
        price: Number(foodForm.price),
        available: foodForm.available,
        imagePath: foodForm.imagePath,
      });
    }
    setIsAddFoodModalOpen(false);
  };

  // Navigation Menu Handlers
  const handleToggleNavVisibility = (id: string) => {
    const updated = navItems.map((item) =>
      item.id === id ? { ...item, isVisible: !item.isVisible } : item
    );
    onUpdateNavItems(updated);
  };

  const handleMoveNavItem = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= navItems.length) return;

    const copy = [...navItems];
    const temp = copy[index];
    copy[index] = copy[targetIndex];
    copy[targetIndex] = temp;

    // re-index order
    const reordered = copy.map((item, idx) => ({ ...item, order: idx + 1 }));
    onUpdateNavItems(reordered);
  };

  const handleToggleRolePermission = (navId: string, roleName: string) => {
    const updated = navItems.map((item) => {
      if (item.id !== navId) return item;
      const hasRole = item.roles.includes(roleName);
      const newRoles = hasRole
        ? item.roles.filter((r) => r !== roleName)
        : [...item.roles, roleName];
      return { ...item, roles: newRoles };
    });
    onUpdateNavItems(updated);
  };

  const handleSelectIcon = (navId: string, iconName: string) => {
    const updated = navItems.map((item) =>
      item.id === navId ? { ...item, iconName } : item
    );
    onUpdateNavItems(updated);
    setIconPickerTargetId(null);
  };

  return (
    <div className="space-y-5">
      {/* Flowbite Header Banner */}
      <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 text-emerald-800 rounded-lg border border-emerald-200">
              <Grid className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">System Menu Manager</h2>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Configure system navigation sidebar RBAC rules & manage resort kitchen food catalog
          </p>
        </div>

        {/* Sub-tab Navigation Switcher */}
        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg border border-gray-200 w-full sm:w-auto">
          <button
            onClick={() => setActiveSubTab('food_menu')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
              activeSubTab === 'food_menu'
                ? 'bg-blue-700 text-white shadow-2xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>Food Catalog ({foodMenu.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('nav_menu')}
            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded-md transition-all cursor-pointer ${
              activeSubTab === 'nav_menu'
                ? 'bg-blue-700 text-white shadow-2xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <NavIcon className="w-4 h-4" />
            <span>Navigation Sidebar RBAC</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: FOOD MENU MANAGER */}
      {activeSubTab === 'food_menu' && (
        <div className="space-y-4">
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={foodSearch}
                  onChange={(e) => setFoodSearch(e.target.value)}
                  placeholder="Search food items..."
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-9 p-2"
                />
              </div>

              {/* Category Dropdown */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2 font-semibold"
              >
                {foodCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleOpenAddFood}
              className="w-full md:w-auto text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-bold text-xs px-4 py-2 rounded-lg flex items-center justify-center gap-2 shadow-2xs transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Food Menu Item</span>
            </button>
          </div>

          {/* Food Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredFoodItems.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-lg border p-4 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between ${
                  item.available ? 'border-gray-200' : 'border-red-200 bg-red-50/20'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                      {item.category}
                    </span>
                    <button
                      onClick={() => onUpdateFoodItem(item.id, { available: !item.available })}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition-all cursor-pointer ${
                        item.available
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300 hover:bg-emerald-200'
                          : 'bg-red-100 text-red-800 border-red-300 hover:bg-red-200'
                      }`}
                    >
                      {item.available ? 'Available' : 'Out of Stock'}
                    </button>
                  </div>

                  {/* Food Item Image Preview / Quick Upload */}
                  <div className="relative group rounded-lg overflow-hidden bg-gray-50 border border-gray-200 h-28 flex items-center justify-center">
                    {item.imagePath ? (
                      <img
                        src={item.imagePath}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Hide broken image link
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-1 text-gray-400 p-2">
                        <ImageIcon className="w-6 h-6" />
                        <span className="text-[10px] font-medium">No Image Uploaded</span>
                      </div>
                    )}
                    
                    {/* Quick Image Upload Overlay Button */}
                    <label
                      className="absolute inset-0 bg-slate-900/60 text-white flex items-center justify-center gap-1 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer backdrop-blur-2xs"
                      title="Upload Image for this item"
                    >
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
                              onUpdateFoodItem(item.id, { imagePath: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                    <p className="text-emerald-700 font-extrabold text-sm mt-0.5">₹{item.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-3 text-xs">
                  <span className="text-[10px] font-mono text-gray-400">ID: {item.id}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditFood(item)}
                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
                      title="Edit Item"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteFoodItem(item.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors cursor-pointer"
                      title="Delete Item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: NAVIGATION SIDEBAR & RBAC MANAGER */}
      {activeSubTab === 'nav_menu' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Dynamic Navigation Menu Hierarchy & Access Control
              </h3>
              <p className="text-xs text-slate-500">
                Reorder tabs, set visibility & assign role-based permissions (RBAC)
              </p>
            </div>
            <span className="text-[11px] font-bold bg-slate-100 px-2.5 py-1 rounded-lg text-slate-600">
              Active User Role: <strong className="text-emerald-700">{activeRole}</strong>
            </span>
          </div>

          <div className="space-y-2.5">
            {navItems.map((nav, index) => {
              const FoundIconObj = AVAILABLE_ICONS.find((i) => i.name === nav.iconName);
              const DisplayIcon = FoundIconObj ? FoundIconObj.icon : NavIcon;

              return (
                <div
                  key={nav.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 ${
                    nav.isVisible ? 'bg-slate-50/80 border-slate-200' : 'bg-slate-100/50 border-slate-200 opacity-60'
                  }`}
                >
                  {/* Left info */}
                  <div className="flex items-center gap-3 w-full lg:w-auto">
                    {/* Order controls */}
                    <div className="flex flex-col gap-0.5">
                      <button
                        disabled={index === 0}
                        onClick={() => handleMoveNavItem(index, 'up')}
                        className="p-1 rounded bg-white hover:bg-slate-200 text-slate-600 disabled:opacity-30 border border-slate-200"
                      >
                        <MoveUp className="w-3 h-3" />
                      </button>
                      <button
                        disabled={index === navItems.length - 1}
                        onClick={() => handleMoveNavItem(index, 'down')}
                        className="p-1 rounded bg-white hover:bg-slate-200 text-slate-600 disabled:opacity-30 border border-slate-200"
                      >
                        <MoveDown className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Icon selector button */}
                    <button
                      onClick={() => setIconPickerTargetId(nav.id)}
                      className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:border-emerald-500 hover:text-emerald-600 transition-all shadow-2xs relative group"
                      title="Change Icon"
                    >
                      <DisplayIcon className="w-5 h-5" />
                      <span className="absolute -top-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Edit2 className="w-2.5 h-2.5" />
                      </span>
                    </button>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{nav.title}</span>
                        <span className="text-[10px] font-mono bg-slate-200 px-1.5 py-0.2 rounded text-slate-600">
                          {nav.tabKey}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Order Sequence: #{nav.order}
                      </span>
                    </div>
                  </div>

                  {/* Middle RBAC Role Checkboxes */}
                  <div className="space-y-1 w-full lg:w-auto">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                      Permitted User Roles:
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {ROLES_LIST.map((role) => {
                        const isAllowed = nav.roles.includes(role);
                        return (
                          <button
                            key={role}
                            onClick={() => handleToggleRolePermission(nav.id, role)}
                            className={`text-[11px] font-bold px-2 py-1 rounded-lg border flex items-center gap-1 transition-all ${
                              isAllowed
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'
                            }`}
                          >
                            {isAllowed ? <CheckSquare className="w-3.5 h-3.5 text-emerald-600" /> : <Square className="w-3.5 h-3.5 text-slate-300" />}
                            <span>{role}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleToggleNavVisibility(nav.id)}
                      className={`text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all ${
                        nav.isVisible
                          ? 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100'
                          : 'bg-slate-200 text-slate-600 border-slate-300 hover:bg-slate-300'
                      }`}
                    >
                      {nav.isVisible ? <Eye className="w-4 h-4 text-sky-600" /> : <EyeOff className="w-4 h-4 text-slate-500" />}
                      <span>{nav.isVisible ? 'Visible' : 'Hidden'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ICON PICKER MODAL */}
      {iconPickerTargetId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="font-bold text-slate-900 text-sm">Select Navigation Icon</h3>
              <button
                onClick={() => setIconPickerTargetId(null)}
                className="w-7 h-7 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 p-2 bg-slate-50 rounded-xl">
              {AVAILABLE_ICONS.map((item) => {
                const IconComp = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleSelectIcon(iconPickerTargetId, item.name)}
                    className="p-3 bg-white border border-slate-200 hover:border-emerald-500 hover:text-emerald-600 rounded-xl flex flex-col items-center gap-1 transition-all active:scale-95"
                  >
                    <IconComp className="w-6 h-6" />
                    <span className="text-[9px] font-bold text-slate-500 truncate w-full text-center">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ADD/EDIT FOOD ITEM MODAL */}
      {isAddFoodModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">
                {editingFoodItem ? 'Edit Food Menu Item' : 'Add New Food Menu Item'}
              </h3>
              <button
                onClick={() => setIsAddFoodModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFoodItem} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Item Title / Name</label>
                <input
                  type="text"
                  required
                  value={foodForm.name}
                  onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })}
                  placeholder="e.g. Paneer Butter Masala"
                  className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select
                    value={foodForm.category}
                    onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-semibold focus:outline-hidden"
                  >
                    {foodCategories.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={foodForm.price}
                    onChange={(e) => setFoodForm({ ...foodForm, price: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Item Image Upload / URL</label>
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
                              setFoodForm({ ...foodForm, imagePath: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>

                    <input
                      type="text"
                      value={foodForm.imagePath}
                      onChange={(e) => setFoodForm({ ...foodForm, imagePath: e.target.value })}
                      placeholder="Or enter image URL / asset path..."
                      className="flex-1 p-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden font-mono text-[11px]"
                    />
                  </div>

                  {/* Image Preview Box */}
                  {foodForm.imagePath && (
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-300 bg-slate-50">
                      <img
                        src={foodForm.imagePath}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setFoodForm({ ...foodForm, imagePath: '' })}
                        className="absolute top-1 right-1 bg-slate-900/80 text-white p-0.5 rounded-full hover:bg-slate-900"
                        title="Remove Image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={foodForm.available}
                  onChange={(e) => setFoodForm({ ...foodForm, available: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span className="font-bold text-slate-800">Item Currently Available in Kitchen</span>
              </label>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddFoodModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm"
                >
                  {editingFoodItem ? 'Save Changes' : 'Create Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
