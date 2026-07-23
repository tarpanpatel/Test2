import React, { useState } from 'react';
import { Send, Bot, Bell, CheckCircle2, ShieldCheck, RefreshCw, X, FileText, Sparkles, MessageSquare, RotateCcw } from 'lucide-react';
import { TelegramConfig, TelegramDispatchLog, TelegramTemplate } from '../types';

interface TelegramNotificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  telegramConfig: TelegramConfig;
  onUpdateConfig: (newConfig: TelegramConfig) => void;
  dispatchLogs: TelegramDispatchLog[];
  onSendTestNotification: () => void;
}

const DEFAULT_TEMPLATES: TelegramTemplate[] = [
  {
    id: 'tpl-1',
    eventName: '🍽️ KOT Ticket Order Alert',
    eventKey: 'kotOrders',
    template: '🛎️ *NEW KOT TICKET #{order_id}*\n• Resident: {guest_name} ({room_number})\n• Order Total: ₹{total_amount}\n• Items: {items_summary}\n• Placed At: {order_time}',
    variables: ['{order_id}', '{guest_name}', '{room_number}', '{total_amount}', '{items_summary}', '{order_time}'],
  },
  {
    id: 'tpl-2',
    eventName: '🧾 Resident Settlement & Checkout',
    eventKey: 'guestCheckout',
    template: '🧾 *CHECKOUT SETTLED #{receipt_id}*\n• Resident: {guest_name} ({room_number})\n• Total Bill: ₹{grand_total}\n• Payment Mode: {payment_method}\n• Status: Paid at {checkout_time}',
    variables: ['{receipt_id}', '{guest_name}', '{room_number}', '{grand_total}', '{payment_method}', '{checkout_time}'],
  },
  {
    id: 'tpl-3',
    eventName: '📦 Material Stock Requisition',
    eventKey: 'materialRequisitions',
    template: '📦 *MATERIAL REQUISITION #{req_id}*\n• Item: {item_name}\n• Quantity: {quantity} {unit}\n• Requested By: {requested_by}\n• Status: {status}',
    variables: ['{req_id}', '{item_name}', '{quantity}', '{unit}', '{requested_by}', '{status}'],
  },
  {
    id: 'tpl-4',
    eventName: '⚠️ Low Stock Inventory Warning',
    eventKey: 'lowStockAlerts',
    template: '⚠️ *LOW STOCK ALERT*\n• Item: {item_name} ({category})\n• Current Stock: {current_stock} {unit}\n• Min Threshold: {min_threshold} {unit}\n• Action Required: Reorder immediately',
    variables: ['{item_name}', '{category}', '{current_stock}', '{min_threshold}', '{unit}'],
  },
  {
    id: 'tpl-5',
    eventName: '💰 Petty Cash Expense Logged',
    eventKey: 'pettyCashExpenses',
    template: '💰 *PETTY CASH LOG*\n• Type: {entry_type}\n• Amount: ₹{amount}\n• Description: {description}\n• Vendor: {vendor_name}',
    variables: ['{entry_type}', '{amount}', '{description}', '{vendor_name}'],
  },
];

