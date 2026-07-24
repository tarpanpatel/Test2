import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { OperationalDashboard } from './components/OperationalDashboard';
import { GuestManagement } from './components/GuestManagement';
import { KitchenManagement } from './components/KitchenManagement';
import { InventoryManagement } from './components/InventoryManagement';
import { PettyCashManagement } from './components/PettyCashManagement';
import { StaffManagement } from './components/StaffManagement';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { AuditLogsView } from './components/AuditLogsView';
import { MenuManager } from './components/MenuManager';
import { TelegramNotificationModal } from './components/TelegramNotificationModal';

import {
  INITIAL_GUESTS,
  INITIAL_RECEIPTS,
  INITIAL_MENU,
  INITIAL_ORDERS,
  INITIAL_INVENTORY,
  INITIAL_REQUISITIONS,
  INITIAL_PETTY_CASH,
  INITIAL_STAFF,
  INITIAL_ATTENDANCE,
  INITIAL_AUDIT_LOGS,
} from './data/initialData';

import {
  Guest,
  BillingReceipt,
  MenuItem,
  Order,
  InventoryItem,
  Requisition,
  PettyCashEntry,
  StaffMember,
  AttendanceRecord,
  AuditLog,
  TelegramConfig,
  TelegramDispatchLog,
  NavMenuItem,
} from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [activeRole, setActiveRole] = useState('Super Admin');

  // Telegram Notifications State
  const [isTelegramModalOpen, setIsTelegramModalOpen] = useState(false);
  const [telegramConfig, setTelegramConfig] = useState<TelegramConfig>({
    botToken: 'bot784918294:AAHx9_example_token',
    chatId: '-100249821849',
    botUsername: 'ArtistsFarmBot',
    enabledEvents: {
      kotOrders: true,
      guestCheckout: true,
      materialRequisitions: true,
      lowStockAlerts: true,
      pettyCashExpenses: true,
    },
  });

  const [telegramLogs, setTelegramLogs] = useState<TelegramDispatchLog[]>([
    {
      id: 'tg-1',
      timestamp: '2026-07-24 00:32:51',
      eventType: 'KOT Order',
      message: '🛎️ New KOT Ticket #40 created for Resident Group 10 (Villa 101). Total: ₹189.00',
      status: 'Delivered',
    },
    {
      id: 'tg-2',
      timestamp: '2026-07-21 22:52:15',
      eventType: 'Low Stock',
      message: '⚠️ Low Stock Alert: Amul Butter (600 Gms remaining, Threshold: 1000 Gms)',
      status: 'Delivered',
    },
  ]);

  // Navigation Items State
  const [navItems, setNavItems] = useState<NavMenuItem[]>([
    { id: 'nav-1', title: 'Operational Environment', tabKey: 'dashboard', iconName: 'LayoutDashboard', order: 1, roles: ['Super Admin', 'Manager', 'Chef', 'Staff'], isVisible: true },
    { id: 'nav-2', title: 'Residents & Billing', tabKey: 'guests', iconName: 'Users', order: 2, roles: ['Super Admin', 'Manager', 'Staff'], isVisible: true },
    { id: 'nav-3', title: 'Kitchen & Tickets', tabKey: 'kitchen', iconName: 'UtensilsCrossed', order: 3, roles: ['Super Admin', 'Manager', 'Chef', 'Staff'], isVisible: true },
    { id: 'nav-4', title: 'Inventory Catalog', tabKey: 'inventory', iconName: 'Boxes', order: 4, roles: ['Super Admin', 'Manager', 'Chef'], isVisible: true },
    { id: 'nav-5', title: 'Petty Cash & Expenses', tabKey: 'petty_cash', iconName: 'Wallet', order: 5, roles: ['Super Admin', 'Manager'], isVisible: true },
    { id: 'nav-6', title: 'Staff & Attendance', tabKey: 'staff', iconName: 'UserCheck', order: 6, roles: ['Super Admin', 'Manager'], isVisible: true },
    { id: 'nav-7', title: 'Analytics Matrix', tabKey: 'analytics', iconName: 'BarChart3', order: 7, roles: ['Super Admin', 'Manager'], isVisible: true },
    { id: 'nav-8', title: 'System Audit Logs', tabKey: 'audit_logs', iconName: 'ScrollText', order: 8, roles: ['Super Admin'], isVisible: true },
    { id: 'nav-9', title: 'Menu & RBAC Manager', tabKey: 'menu_manager', iconName: 'Grid', order: 9, roles: ['Super Admin', 'Manager'], isVisible: true },
  ]);

  // Application Data States
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isIconOnly, setIsIconOnly] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  const [guests, setGuests] = useState<Guest[]>(INITIAL_GUESTS);
  const [receipts, setReceipts] = useState<BillingReceipt[]>(INITIAL_RECEIPTS);
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [requisitions, setRequisitions] = useState<Requisition[]>(INITIAL_REQUISITIONS);
  const [pettyCash, setPettyCash] = useState<PettyCashEntry[]>(INITIAL_PETTY_CASH);
  const [staff, setStaff] = useState<StaffMember[]>(INITIAL_STAFF);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  // Helper to dispatch Telegram Notifications
  const dispatchTelegramAlert = (eventType: string, message: string) => {
    const newLog: TelegramDispatchLog = {
      id: `tg-${Date.now().toString().slice(-4)}`,
      timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`,
      eventType,
      message,
      status: 'Delivered',
    };
    setTelegramLogs((prev) => [newLog, ...prev]);
  };

  // Helper to add audit logs
  const logAudit = (actionText: string) => {
    const newLog: AuditLog = {
      id: `aud-${Date.now().toString().slice(-4)}`,
      timestamp: `${new Date().toISOString().split('T')[0]} ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`,
      user: activeRole,
      action: actionText,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Handlers
  const handleAddGuest = (newGuest: Guest) => {
    setGuests((prev) => [newGuest, ...prev]);
    logAudit(`Registered new resident check-in: ${newGuest.guestName} (${newGuest.roomNumber})`);
  };

  const handleCheckoutGuest = (receipt: BillingReceipt) => {
    setReceipts((prev) => [receipt, ...prev]);
    setGuests((prev) =>
      prev.map((g) =>
        g.id === receipt.guestId
          ? { ...g, status: 'CheckedOut', checkoutDate: receipt.checkoutDate }
          : g
      )
    );
    const msg = `🧾 Resident Settlement Completed: ${receipt.guestName} (${receipt.roomNumber}) settled ₹${receipt.grandTotal} via ${receipt.paymentMethod || 'Cash'}`;
    logAudit(`Settled billing receipt ${receipt.id} (₹${receipt.grandTotal}) for ${receipt.guestName}`);
    if (telegramConfig.enabledEvents.guestCheckout) {
      dispatchTelegramAlert('Checkout', msg);
    }
  };

  const handleAddOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    const msg = `🛎️ New Kitchen Ticket ${newOrder.id} for ${newOrder.guestName} (${newOrder.roomNumber}) - Total: ₹${newOrder.totalAmount}`;
    logAudit(`Created kitchen ticket ${newOrder.id} for resident ${newOrder.guestName} (₹${newOrder.totalAmount})`);
    if (telegramConfig.enabledEvents.kotOrders) {
      dispatchTelegramAlert('KOT Order', msg);
    }
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    logAudit(`Updated kitchen ticket ${orderId} status to ${status}`);
  };

  const handleAddMenuItem = (item: MenuItem) => {
    setMenu((prev) => [...prev, item]);
    logAudit(`Added new food menu catalog item: ${item.name} (₹${item.price})`);
  };

  const handleUpdateMenuItem = (id: string, updated: Partial<MenuItem>) => {
    setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, ...updated } : m)));
    logAudit(`Updated food menu item ${id}`);
  };

  const handleDeleteMenuItem = (id: string) => {
    setMenu((prev) => prev.filter((m) => m.id !== id));
    logAudit(`Deleted food menu item ${id}`);
  };

  const handleUpdateNavItems = (items: NavMenuItem[]) => {
    setNavItems(items);
    logAudit(`Updated system navigation menu configuration & RBAC rules`);
  };

  const handleRequestMaterial = (req: Requisition) => {
    setRequisitions((prev) => [req, ...prev]);
    const msg = `📦 Material Requisition ${req.id}: ${req.requestedQty} ${req.unit} of ${req.itemName} requested by ${req.requestedBy || activeRole}`;
    logAudit(`Created material requisition ${req.id} for ${req.requestedQty} ${req.unit} of ${req.itemName}`);
    if (telegramConfig.enabledEvents.materialRequisitions) {
      dispatchTelegramAlert('Requisition', msg);
    }
  };

  const handleUpdateStock = (itemId: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, currentStock: newStock } : i))
    );
    const item = inventory.find((i) => i.id === itemId);
    logAudit(`Adjusted inventory stock for ${item?.name || itemId} to ${newStock} ${item?.unit}`);

    if (item && newStock <= item.minThreshold && telegramConfig.enabledEvents.lowStockAlerts) {
      dispatchTelegramAlert('Low Stock', `⚠️ Low Stock Warning: ${item.name} dropped to ${newStock} ${item.unit} (Threshold: ${item.minThreshold})`);
    }
  };

  const handleAddInventoryItem = (item: InventoryItem) => {
    setInventory((prev) => [...prev, item]);
    logAudit(`Added new inventory catalog item: ${item.name}`);
  };

  const handleUpdateInventoryItemImage = (itemId: string, imagePath: string) => {
    setInventory((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, imagePath } : i))
    );
    logAudit(`Updated image for inventory catalog item ${itemId}`);
  };

  const handleAddPettyCash = (entry: PettyCashEntry) => {
    setPettyCash((prev) => [entry, ...prev]);
    logAudit(`Recorded petty cash ${entry.type}: ₹${entry.amount} - ${entry.description}`);
    if (telegramConfig.enabledEvents.pettyCashExpenses) {
      dispatchTelegramAlert('Petty Cash', `💰 Petty Cash ${entry.type}: ₹${entry.amount} for ${entry.description} (Vendor: ${entry.vendor})`);
    }
  };

  const handleSendTestNotification = () => {
    dispatchTelegramAlert('Test Dispatch', '✅ Telegram Bot Webhook Test Dispatch from Artists Farm Resort POS System');
  };

  const handleAddStaff = (member: StaffMember) => {
    setStaff((prev) => [...prev, member]);
    logAudit(`Added new staff member: ${member.name} (${member.role})`);
  };

  const handleRecordAttendance = (record: AttendanceRecord) => {
    setAttendance((prev) => {
      const filtered = prev.filter(
        (a) => !(a.staffId === record.staffId && a.date === record.date)
      );
      return [record, ...filtered];
    });
    logAudit(`Recorded shift attendance for ${record.staffName}: ${record.status}`);
  };

  // Badge counts
  const lowStockCount = inventory.filter((i) => i.currentStock <= i.minThreshold).length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending' || o.status === 'Preparing').length;
  const pendingReqCount = requisitions.filter((r) => r.status === 'Pending').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col font-sans text-gray-900 dark:text-gray-100 antialiased transition-colors">
      <Header
        activeRole={activeRole}
        setActiveRole={setActiveRole}
        stockAlertsCount={lowStockCount}
        pendingOrdersCount={pendingOrdersCount}
        onOpenTelegramModal={() => setIsTelegramModalOpen(true)}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isIconOnly={isIconOnly}
        onToggleIconOnly={() => setIsIconOnly(!isIconOnly)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingOrdersCount={pendingOrdersCount}
        lowStockCount={lowStockCount}
        pendingReqCount={pendingReqCount}
        isSidebarOpen={isSidebarOpen}
        onCloseSidebar={() => setIsSidebarOpen(false)}
        onOpenTelegramModal={() => setIsTelegramModalOpen(true)}
        isIconOnly={isIconOnly}
        onToggleIconOnly={() => setIsIconOnly(!isIconOnly)}
      />

      <TelegramNotificationModal
        isOpen={isTelegramModalOpen}
        onClose={() => setIsTelegramModalOpen(false)}
        telegramConfig={telegramConfig}
        onUpdateConfig={setTelegramConfig}
        dispatchLogs={telegramLogs}
        onSendTestNotification={handleSendTestNotification}
      />

      {/* Main Flowbite Dashboard Container */}
      <div className={`${isIconOnly ? 'pl-16' : 'lg:pl-64 pl-0'} pt-16 flex-1 flex flex-col min-h-screen transition-all duration-200`}>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto space-y-6">

          {activeTab === 'dashboard' && (
            <OperationalDashboard
              guests={guests}
              orders={orders}
              inventory={inventory}
              onNavigate={(tab) => setActiveTab(tab)}
              onOpenCheckin={() => setActiveTab('guests')}
            />
          )}

          {activeTab === 'guests' && (
            <GuestManagement
              guests={guests}
              receipts={receipts}
              orders={orders}
              onAddGuest={handleAddGuest}
              onCheckoutGuest={handleCheckoutGuest}
            />
          )}

          {activeTab === 'kitchen' && (
            <KitchenManagement
              guests={guests}
              orders={orders}
              menu={menu}
              requisitions={requisitions}
              onAddOrder={handleAddOrder}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onAddMenuItem={handleAddMenuItem}
              onRequestMaterial={handleRequestMaterial}
            />
          )}

          {activeTab === 'inventory' && (
            <InventoryManagement
              inventory={inventory}
              onUpdateStock={handleUpdateStock}
              onAddInventoryItem={handleAddInventoryItem}
              onUpdateItemImage={handleUpdateInventoryItemImage}
            />
          )}

          {activeTab === 'petty_cash' && (
            <PettyCashManagement
              entries={pettyCash}
              onAddEntry={handleAddPettyCash}
            />
          )}

          {activeTab === 'staff' && (
            <StaffManagement
              staff={staff}
              attendance={attendance}
              onAddStaff={handleAddStaff}
              onRecordAttendance={handleRecordAttendance}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsDashboard
              receipts={receipts}
              orders={orders}
              expenses={pettyCash}
            />
          )}

          {activeTab === 'audit_logs' && (
            <AuditLogsView logs={auditLogs} />
          )}

          {activeTab === 'menu_manager' && (
            <MenuManager
              foodMenu={menu}
              onAddFoodItem={handleAddMenuItem}
              onUpdateFoodItem={handleUpdateMenuItem}
              onDeleteFoodItem={handleDeleteMenuItem}
              navItems={navItems}
              onUpdateNavItems={handleUpdateNavItems}
              activeRole={activeRole}
            />
          )}
        </main>

        <footer className="bg-white border-t border-gray-200 text-gray-500 text-xs py-4 px-4 sm:px-6 lg:px-8 mt-auto">
          <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span className="font-medium">
              © {new Date().getFullYear()} <strong className="text-gray-900">Artists Farm Jaipur</strong> — Flowbite Admin Application System
            </span>
            <span className="text-gray-400 text-[11px] font-mono">
              Node.js POS Runtime • Enterprise Edition
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
