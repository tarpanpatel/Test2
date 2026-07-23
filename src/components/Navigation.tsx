import React from 'react';
import {
  LayoutDashboard,
  Users,
  UtensilsCrossed,
  Boxes,
  Wallet,
  UserCheck,
  BarChart3,
  ScrollText,
  Grid,
  Bot,
  Send,
  HelpCircle,
  LogOut,
  ChevronRight,
  ShieldCheck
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
  | 'menu_manager';

interface NavigationProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  pendingOrdersCount: number;
  lowStockCount: number;
  pendingReqCount: number;
  isSidebarOpen: boolean;
  onCloseSidebar: () => void;
  onOpenTelegramModal: () => void;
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
}) => {
  const primaryTabs = [
    {
      id: 'dashboard' as TabType,
      label: 'Overview Dashboard',
      category: 'OPERATIONAL MODULES',
      icon: LayoutDashboard,
      badge: lowStockCount > 0 ? `${lowStockCount} alert` : null,
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      id: 'guests' as TabType,
      label: 'Residents & Billing',
      category: 'OPERATIONAL MODULES',
      icon: Users,
    },
    {
      id: 'kitchen' as TabType,
      label: 'Kitchen Display & KOT',
      category: 'OPERATIONAL MODULES',
      icon: UtensilsCrossed,
      badge: pendingOrdersCount > 0 ? `${pendingOrdersCount} new` : null,
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    {
      id: 'inventory' as TabType,
      label: 'Inventory Warehouse',
      category: 'OPERATIONAL MODULES',
      icon: Boxes,
      badge: pendingReqCount > 0 ? `${pendingReqCount} reqs` : null,
      badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
    },
  ];

  const secondaryTabs = [
    {
      id: 'petty_cash' as TabType,
      label: 'Petty Cash & Expenses',
      category: 'ADMINISTRATION & FINANCE',
      icon: Wallet,
    },
    {
      id: 'staff' as TabType,
      label: 'Staff & Attendance Matrix',
      category: 'ADMINISTRATION & FINANCE',
      icon: UserCheck,
    },
    {
      id: 'analytics' as TabType,
      label: 'Executive Analytics',
      category: 'ADMINISTRATION & FINANCE',
      icon: BarChart3,
    },
    {
      id: 'audit_logs' as TabType,
      label: 'System Audit Trail',
      category: 'ADMINISTRATION & FINANCE',
      icon: ScrollText,
    },
    {
      id: 'menu_manager' as TabType,
      label: 'Menu & RBAC Manager',
      category: 'ADMINISTRATION & FINANCE',
      icon: Grid,
    },
  ];

  const handleTabClick = (tabId: TabType) => {
    setActiveTab(tabId);
    if (window.innerWidth < 1024) {
      onCloseSidebar();
    }
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isSidebarOpen && (
        <div
          onClick={onCloseSidebar}
          className="fixed inset-0 z-30 bg-gray-900/50 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Flowbite Style Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 z-30 w-64 h-screen pt-16 transition-transform duration-200 bg-white border-r border-gray-200 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Sidebar Navigation"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-white flex flex-col justify-between">
          <div className="space-y-6">
            {/* Group 1: Primary Operational Modules */}
            <div>
              <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Operational Modules
              </span>
              <ul className="space-y-1 font-medium">
                {primaryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <li key={tab.id}>
                      <button
                        onClick={() => handleTabClick(tab.id)}
                        className={`w-full flex items-center justify-between p-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                          <span>{tab.label}</span>
                        </div>
                        {tab.badge && (
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${tab.badgeClass}`}>
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Group 2: Administration & Finance */}
            <div className="pt-2 border-t border-gray-100">
              <span className="px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Administration & Finance
              </span>
              <ul className="space-y-1 font-medium">
                {secondaryTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <li key={tab.id}>
                      <button
                        onClick={() => handleTabClick(tab.id)}
                        className={`w-full flex items-center justify-between p-2.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-2xs'
                            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                          <span>{tab.label}</span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Bottom Sidebar Status Card */}
          <div className="pt-4 border-t border-gray-200 space-y-2">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-gray-800 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-sky-600" /> Telegram Webhook
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-[10px] text-gray-500 leading-tight">
                Listening on <code className="text-gray-700 font-mono">webhook_handler.php</code>
              </p>
              <button
                onClick={onOpenTelegramModal}
                className="w-full text-center text-[10px] font-bold text-sky-700 bg-sky-100 hover:bg-sky-200 py-1.5 px-2 rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <Send className="w-3 h-3" />
                <span>Configure Bot Templates</span>
              </button>
            </div>

            <div className="text-[10px] text-gray-400 font-mono text-center flex items-center justify-between px-1">
              <span>Artists' Farm Jaipur</span>
              <span className="text-emerald-600 font-bold">v2.40 Live</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};


