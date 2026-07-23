import React, { useState } from 'react';
import { UserCheck, CalendarCheck, IndianRupee, Plus, CheckCircle2, X } from 'lucide-react';
import { StaffMember, AttendanceRecord } from '../types';

interface StaffManagementProps {
  staff: StaffMember[];
  attendance: AttendanceRecord[];
  onAddStaff: (member: StaffMember) => void;
  onRecordAttendance: (record: AttendanceRecord) => void;
}

export const StaffManagement: React.FC<StaffManagementProps> = ({
  staff,
  attendance,
  onAddStaff,
  onRecordAttendance,
}) => {
  const [activeTab, setActiveTab] = useState<'roster' | 'attendance'>('roster');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState<StaffMember['role']>('Chef');
  const [phone, setPhone] = useState('');
  const [monthlySalary, setMonthlySalary] = useState(25000);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleAddStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const newStaff: StaffMember = {
      id: `st-${Date.now().toString().slice(-4)}`,
      name,
      role,
      phone,
      monthlySalary: Number(monthlySalary),
      status: 'Active',
    };

    onAddStaff(newStaff);
    setIsModalOpen(false);
    setName('');
    setPhone('');
  };

  const handleAttendanceChange = (staffMember: StaffMember, status: AttendanceRecord['status']) => {
    const record: AttendanceRecord = {
      id: `att-${Date.now().toString().slice(-4)}`,
      date: todayStr,
      staffId: staffMember.id,
      staffName: staffMember.name,
      status,
    };
    onRecordAttendance(record);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-5 rounded-lg border border-gray-200 shadow-2xs">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            Staff Roster & Attendance Payroll Tracker
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Manage resort staff members, log daily shift attendance, and review payroll estimates
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-semibold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 shadow-2xs transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('roster')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'roster'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <UserCheck className="w-4 h-4 inline mr-1.5" />
          Staff Roster ({staff.length})
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`pb-2.5 px-4 font-semibold text-xs transition-colors border-b-2 cursor-pointer ${
            activeTab === 'attendance'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <CalendarCheck className="w-4 h-4 inline mr-1.5" />
          Daily Shift Attendance
        </button>
      </div>

      {/* TAB 1: ROSTER */}
      {activeTab === 'roster' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto text-xs">
            <table className="w-full text-left text-slate-700">
              <thead className="bg-slate-50 font-bold border-b border-slate-200 uppercase text-[11px]">
                <tr>
                  <th className="py-2.5 px-3">Staff ID</th>
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Phone</th>
                  <th className="py-2.5 px-3">Monthly Salary</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staff.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-3 font-bold text-slate-900">{m.id}</td>
                    <td className="py-2.5 px-3 font-bold text-slate-800 text-sm">{m.name}</td>
                    <td className="py-2.5 px-3 font-medium text-slate-600">{m.role}</td>
                    <td className="py-2.5 px-3">{m.phone}</td>
                    <td className="py-2.5 px-3 font-bold text-emerald-700">
                      ₹{m.monthlySalary.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {m.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="md:hidden divide-y divide-slate-100 space-y-3">
            {staff.map((m) => (
              <div key={m.id} className="pt-3 first:pt-0 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{m.name}</h4>
                    <p className="text-slate-500 text-xs font-medium">{m.role} • ID: {m.id}</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {m.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <a href={`tel:${m.phone}`} className="text-emerald-700 font-semibold active:opacity-75">
                    📞 {m.phone}
                  </a>
                  <span className="font-bold text-slate-900">
                    ₹{m.monthlySalary.toLocaleString('en-IN')} / mo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: DAILY ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-4">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="font-bold text-slate-800 text-sm">
              Today's Attendance Sheet ({todayStr})
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            {staff.map((m) => {
              const currentRec = attendance.find((a) => a.staffId === m.id && a.date === todayStr);
              const status = currentRec?.status || 'Present';

              return (
                <div
                  key={m.id}
                  className="p-3 border border-slate-200 rounded-xl bg-slate-50/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{m.name}</h4>
                    <p className="text-slate-500 text-[11px]">
                      Role: {m.role} | Monthly Base: ₹{m.monthlySalary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => handleAttendanceChange(m, 'Present')}
                      className={`flex-1 sm:flex-none px-3.5 py-2 rounded-xl font-bold border transition-all min-h-[44px] ${
                        status === 'Present'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleAttendanceChange(m, 'Half Day')}
                      className={`flex-1 sm:flex-none px-3.5 py-2 rounded-xl font-bold border transition-all min-h-[44px] ${
                        status === 'Half Day'
                          ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Half Day
                    </button>
                    <button
                      onClick={() => handleAttendanceChange(m, 'Absent')}
                      className={`flex-1 sm:flex-none px-3.5 py-2 rounded-xl font-bold border transition-all min-h-[44px] ${
                        status === 'Absent'
                          ? 'bg-red-600 text-white border-red-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-bold text-slate-800 text-sm">Add Staff Member</h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleAddStaffSubmit} className="space-y-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ratan Singh"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                >
                  <option value="Manager">Manager</option>
                  <option value="Chef">Chef</option>
                  <option value="Housekeeping">Housekeeping</option>
                  <option value="Farm Supervisor">Farm Supervisor</option>
                  <option value="Kitchen Assistant">Kitchen Assistant</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Phone Number *</label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98281 00011"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Monthly Salary (₹)</label>
                <input
                  type="number"
                  value={monthlySalary}
                  onChange={(e) => setMonthlySalary(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg font-bold"
                />
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white font-semibold rounded-lg"
                >
                  Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
