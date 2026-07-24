import React, { useState } from 'react';
import {
  LayoutDashboard,
  User,
  CreditCard,
  ShoppingCart,
  Utensils,
  UtensilsCrossed,
  ClipboardList,
  Truck,
  CookingPot,
  UserCheck,
  Receipt,
  TrendingDown,
  Package,
  ShoppingBag,
  AreaChart,
  BarChart3,
  ScrollText,
  BookOpen,
  ShieldAlert,
  Sliders,
  Boxes,
  Layers,
  Link as LinkIcon,
  ShieldCheck,
  Lock,
  DollarSign,
  FileSpreadsheet,
  Activity,
  Send,
  AlertCircle,
  Wallet,
  ChevronDown,
  ChevronRight,
  LogOut,
  Users
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'guests'
  | 'kitchen'
  | 'inventory'
  | 'petty_cash'
  | 'staff'
  | 'analytics'
  | 'audit_logs'
  | 'menu_manager'
  | 'telegram';

interface NavigationProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  pendingOrdersCount: number;
  lowStockCount: number;
  pendingReqCount: number;
  isSidebarOpen: boolean;
  onCloseSidebar: () => void;
  onOpenTelegramModal: () => void;
  isIconOnly: boolean;
  onToggleIconOnly: () => void;
  activeRole?: string;
  onLogout?: () => void;
}

interface NavItem {
  id: TabType;
  label: string;
  icon: React.ElementType;
  badge?: string | null;
  badgeClass?: string;
  roles?: string[];
  subCategory?: string;
}

