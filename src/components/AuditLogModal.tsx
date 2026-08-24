import React from 'react';
import { X, ShieldCheck, Clock, User, AlertCircle, FileSpreadsheet, Lock } from 'lucide-react';
import { storageService } from '../services/storageService';
import { AuditLog } from '../types';

interface AuditLogModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditLogModal: React.FC<AuditLogModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const logs: AuditLog[] = storageService.getAuditLogs();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-purple-400" />
            <div>
              <h3 className="font-bold text-sm">HIPAA & Security Compliance Audit Trail</h3>
              <p className="text-xs text-slate-400">Chronological activity logs of EHR accesses, imports, and role updates</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-3">
          {logs.length === 0 ? (
            <p className="text-xs text-slate-400 italic text-center py-8">No audit logs recorded yet.</p>
          ) : (
            logs.map(log => (
              <div
                key={log.id}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-2.5">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[10px] shrink-0 ${
                    log.category === 'auth' ? 'bg-purple-100 text-purple-700' :
                    log.category === 'import' ? 'bg-emerald-100 text-emerald-700' :
                    log.category === 'team' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {log.category[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{log.action}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-200 text-slate-700 font-mono">
                        {log.userName} ({log.userRole})
                      </span>
                    </div>
                    <p className="text-slate-600 mt-0.5">{log.details}</p>
                  </div>
                </div>

                <span className="text-[10px] text-slate-400 whitespace-nowrap font-mono">
                  {log.timestamp}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-semibold text-xs hover:bg-slate-900"
          >
            Close Logs
          </button>
        </div>

      </div>
    </div>
  );
};
