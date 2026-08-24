import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Search, 
  Bell, 
  Clock, 
  ShieldCheck, 
  UserCheck, 
  LogOut, 
  ChevronDown, 
  Sparkles,
  AlertTriangle,
  FileSpreadsheet,
  PlusCircle,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Patient } from '../types';

interface NavbarProps {
  onOpenImport: () => void;
  onOpenNewPatient: () => void;
  onOpenAuditLogs: () => void;
  onOpenAuthModal: () => void;
  patients: Patient[];
  onSelectPatient: (patient: Patient) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenImport,
  onOpenNewPatient,
  onOpenAuditLogs,
  onOpenAuthModal,
  patients,
  onSelectPatient,
  activeView,
  setActiveView,
}) => {
  const { currentUser, users, logout, switchUserPersona, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Patient[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }
    const q = searchQuery.toLowerCase();
    const matches = patients.filter(p => 
      `${p.firstName} ${p.lastName}`.toLowerCase().includes(q) ||
      p.mrn.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.diagnoses.some(d => d.toLowerCase().includes(q))
    ).slice(0, 5);
    setSearchResults(matches);
    setShowSearchResults(true);
  }, [searchQuery, patients]);

  const criticalCount = patients.filter(p => p.triageLevel === 'immediate' || p.status === 'critical_care').length;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 lg:px-6 py-2.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand & Live Status */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-lg tracking-tight">PulseCare</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200/60">
                  EHR v4.2
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">Clinical Operations & Patient Management</p>
            </div>
          </button>

          {/* Critical Triage Live Badge */}
          {criticalCount > 0 && (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span>{criticalCount} Critical Care {criticalCount === 1 ? 'Alert' : 'Alerts'}</span>
            </div>
          )}
        </div>

        {/* Global Patient Search Bar */}
        <div className="flex-1 max-w-md relative hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search patients by name, MRN (e.g. MRN-2026), diagnosis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setShowSearchResults(true)}
              className="w-full pl-9 pr-4 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => { setSearchQuery(''); setShowSearchResults(false); }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 px-1"
              >
                ✕
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {showSearchResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 flex justify-between items-center">
                <span>Matching Patient Records ({searchResults.length})</span>
                <span className="text-[10px] text-slate-400">Click to open EHR</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {searchResults.map(patient => (
                  <button
                    key={patient.id}
                    onClick={() => {
                      onSelectPatient(patient);
                      setShowSearchResults(false);
                      setSearchQuery('');
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-blue-50/60 flex items-center justify-between transition-colors group"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-800 group-hover:text-blue-700">
                          {patient.firstName} {patient.lastName}
                        </span>
                        <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {patient.mrn}
                        </span>
                        <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          patient.triageLevel === 'immediate' ? 'bg-red-100 text-red-700' :
                          patient.triageLevel === 'urgent' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {patient.triageLevel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {patient.age}y {patient.gender} • {patient.department} • Dr: {patient.primaryDoctor}
                      </p>
                    </div>
                    <span className="text-xs text-blue-600 opacity-0 group-hover:opacity-100 font-medium">
                      View Chart →
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quick Action Buttons & User Profile */}
        <div className="flex items-center gap-2.5">
          
          {/* Quick Import Button */}
          <button
            onClick={onOpenImport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold shadow-xs transition-colors"
            title="Import Excel or CSV patient files"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden sm:inline">Import Excel</span>
          </button>

          {/* Quick New Patient */}
          <button
            onClick={onOpenNewPatient}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold shadow-sm shadow-blue-500/20 transition-all active:scale-95"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Patient</span>
          </button>

          {/* System Clock */}
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
          </div>

          {/* Notifications Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative focus:outline-none"
              title="Hospital Alerts"
            >
              <Bell className="w-4 h-4" />
              {criticalCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
              )}
            </button>

            {/* Notification Popup */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">Live Clinical Alerts</span>
                  <span className="text-[10px] text-blue-600 font-medium cursor-pointer" onClick={() => setShowNotifications(false)}>Close</span>
                </div>
                <div className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                  {criticalCount > 0 ? (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-100 text-xs text-rose-800">
                      <div className="flex items-center gap-1.5 font-bold mb-0.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                        <span>High Risk Triage Alert</span>
                      </div>
                      <p className="text-rose-700">{criticalCount} patient(s) in Immediate Triage require vital signs monitoring.</p>
                    </div>
                  ) : (
                    <div className="p-3 text-center text-xs text-slate-400">
                      All clinical parameters currently stable.
                    </div>
                  )}
                  <div className="p-2 rounded-lg bg-blue-50 border border-blue-100 text-xs text-blue-800">
                    <p className="font-semibold">Excel Batch Engine Ready</p>
                    <p className="text-blue-600 text-[11px]">Direct SheetJS .xlsx & .csv parser online with automatic column mapping.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Role Dropdown */}
          <div className="relative">
            {currentUser ? (
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-all focus:outline-none shadow-2xs"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150'}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-slate-200"
                />
                <div className="text-left hidden md:block">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-slate-800 leading-tight">
                      {currentUser.name}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                      isAdmin 
                        ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                        : 'bg-teal-100 text-teal-800 border border-teal-200'
                    }`}>
                      {isAdmin ? 'Admin' : 'Team Member'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-none truncate max-w-[140px]">{currentUser.title}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 shadow-sm"
              >
                Sign In / Switch
              </button>
            )}

            {/* Persona Switcher & Account Dropdown */}
            {showUserMenu && currentUser && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-2xl p-2 z-50">
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100 mb-2">
                  <p className="text-xs font-bold text-slate-800">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500">{currentUser.email}</p>
                  <div className="mt-1.5 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Privilege:</span>
                    <span className="font-bold text-purple-700 bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">
                      {isAdmin ? 'Full Administrator Access' : 'Team Member / Clinical Staff'}
                    </span>
                  </div>
                </div>

                <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Switch Demo Persona (Role Testing)
                </div>
                <div className="space-y-1 mb-2">
                  {users.map(u => (
                    <button
                      key={u.id}
                      onClick={() => {
                        switchUserPersona(u.id);
                        setShowUserMenu(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                        currentUser.id === u.id 
                          ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/60' 
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${u.role === 'admin' ? 'bg-purple-600' : 'bg-teal-500'}`}></span>
                        <div>
                          <p className="leading-tight">{u.name}</p>
                          <p className="text-[10px] text-slate-400">{u.department}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                        u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-teal-50 text-teal-700'
                      }`}>
                        {u.role === 'admin' ? 'Admin' : 'Member'}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-col gap-1">
                  <button
                    onClick={() => {
                      onOpenAuditLogs();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-700 hover:bg-slate-100 flex items-center gap-2"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
                    <span>View Security Audit Logs</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenAuthModal();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-blue-600 hover:bg-blue-50 flex items-center gap-2 font-medium"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Manage Logins / Add Account</span>
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
