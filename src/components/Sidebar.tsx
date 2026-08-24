import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileSpreadsheet, 
  Sparkles, 
  UserCog, 
  FileText, 
  ShieldCheck,
  BedDouble,
  HeartPulse
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  patientCount: number;
  appointmentCount: number;
  onOpenImport: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView,
  patientCount,
  appointmentCount,
  onOpenImport,
}) => {
  const { isAdmin, currentUser } = useAuth();

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard Overview',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'patients',
      label: 'Patient Records',
      icon: Users,
      badge: patientCount,
    },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: Calendar,
      badge: appointmentCount,
    },
    {
      id: 'excel_import',
      label: 'Excel / CSV Import',
      icon: FileSpreadsheet,
      special: true,
      badge: 'Batch Engine',
    },
    {
      id: 'ai_assistant',
      label: 'AI Clinical Copilot',
      icon: Sparkles,
      badge: 'Gemini 3.7',
      badgeColor: 'bg-indigo-100 text-indigo-700',
    },
    {
      id: 'team',
      label: 'Team & RBAC Roles',
      icon: UserCog,
      badge: isAdmin ? 'Admin' : null,
      badgeColor: 'bg-purple-100 text-purple-700',
    },
    {
      id: 'prescriptions',
      label: 'Prescription Generator',
      icon: FileText,
      badge: null,
    },
    {
      id: 'audit_logs',
      label: 'Audit & Compliance',
      icon: ShieldCheck,
      badge: null,
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 select-none">
      
      {/* Top Clinic Info */}
      <div className="p-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white tracking-wide">PulseCare Medical</h2>
            <p className="text-[11px] text-slate-400">Memorial Hospital & Triage</p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <div className="p-3 flex-1 overflow-y-auto space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Core Workflows
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'excel_import') {
                  onOpenImport();
                } else {
                  setActiveView(item.id);
                }
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== null && item.badge !== undefined && (
                <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${
                  isActive 
                    ? 'bg-white/20 text-white' 
                    : item.badgeColor || 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Role Banner at Bottom */}
      <div className="p-3 m-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Role</span>
          <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
            isAdmin ? 'bg-purple-900/60 text-purple-300 border border-purple-700' : 'bg-teal-900/60 text-teal-300 border border-teal-700'
          }`}>
            {isAdmin ? 'Admin' : 'Team Member'}
          </span>
        </div>
        <p className="text-[11px] text-slate-300 font-medium truncate">{currentUser?.name}</p>
        <p className="text-[10px] text-slate-400 truncate">{currentUser?.title}</p>
        <div className="mt-2 pt-2 border-t border-slate-700/50 flex items-center justify-between text-[10px] text-slate-400">
          <span>Bed Occupancy</span>
          <span className="font-bold text-emerald-400">84% Capacity</span>
        </div>
      </div>
    </aside>
  );
};