interface NavGroup {
  id: string;
  title: string;
  icon: React.ElementType;
  badge?: string | null;
  badgeClass?: string;
  roles?: string[];
  items: NavItem[];
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  pendingOrdersCount,
  lowStockCount,
  pendingReqCount,
  isSidebarOpen,
  onCloseSidebar,
  onOpenTelegramModal,
  isIconOnly,
  onToggleIconOnly,
  activeRole = 'Super Admin',
  onLogout,
}) => {
  // Collapsible Groups State
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    main_ops: true,
    kitchen_ops: true,
    inventory_ops: true,
    finance_ops: true,
    staff_ops: true,
    admin_control: true,
  });

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({ ...prev, [groupId]: !prev[groupId] }));
  };

  const isVisible = (allowedRoles?: string[]) => {
    if (!allowedRoles || allowedRoles.length === 0) return true;
    if (activeRole === 'Super Admin') return true;
    return allowedRoles.includes(activeRole);
  };

  // Nav Groups mapped directly to the user's provided menu HTML
  const navGroups: NavGroup[] = [
    {
      id: 'main_ops',
      title: 'Front Office & Guest Desk',
      icon: LayoutDashboard,
      roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard,
          roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
        },
        {
          id: 'guests',
          label: 'Guest Registration',
          icon: User,
          roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
        },
        {
          id: 'guests',
          label: 'Billing & Checkout',
          icon: CreditCard,
          roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
        },
      ],
    },
    {
      id: 'kitchen_ops',
      title: 'Kitchen & Dining Orders',
      icon: Utensils,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} new` : null,
      badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
      roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen', 'Staff'],
      items: [
        {
          id: 'kitchen',
          label: 'Take Food Order',
          icon: ShoppingCart,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen', 'Staff'],
        },
        {
          id: 'kitchen',
          label: 'Kitchen Orders',
          icon: Utensils,
          badge: pendingOrdersCount > 0 ? `${pendingOrdersCount}` : null,
          badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300',
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen', 'Staff'],
        },
        {
          id: 'kitchen',
          label: 'Staff Meals',
          icon: UtensilsCrossed,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen'],
        },
        {
          id: 'kitchen',
          label: 'Beta Recipe Builder',
          icon: CookingPot,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef'],
        },
      ],
    },
    {
      id: 'inventory_ops',
      title: 'Stock & Requisitions Log',
      icon: Package,
      badge: pendingReqCount > 0 ? `${pendingReqCount} reqs` : null,
      badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
      roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen'],
      items: [
        {
          id: 'inventory',
          label: 'Stock Requests',
          icon: ClipboardList,
          badge: pendingReqCount > 0 ? `${pendingReqCount}` : null,
          badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300',
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef', 'Staff Kitchen'],
        },
        {
          id: 'inventory',
          label: 'Fulfill Stock Req.',
          icon: Truck,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef'],
        },
        {
          id: 'inventory',
          label: 'Deficit Shortfalls Log',
          icon: TrendingDown,
          badge: lowStockCount > 0 ? `${lowStockCount} low` : null,
          badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300',
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef'],
        },
        {
          id: 'inventory',
          label: 'Stock Log',
          icon: Package,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef'],
        },
        {
          id: 'inventory',
          label: 'Kitchen Purchases',
          icon: ShoppingBag,
          roles: ['Super Admin', 'Admin', 'Manager', 'Chef'],
        },
      ],
    },
    {
      id: 'finance_ops',
      title: 'Expenses & Cash Drawer',
      icon: Wallet,
      roles: ['Super Admin', 'Admin', 'Manager'],
      items: [
        {
          id: 'petty_cash',
          label: 'Expenses',
          icon: Receipt,
          roles: ['Super Admin', 'Admin', 'Manager'],
        },
        {
          id: 'petty_cash',
          label: 'Cash Drawer',
          icon: Wallet,
          roles: ['Super Admin', 'Admin', 'Manager'],
        },
        {
          id: 'petty_cash',
          label: 'Misc Charges',
          icon: DollarSign,
          roles: ['Super Admin', 'Admin', 'Manager'],
        },
      ],
    },
    {
      id: 'staff_ops',
      title: 'Staff & Payroll Matrix',
      icon: UserCheck,
      roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
      items: [
        {
          id: 'staff',
          label: 'Attendance & Salaries',
          icon: UserCheck,
          roles: ['Super Admin', 'Admin', 'Manager', 'Staff'],
        },
      ],
    },
    {
      id: 'admin_control',
      title: 'Admin Control',
      icon: Sliders,
      roles: ['Super Admin', 'Admin'],
      items: [
        {
          id: 'analytics',
          label: 'Dashboard Analytics',
          icon: AreaChart,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'analytics',
          label: 'Purchase Analytics',
          icon: BarChart3,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Audit Logs',
          icon: ScrollText,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Past Receipts Log',
          icon: BookOpen,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Staff Activity Trail',
          icon: ShieldAlert,
          roles: ['Super Admin', 'Admin'],
        },

        // Edit Items Sub-category
        {
          id: 'menu_manager',
          label: 'Edit Food Menu',
          icon: Sliders,
          roles: ['Super Admin', 'Admin'],
          subCategory: 'Edit Items',
        },
        {
          id: 'inventory',
          label: 'Edit Kitchen Stock',
          icon: Boxes,
          roles: ['Super Admin', 'Admin'],
          subCategory: 'Edit Items',
        },
        {
          id: 'petty_cash',
          label: 'Edit Expense Items',
          icon: Layers,
          roles: ['Super Admin', 'Admin'],
          subCategory: 'Edit Items',
        },
        {
          id: 'menu_manager',
          label: 'Edit Main Menu',
          icon: LinkIcon,
          roles: ['Super Admin', 'Admin'],
          subCategory: 'Edit Items',
        },

        {
          id: 'staff',
          label: 'Staff & Permissions',
          icon: ShieldCheck,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Login Logs',
          icon: Lock,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Data Export Center',
          icon: FileSpreadsheet,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'System Health',
          icon: Activity,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'telegram',
          label: 'Telegram',
          icon: Send,
          roles: ['Super Admin', 'Admin'],
        },
        {
          id: 'audit_logs',
          label: 'Error Logs',
          icon: AlertCircle,
          roles: ['Super Admin', 'Admin'],
        },
      ],
    },
  ];

  const handleTabClick = (tabId: TabType) => {
    setActiveTab(tabId);
    if (window.innerWidth < 1024) {
      onCloseSidebar();
    }
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      if (confirm('Sign out of Artists Farm Jaipur Terminal?')) {
        window.location.reload();
      }
    }
  };

  const filteredGroups = navGroups
    .filter((group) => isVisible(group.roles))
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => isVisible(item.roles)),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isSidebarOpen && (
        <div
          onClick={onCloseSidebar}
          className="fixed inset-0 z-30 bg-gray-900/50 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="mainSidebarNavigationContainer"
        className={`fixed top-0 left-0 z-30 h-screen pt-16 transition-all duration-200 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 ${
          isIconOnly
            ? 'w-16 translate-x-0'
            : isSidebarOpen
            ? 'w-64 translate-x-0'
            : 'w-64 -translate-x-full lg:translate-x-0'
        }`}
        aria-label="Sidebar Navigation"
      >
        {/* ICON-ONLY MINI SIDEBAR MODE */}
        {isIconOnly ? (
          <div className="h-full py-3 flex flex-col justify-between items-center bg-white dark:bg-slate-800 overflow-y-auto">
            <div className="flex flex-col items-center w-full px-2">
              {filteredGroups.map((group, groupIdx) => (
                <div key={group.id} className="w-full flex flex-col items-center">
                  {groupIdx > 0 && (
                    <div className="w-8 border-t border-gray-200 dark:border-slate-700/80 my-2" />
                  )}
                  {group.items.map((item, i) => {
                    const ItemIcon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={`${item.id}-${i}`}
                        onClick={() => handleTabClick(item.id)}
                        title={item.label}
                        aria-label={item.label}
                        className={`relative w-10 h-10 my-1 flex items-center justify-center rounded-xl transition-all cursor-pointer group ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                        }`}
                      >
                        <ItemIcon className="w-5 h-5" />
                        {item.badge && (
                          <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-white dark:ring-slate-800" />
                        )}

                        {/* Floating Tooltip Label */}
                        <span className="absolute left-14 px-2.5 py-1 text-xs font-semibold text-white bg-gray-900 dark:bg-slate-900 rounded-md shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Bottom Actions in Icon-Only Mode */}
            <div className="flex flex-col items-center gap-2 w-full px-2 pb-3 pt-3 border-t border-gray-200 dark:border-slate-700">
              <button
                onClick={handleLogoutClick}
                title="Sign Out Terminal"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
              >
                <LogOut className="w-5 h-5" />
              </button>
              <button
                onClick={onToggleIconOnly}
                title="Expand Navigation Menu"
                className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          /* FULL EXPANDED SIDEBAR MODE */
          <div className="h-full px-3 py-4 overflow-y-auto bg-white dark:bg-slate-800 flex flex-col justify-between">
            <div className="space-y-1">
              {filteredGroups.map((group) => {
                const GroupIcon = group.icon;
                const isOpen = openGroups[group.id] ?? true;
                const isGroupActive = group.items.some((item) => item.id === activeTab);

                return (
                  <div key={group.id} className="mb-1">
                    {/* Collapsible Group Header */}
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      className={`w-full flex items-center justify-between p-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer group ${
                        isGroupActive
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-slate-700/50 font-bold'
                          : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <GroupIcon
                          className={`w-5 h-5 transition-colors ${
                            isGroupActive
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'
                          }`}
                        />
                        <span className="truncate">{group.title}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {group.badge && (
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${group.badgeClass}`}>
                            {group.badge}
                          </span>
                        )}
                        {isOpen ? (
                          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                        )}
                      </div>
                    </button>

                    {/* Submenu Items */}
                    {isOpen && (
                      <ul className="py-1 space-y-1 pl-3">
                        {group.items.map((item, idx) => {
                          const ItemIcon = item.icon;
                          const isActive = activeTab === item.id;
                          const showSubHeader =
                            item.subCategory &&
                            (idx === 0 || group.items[idx - 1]?.subCategory !== item.subCategory);

                          return (
                            <React.Fragment key={`${item.id}-${item.label}-${idx}`}>
                              {showSubHeader && (
                                <div className="pt-2 pb-1 pl-3 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1">
                                  <span>⚙ {item.subCategory}</span>
                                </div>
                              )}
                              <li>
                                <button
                                  onClick={() => handleTabClick(item.id)}
                                  className={`w-full flex items-center justify-between p-2 pl-3 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                                    item.subCategory ? 'ml-2 w-[calc(100%-8px)]' : ''
                                  } ${
                                    isActive
                                      ? 'bg-blue-600 text-white shadow-xs dark:bg-blue-600 dark:text-white'
                                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5 truncate">
                                    <ItemIcon
                                      className={`w-4 h-4 shrink-0 ${
                                        isActive ? 'text-white' : 'text-gray-400 dark:text-gray-400'
                                      }`}
                                    />
                                    <span className="truncate">{item.label}</span>
                                  </div>
                                  {item.badge && (
                                    <span
                                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full shrink-0 ${
                                        isActive
                                          ? 'bg-white/20 text-white'
                                          : item.badgeClass
                                      }`}
                                    >
                                      {item.badge}
                                    </span>
                                  )}
                                </button>
                              </li>
                            </React.Fragment>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Sign Out Terminal Action (HTML Match) */}
            <div className="pt-4 mt-auto border-t border-gray-200 dark:border-slate-700">
              <button
                onClick={handleLogoutClick}
                className="w-full flex items-center gap-3 p-2.5 text-xs font-bold rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900/50 transition-all cursor-pointer shadow-2xs"
                style={{ color: '#ff5252' }}
              >
                <LogOut className="w-4 h-4 text-red-500" />
                <span>Sign Out Terminal</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};



