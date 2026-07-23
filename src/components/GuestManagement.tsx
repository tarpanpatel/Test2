import React, { useState } from 'react';
import {
  UserPlus,
  Users,
  Receipt,
  CheckCircle2,
  Phone,
  Calendar,
  Building,
  CreditCard,
  IndianRupee,
  FileText,
  Search,
  X,
  AlertCircle
} from 'lucide-react';
import { Guest, BillingReceipt, Order } from '../types';

interface GuestManagementProps {
  guests: Guest[];
  receipts: BillingReceipt[];
  orders: Order[];
  onAddGuest: (guest: Guest) => void;
  onCheckoutGuest: (receipt: BillingReceipt) => void;
}

export const GuestManagement: React.FC<GuestManagementProps> = ({
  guests,
  receipts,
  orders,
  onAddGuest,
  onCheckoutGuest,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'residents' | 'receipts'>('residents');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Modal States
  const [isCheckinModalOpen, setIsCheckinModalOpen] = useState(false);
  const [selectedGuestForBilling, setSelectedGuestForBilling] = useState<Guest | null>(null);

  // Check-in Form
  const [guestName, setGuestName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [roomNumber, setRoomNumber] = useState('Villa 101');
  const [checkinDate, setCheckinDate] = useState(new Date().toISOString().split('T')[0]);
  const [expectedCheckout, setExpectedCheckout] = useState(
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  );
  const [roomRate, setRoomRate] = useState(4500);
  const [notes, setNotes] = useState('');

  // Billing Modal Form State
  const [miscTotal, setMiscTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('UPI');

  // Handle New Check-in
  const handleCheckinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !phoneNumber) return;

    const newGuest: Guest = {
      id: `g-${Date.now().toString().slice(-4)}`,
      guestName,
      phoneNumber,
      roomNumber,
      checkinDate,
      expectedCheckout,
      status: 'Active',
      notes,
    };

    onAddGuest(newGuest);
    setIsCheckinModalOpen(false);
    resetCheckinForm();
  };

  const resetCheckinForm = () => {
    setGuestName('');
    setPhoneNumber('');
    setRoomNumber('Villa 101');
    setNotes('');
  };

  // Compute Settlement for Selected Guest
  const calculateBillingData = (guest: Guest) => {
    const checkin = new Date(guest.checkinDate);
    const checkout = new Date();
    const diffTime = Math.abs(checkout.getTime() - checkin.getTime());
    const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const defaultRate = guest.roomNumber.includes('Villa') ? 5500 : 4000;
    const roomTotal = nightsCount * defaultRate;

    // Sum fulfilled kitchen orders for this guest
    const guestOrders = orders.filter((o) => o.guestId === guest.id || o.guestName === guest.guestName);
    const kitchenTotal = guestOrders.reduce((sum, o) => sum + o.totalAmount, 0);

    const grandTotal = Math.max(0, roomTotal + kitchenTotal + miscTotal - discount);

    return {
      nightsCount,
      roomRatePerNight: defaultRate,
      roomTotal,
      kitchenTotal,
      grandTotal,
    };
  };

  const handleConfirmCheckout = (guest: Guest) => {
    const billing = calculateBillingData(guest);
    const checkoutDateStr = new Date().toISOString().split('T')[0];

    const receipt: BillingReceipt = {
      id: `REC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      guestId: guest.id,
      guestName: guest.guestName,
      roomNumber: guest.roomNumber,
      checkinDate: guest.checkinDate,
      checkoutDate: checkoutDateStr,
      roomRatePerNight: billing.roomRatePerNight,
      nightsCount: billing.nightsCount,
      roomTotal: billing.roomTotal,
      kitchenTotal: billing.kitchenTotal,
      miscTotal,
      discount,
      grandTotal: billing.grandTotal,
      status: 'Paid',
      paidAt: `${checkoutDateStr} ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
      paymentMethod,
    };

    onCheckoutGuest(receipt);
    setSelectedGuestForBilling(null);
  };

  const filteredGuests = guests.filter((g) => {
    const matchesStatus = filterStatus === 'All' || g.status === filterStatus;
    const matchesSearch =
      g.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.phoneNumber.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-5 rounded-lg border border-gray-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            Resident Check-in & Billing Management
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Manage active stay profiles, register arrivals, and issue consolidated settlement receipts
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCheckinModalOpen(true)}
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-2xs transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Check-in New Resident</span>
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveSubTab('residents')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeSubTab === 'residents'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Users className="w-4 h-4 inline mr-1.5" />
          Resident Roster ({guests.length})
        </button>
        <button
          onClick={() => setActiveSubTab('receipts')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeSubTab === 'receipts'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Receipt className="w-4 h-4 inline mr-1.5" />
          Past Settlement Receipts ({receipts.length})
        </button>
      </div>

      {/* SUB-TAB: RESIDENT ROSTER */}
      {activeSubTab === 'residents' && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search name, phone, villa..."
                className="w-full pl-9 pr-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-gray-500 font-medium">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs font-semibold bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active Residents</option>
                <option value="Booked">Booked Ahead</option>
                <option value="CheckedOut">Checked Out</option>
              </select>
            </div>
          </div>

          {/* Resident Cards / Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
            {/* Desktop & Tablet Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-700">
                <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4">Resident Profile</th>
                    <th className="py-3 px-4">Assigned Unit</th>
                    <th className="py-3 px-4">Check-in / Checkout</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredGuests.map((guest) => (
                    <tr key={guest.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 text-sm">{guest.guestName}</div>
                        <div className="text-slate-500 text-[11px] flex items-center gap-1 mt-0.5">
                          <Phone className="w-3 h-3 text-slate-400" /> {guest.phoneNumber}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className="font-semibold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md border border-slate-200 text-xs">
                          {guest.roomNumber}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <div className="text-slate-800 font-medium">{guest.checkinDate}</div>
                        <div className="text-slate-500 text-[11px]">to {guest.expectedCheckout}</div>
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            guest.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : guest.status === 'Booked'
                              ? 'bg-blue-100 text-blue-800 border border-blue-300'
                              : 'bg-slate-100 text-slate-600 border border-slate-300'
                          }`}
                        >
                          {guest.status}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        {guest.status === 'Active' ? (
                          <button
                            onClick={() => setSelectedGuestForBilling(guest)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-xs transition-colors"
                          >
                            Settlement & Checkout →
                          </button>
                        ) : (
                          <span className="text-slate-400 text-[11px] italic">No active billing</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="md:hidden divide-y divide-slate-100 p-3 space-y-3">
              {filteredGuests.map((guest) => (
                <div key={guest.id} className="pt-3 first:pt-0 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{guest.guestName}</h4>
                      <a
                        href={`tel:${guest.phoneNumber}`}
                        className="text-emerald-700 font-medium text-xs flex items-center gap-1 mt-0.5 active:opacity-75"
                      >
                        <Phone className="w-3.5 h-3.5" /> {guest.phoneNumber}
                      </a>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        guest.status === 'Active'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : guest.status === 'Booked'
                          ? 'bg-blue-100 text-blue-800 border border-blue-300'
                          : 'bg-slate-100 text-slate-600 border border-slate-300'
                      }`}
                    >
                      {guest.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Assigned Unit</span>
                      <span className="font-bold text-slate-800">{guest.roomNumber}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Stay Duration</span>
                      <span className="font-semibold text-slate-700">{guest.checkinDate} → {guest.expectedCheckout}</span>
                    </div>
                  </div>

                  {guest.status === 'Active' && (
                    <button
                      onClick={() => setSelectedGuestForBilling(guest)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
                    >
                      <Receipt className="w-4 h-4" />
                      <span>Settlement & Checkout →</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB: PAST RECEIPTS */}
      {activeSubTab === 'receipts' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden p-4">
          <h3 className="font-bold text-slate-800 text-sm mb-3">Settled Bills & Payment Receipts</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3 px-4">Receipt ID</th>
                  <th className="py-3 px-4">Guest Name</th>
                  <th className="py-3 px-4">Room</th>
                  <th className="py-3 px-4">Dates</th>
                  <th className="py-3 px-4">Breakdown (Room + Kitchen)</th>
                  <th className="py-3 px-4">Grand Total</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {receipts.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900">{rec.id}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{rec.guestName}</td>
                    <td className="py-3 px-4">{rec.roomNumber}</td>
                    <td className="py-3 px-4 text-[11px] text-slate-500">
                      {rec.checkinDate} to {rec.checkoutDate}
                    </td>
                    <td className="py-3 px-4 text-[11px]">
                      ₹{rec.roomTotal} (Room) + ₹{rec.kitchenTotal} (Food)
                    </td>
                    <td className="py-3 px-4 font-bold text-emerald-700 text-sm">
                      ₹{rec.grandTotal.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {rec.status} ({rec.paymentMethod})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CHECK-IN MODAL */}
      {isCheckinModalOpen && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-lg w-full border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-600" />
                Register New Resident Check-in
              </h3>
              <button
                onClick={() => setIsCheckinModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCheckinSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Guest Full Name *</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98290 12345"
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Assigned Room / Villa *</label>
                  <select
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Villa 101">Villa 101 (Luxury Pool)</option>
                    <option value="Villa 102">Villa 102 (Farm View)</option>
                    <option value="Cottage 1">Cottage 1 (Garden)</option>
                    <option value="Cottage 2">Cottage 2 (Garden)</option>
                    <option value="Cottage 3">Cottage 3 (Hill View)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Check-in Date</label>
                  <input
                    type="date"
                    value={checkinDate}
                    onChange={(e) => setCheckinDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Expected Checkout</label>
                  <input
                    type="date"
                    value={expectedCheckout}
                    onChange={(e) => setExpectedCheckout(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Special Preferences / Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Breakfast preference, airport pickup details..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckinModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 font-semibold rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm"
                >
                  Confirm Check-in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SETTLEMENT & BILLING MODAL */}
      {selectedGuestForBilling && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-xl w-full border border-slate-200 shadow-2xl p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-600" />
                Settlement & Billing Statement
              </h3>
              <button
                onClick={() => setSelectedGuestForBilling(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(() => {
              const billing = calculateBillingData(selectedGuestForBilling);
              return (
                <div className="space-y-4 text-xs">
                  {/* Guest Info Header */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">
                        {selectedGuestForBilling.guestName}
                      </h4>
                      <p className="text-slate-500 text-[11px]">
                        Room: {selectedGuestForBilling.roomNumber} | Phone: {selectedGuestForBilling.phoneNumber}
                      </p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                      Active Resident
                    </span>
                  </div>

                  {/* Itemized Line Items */}
                  <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100">
                    <div className="p-3 flex justify-between items-center bg-slate-50/50">
                      <div>
                        <span className="font-semibold text-slate-800">Room Stay Charges</span>
                        <p className="text-[11px] text-slate-500">
                          {billing.nightsCount} Night(s) @ ₹{billing.roomRatePerNight}/night
                        </p>
                      </div>
                      <span className="font-bold text-slate-900">₹{billing.roomTotal}</span>
                    </div>

                    <div className="p-3 flex justify-between items-center bg-slate-50/50">
                      <div>
                        <span className="font-semibold text-slate-800">Kitchen & Beverage Orders</span>
                        <p className="text-[11px] text-slate-500">Consolidated kitchen tickets</p>
                      </div>
                      <span className="font-bold text-slate-900">₹{billing.kitchenTotal}</span>
                    </div>

                    <div className="p-3 flex justify-between items-center">
                      <span className="font-semibold text-slate-800">Miscellaneous Services:</span>
                      <input
                        type="number"
                        min="0"
                        value={miscTotal}
                        onChange={(e) => setMiscTotal(Number(e.target.value))}
                        className="w-24 text-right px-2 py-1 border border-slate-200 rounded font-semibold"
                      />
                    </div>

                    <div className="p-3 flex justify-between items-center text-red-700">
                      <span className="font-semibold">Discount Applied (₹):</span>
                      <input
                        type="number"
                        min="0"
                        value={discount}
                        onChange={(e) => setDiscount(Number(e.target.value))}
                        className="w-24 text-right px-2 py-1 border border-red-200 rounded font-semibold text-red-700"
                      />
                    </div>

                    <div className="p-3 bg-emerald-50 flex justify-between items-center border-t border-emerald-200">
                      <span className="font-bold text-emerald-900 text-sm">Grand Total Payable:</span>
                      <span className="font-bold text-emerald-800 text-base">
                        ₹{billing.grandTotal.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      Payment Mode / Settlement Channel
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold"
                    >
                      <option value="UPI">UPI / QR Scan (PhonePe / GPay)</option>
                      <option value="Cash">Cash Settlement</option>
                      <option value="Credit Card">Credit / Debit Card POS</option>
                      <option value="Net Banking">Direct Bank Transfer</option>
                    </select>
                  </div>

                  {/* Modal Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedGuestForBilling(null)}
                      className="px-4 py-2 border border-slate-200 text-slate-600 font-semibold rounded-lg hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => handleConfirmCheckout(selectedGuestForBilling)}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg shadow-sm flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Settle Bill & Mark Checked-Out</span>
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