export const TelegramNotificationModal: React.FC<TelegramNotificationModalProps> = ({
  isOpen,
  onClose,
  telegramConfig,
  onUpdateConfig,
  dispatchLogs,
  onSendTestNotification,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'status' | 'templates'>('status');
  const [config, setConfig] = useState<TelegramConfig>(telegramConfig);
  const [templates, setTemplates] = useState<TelegramTemplate[]>(
    telegramConfig.templates && telegramConfig.templates.length > 0
      ? telegramConfig.templates
      : DEFAULT_TEMPLATES
  );
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templates[0].id);
  const [testSent, setTestSent] = useState(false);

  if (!isOpen) return null;

  const handleToggleEvent = (key: keyof TelegramConfig['enabledEvents']) => {
    const updated = {
      ...config,
      enabledEvents: {
        ...config.enabledEvents,
        [key]: !config.enabledEvents[key],
      },
      templates,
    };
    setConfig(updated);
    onUpdateConfig(updated);
  };

  const handleUpdateTemplateText = (id: string, newText: string) => {
    const updatedTpls = templates.map((t) => (t.id === id ? { ...t, template: newText } : t));
    setTemplates(updatedTpls);
    const updatedConfig = { ...config, templates: updatedTpls };
    setConfig(updatedConfig);
    onUpdateConfig(updatedConfig);
  };

  const handleInsertVariable = (id: string, variable: string) => {
    const target = templates.find((t) => t.id === id);
    if (!target) return;
    handleUpdateTemplateText(id, `${target.template} ${variable}`);
  };

  const handleResetTemplates = () => {
    setTemplates(DEFAULT_TEMPLATES);
    const updatedConfig = { ...config, templates: DEFAULT_TEMPLATES };
    setConfig(updatedConfig);
    onUpdateConfig(updatedConfig);
  };

  const handleTest = () => {
    onSendTestNotification();
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3000);
  };

  const currentTpl = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  // Helper to preview rendered markdown with sample dynamic data
  const renderPreviewMessage = (tplText: string) => {
    return tplText
      .replace('{order_id}', 'KOT-40')
      .replace('{guest_name}', 'Resident Group 10')
      .replace('{room_number}', 'Villa 101')
      .replace('{total_amount}', '189.00')
      .replace('{items_summary}', '1x French Fries, 1x Fried Papad')
      .replace('{order_time}', '10:32 PM IST')
      .replace('{receipt_id}', 'REC-2026-007')
      .replace('{grand_total}', '25,114.00')
      .replace('{payment_method}', 'UPI')
      .replace('{checkout_time}', '12:59 PM')
      .replace('{req_id}', 'REQ-1166')
      .replace('{item_name}', 'Hari Mirchi & Green Pea')
      .replace('{quantity}', '2')
      .replace('{unit}', 'Kg')
      .replace('{requested_by}', 'Tarpan')
      .replace('{status}', 'Pending')
      .replace('{category}', 'Spices & Staples')
      .replace('{current_stock}', '600')
      .replace('{min_threshold}', '1000')
      .replace('{entry_type}', 'Expense')
      .replace('{amount}', '120.00')
      .replace('{description}', 'Chess board for lounge')
      .replace('{vendor_name}', 'Tarpan');
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4 z-50">
      <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-3xl w-full border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                Telegram Notifications Manager
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Connected
                </span>
              </h3>
              <p className="text-xs text-slate-500">
                Manage bot connection, alert triggers & custom dispatch message templates
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors min-h-[36px] min-w-[36px]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveSubTab('status')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'status'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Webhook Status & Events</span>
          </button>
          <button
            onClick={() => setActiveSubTab('templates')}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
              activeSubTab === 'templates'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Template Manager</span>
          </button>
        </div>

        {/* TAB 1: WEBHOOK STATUS & EVENTS */}
        {activeSubTab === 'status' && (
          <div className="space-y-4">
            {/* Bot Credentials Box */}
            <div className="bg-slate-900 text-white p-4 rounded-xl space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <Bot className="w-4 h-4 text-sky-400" />
                  <span className="font-semibold text-slate-200">Bot Service ID:</span>
                  <code className="text-sky-300 bg-slate-800 px-2 py-0.5 rounded font-mono text-[11px]">
                    @{config.botUsername || 'ArtistsFarmBot'}
                  </code>
                </div>
                <button
                  onClick={handleTest}
                  className="bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 active:scale-95 transition-all shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{testSent ? 'Dispatch Sent!' : 'Send Test Ping'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 text-[11px] block">Target Group Chat ID:</span>
                  <code className="text-slate-200 font-mono text-[11px]">{config.chatId}</code>
                </div>
                <div>
                  <span className="text-slate-400 text-[11px] block">Backend API Status:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" /> webhook_handler.php Listening
                  </span>
                </div>
              </div>
            </div>

            {/* Event Triggers */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-emerald-600" /> Automated Instant Alert Triggers
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
                  <div>
                    <span className="font-bold text-slate-800 block">🍽️ New Kitchen KOT Tickets</span>
                    <span className="text-[11px] text-slate-500">Alerts kitchen & chef on order placement</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.enabledEvents.kotOrders}
                    onChange={() => handleToggleEvent('kotOrders')}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
                  <div>
                    <span className="font-bold text-slate-800 block">🧾 Resident Checkouts & Billing</span>
                    <span className="text-[11px] text-slate-500">Sends settled bill summaries to management</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.enabledEvents.guestCheckout}
                    onChange={() => handleToggleEvent('guestCheckout')}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
                  <div>
                    <span className="font-bold text-slate-800 block">📦 Material Requisitions</span>
                    <span className="text-[11px] text-slate-500">Notifies manager when kitchen requests stock</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.enabledEvents.materialRequisitions}
                    onChange={() => handleToggleEvent('materialRequisitions')}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-all">
                  <div>
                    <span className="font-bold text-slate-800 block">⚠️ Low Stock & Thresholds</span>
                    <span className="text-[11px] text-slate-500">Warns when key items fall below minimum</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.enabledEvents.lowStockAlerts}
                    onChange={() => handleToggleEvent('lowStockAlerts')}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
                  />
                </label>
              </div>
            </div>

            {/* Outbound Dispatch Queue Log */}
            <div className="space-y-2 border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-sky-600" /> Outbound Dispatch Queue Log
                </h4>
                <span className="text-[10px] text-slate-400 font-mono">Real-time webhook history</span>
              </div>

              <div className="bg-slate-900 rounded-xl p-3 max-h-36 overflow-y-auto font-mono text-[11px] space-y-2">
                {dispatchLogs.length === 0 ? (
                  <p className="text-slate-500 text-center py-3 text-xs font-sans">No recent Telegram dispatches logged</p>
                ) : (
                  dispatchLogs.map((log) => (
                    <div key={log.id} className="flex items-start justify-between border-b border-slate-800/80 pb-1.5 last:border-b-0 last:pb-0">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400 text-[10px]">{log.timestamp}</span>
                          <span className="text-sky-400 font-bold uppercase text-[10px] bg-sky-950 px-1.5 py-0.2 rounded border border-sky-800">
                            {log.eventType}
                          </span>
                        </div>
                        <p className="text-slate-200 text-[11px] leading-tight font-sans">{log.message}</p>
                      </div>
                      <span className="text-emerald-400 text-[10px] font-bold flex items-center gap-0.5 shrink-0 ml-2">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Sent
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TEMPLATE MANAGER */}
        {activeSubTab === 'templates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" /> Customize Alert Format Templates
              </span>
              <button
                onClick={handleResetTemplates}
                className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Reset Defaults
              </button>
            </div>

            {/* Template Selector Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
              {templates.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => setSelectedTemplateId(tpl.id)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap border transition-all ${
                    tpl.id === selectedTemplateId
                      ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tpl.eventName}
                </button>
              ))}
            </div>

            {/* Selected Template Editor & Live Preview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              {/* Left Column: Editor & Variables */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800 block">
                    {currentTpl.eventName} Structure
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">Supports Telegram Markdown</span>
                </div>

                <textarea
                  rows={6}
                  value={currentTpl.template}
                  onChange={(e) => handleUpdateTemplateText(currentTpl.id, e.target.value)}
                  className="w-full text-xs font-mono p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-sky-500 focus:outline-hidden bg-slate-50"
                  placeholder="Type message layout..."
                />

                {/* Available Insertable Variables */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-slate-500 block">
                    Click to insert dynamic variable:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {currentTpl.variables.map((varName) => (
                      <button
                        key={varName}
                        onClick={() => handleInsertVariable(currentTpl.id, varName)}
                        className="text-[10px] font-mono bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 px-2 py-0.5 rounded transition-colors active:scale-95"
                      >
                        + {varName}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Live Telegram Device Mockup Preview */}
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-sky-600" /> Telegram Chat Preview
                </span>
                <div className="bg-slate-800/95 rounded-2xl p-4 border border-slate-700 text-white min-h-[180px] shadow-lg flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center gap-2 border-b border-slate-700/80 pb-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-sky-500 flex items-center justify-center text-[10px] font-bold">
                      AF
                    </div>
                    <div>
                      <span className="text-xs font-bold block leading-none">Artists Farm Bot</span>
                      <span className="text-[9px] text-slate-400">bot service</span>
                    </div>
                  </div>

                  <div className="bg-slate-700/80 rounded-xl p-3 text-xs whitespace-pre-wrap font-sans leading-relaxed border border-slate-600/50 shadow-xs">
                    {renderPreviewMessage(currentTpl.template)}
                  </div>

                  <div className="text-right pt-2">
                    <span className="text-[9px] text-slate-400 font-mono">10:32 PM ✓✓</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-2 flex justify-end border-t border-slate-100">
          <button
            onClick={onClose}
            className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-xs min-h-[44px]"
          >
            Save & Close Manager
          </button>
        </div>
      </div>
    </div>
  );
};

