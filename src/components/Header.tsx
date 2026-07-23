import React, { useState } from 'react';
import { Building2, ShieldCheck, UserCheck, Clock, AlertTriangle, Send, Search, Menu, X, Bell, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  activeRole: string;
  setActiveRole: (role: string) => void;
  stockAlertsCount: number;
  onOpenTelegramModal: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeRole,
  setActiveRole,
  stockAlertsCount,
  onOpenTelegramModal,
  isSidebarOpen,
  onToggleSidebar,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const currentTime = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 shadow-2xs h-16">
      <div className="px-3 py-2.5 lg:px-5 lg:pl-3 flex items-center justify-between h-full">
        {/* Left Section: Sidebar Toggle + Brand Logo + Search */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
            className="p-2 text-gray-600 rounded-lg hover:text-gray-900 hover:bg-gray-100 focus:ring-2 focus:ring-gray-200 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-700 flex items-center justify-center text-white shadow-xs font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="hidden sm:block">
              <span className="self-center text-base font-extrabold whitespace-nowrap text-gray-900 tracking-tight flex items-center gap-1.5">
                ARTISTS' FARM
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-blue-200">
                  JAIPUR POS
                </span>
              </span>
            </div>
          </div>

          {/* Flowbite Quick Search Input */}
          <div className="hidden md:block pl-4 border-l border-gray-200 ml-2">
            <div className="relative w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Quick search system..."
                className="bg-gray-50 border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-9 p-2 transition-all"
              />
            </div>
          </div>
        </div>

        {/* Right Section: Telegram Alerts + Role Selector + Profile */}
        <div className="flex items-center gap-2.5">
          {/* Telegram Webhook Quick Button */}
          <button
            onClick={onOpenTelegramModal}
            className="flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-lg border border-sky-200 transition-all active:scale-95 cursor-pointer shadow-2xs"
          >
            <div className="relative">
              <Send className="w-3.5 h-3.5 text-sky-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
            </div>
            <span className="hidden sm:inline">Telegram Alerts</span>
          </button>

          {/* Stock Alerts Warning Pill */}
          {stockAlertsCount > 0 && (
            <div className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-2.5 py-1.5 rounded-lg">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              <span>{stockAlertsCount} Alerts</span>
            </div>
          )}

          {/* Time Display */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-gray-500 bg-gray-100 px-2.5 py-1.5 rounded-lg font-mono">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>{currentTime}</span>
          </div>

          {/* Dark Mode Toggle Button */}
          <button
            onClick={onToggleDarkMode}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Dark Mode"
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          {/* Active Role Switcher */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-gray-200">
            <select
              value={activeRole}
              onChange={(e) => setActiveRole(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-blue-800 text-xs font-bold rounded-lg px-2.5 py-1.5 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
            >
              <option value="Super Admin">Super Admin</option>
              <option value="Manager">Manager</option>
              <option value="Chef">Chef</option>
              <option value="Front Desk">Front Desk</option>
            </select>
          </div>

          {/* Flowbite User Profile Badge */}
          <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
            <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold text-xs ring-2 ring-blue-200">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="hidden md:block text-left leading-tight">
              <span className="block text-xs font-extrabold text-gray-900">System Admin</span>
              <span className="block text-[10px] text-blue-600 font-bold">Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};


