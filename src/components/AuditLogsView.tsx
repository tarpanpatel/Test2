import React from 'react';
import { ScrollText, Clock, UserCheck } from 'lucide-react';
import { AuditLog } from '../types';

interface AuditLogsViewProps {
  logs: AuditLog[];
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({ logs }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-2xs">
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
          System Security Audit Trail
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          Real-time record of operational actions, checkout settlements, kitchen tickets, and inventory adjustments
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-2xs overflow-hidden p-4">
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto text-xs">
          <table className="w-full text-left text-gray-700">
            <thead className="bg-gray-50 font-extrabold text-gray-500 border-b border-gray-200 uppercase text-[11px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Timestamp (IST)</th>
                <th className="py-3 px-4">User / Actor</th>
                <th className="py-3 px-4">Action Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 text-gray-500 font-mono flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    <span>{log.timestamp}</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-gray-900">
                    <span className="bg-gray-100 px-2.5 py-1 rounded text-gray-800 border border-gray-200">
                      {log.user}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-900 font-medium">{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden divide-y divide-gray-100 space-y-3">
          {logs.map((log) => (
            <div key={log.id} className="pt-3 first:pt-0 space-y-1.5 text-xs">
              <div className="flex justify-between items-center">
                <span className="bg-gray-100 text-gray-800 font-bold px-2 py-0.5 rounded border border-gray-200 text-[11px]">
                  {log.user}
                </span>
                <span className="text-[11px] text-gray-400 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {log.timestamp}
                </span>
              </div>
              <p className="font-bold text-gray-900 leading-snug">{log.action}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
