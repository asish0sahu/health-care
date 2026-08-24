import React, { useState } from 'react';
import { X, Lock, Mail, User, ShieldCheck, Activity, Check, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role, Department } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { 
    currentUser, 
    users, 
    loginWithCredentials, 
    loginWithGoogle, 
    signUp, 
    switchUserPersona, 
    logout 
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('team_member');
  const [title, setTitle] = useState('Clinical Specialist');
  const [department, setDepartment] = useState<Department>('General Medicine');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleGoogleLogin = async (customEmail?: string) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await loginWithGoogle(customEmail);
      if (res.success) {
        onClose();
      } else {
        setErrorMsg(res.error || 'Google login failed');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      if (mode === 'signin') {
        const res = await loginWithCredentials(email, password);
        if (res.success) {
          onClose();
        } else {
          setErrorMsg(res.error || 'Login failed');
        }
      } else {
        const res = await signUp({
          name,
          email,
          role,
          title,
          department,
        });
        if (res.success) {
          onClose();
        } else {
          setErrorMsg(res.error || 'Sign up failed');
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="p-6 bg-gradient-to-tr from-slate-900 via-indigo-950 to-blue-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-extrabold tracking-tight">PulseCare Medical Auth</h2>
              <p className="text-xs text-blue-200">Role-Based Healthcare Authentication</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="grid grid-cols-2 bg-slate-100 p-1 border-b border-slate-200 text-xs font-bold text-slate-600">
          <button
            onClick={() => setMode('signin')}
            className={`py-2 rounded-lg transition-colors ${mode === 'signin' ? 'bg-white text-blue-700 shadow-2xs' : 'hover:text-slate-900'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`py-2 rounded-lg transition-colors ${mode === 'signup' ? 'bg-white text-blue-700 shadow-2xs' : 'hover:text-slate-900'}`}
          >
            Create Staff Account
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4 text-xs">
          
          {/* Google Auto-Login Highlight */}
          <div>
            <button
              onClick={() => handleGoogleLogin('asish0sahu84@gmail.com')}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all font-bold text-slate-700 text-xs shadow-2xs active:scale-98"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span>Continue with Google Auto-Login</span>
            </button>
            <div className="flex items-center my-3">
              <div className="flex-1 border-t border-slate-200"></div>
              <span className="px-2 text-[10px] uppercase font-bold text-slate-400">or with password</span>
              <div className="flex-1 border-t border-slate-200"></div>
            </div>
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Emily Thorne, MD"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Role Type *</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as Role)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-purple-900"
                    >
                      <option value="team_member">Team Member (Staff)</option>
                      <option value="admin">Administrator (Admin)</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Department</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value as Department)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                    >
                      {departments.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Professional Title</label>
                  <input
                    type="text"
                    placeholder="e.g. Attending Physician / Resident"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </>
            )}

            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Email Address</label>
              <input
                type="email"
                placeholder="doctor@hospital.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                required
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all active:scale-98"
            >
              {mode === 'signin' ? 'Sign In to PulseCare' : 'Create & Provision Account'}
            </button>
          </form>

          {/* Quick Demo Persona Switcher */}
          <div className="pt-3 border-t border-slate-200">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Instant 1-Click Role Switcher (Live Demo)
            </span>
            <div className="space-y-1.5">
              {users.slice(0, 3).map(u => (
                <button
                  key={u.id}
                  onClick={() => {
                    switchUserPersona(u.id);
                    onClose();
                  }}
                  className={`w-full text-left p-2 rounded-lg text-xs flex items-center justify-between border transition-all ${
                    currentUser?.id === u.id
                      ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${u.role === 'admin' ? 'bg-purple-600' : 'bg-teal-500'}`}></span>
                    <span>{u.name}</span>
                  </div>
                  <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                    u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-teal-100 text-teal-800'
                  }`}>
                    {u.role === 'admin' ? 'Admin' : 'Team Member'}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
