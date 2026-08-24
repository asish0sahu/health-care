import React, { useState } from 'react';
import { 
  ShieldCheck, 
  UserPlus, 
  Users, 
  Key, 
  Check, 
  X, 
  Mail, 
  Phone, 
  Sparkles, 
  UserCheck,
  ShieldAlert,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Role, User, Department } from '../types';

export const TeamManagementPage: React.FC = () => {
  const { users, currentUser, updateRole, inviteTeamMember, isAdmin } = useAuth();
  
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<Role>('team_member');
  const [inviteTitle, setInviteTitle] = useState('Clinical Specialist');
  const [inviteDept, setInviteDept] = useState<Department>('General Medicine');
  const [invitePhone, setInvitePhone] = useState('+1 (555) 000-0000');

  const adminCount = users.filter(u => u.role === 'admin').length;
  const teamMemberCount = users.filter(u => u.role === 'team_member').length;

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) return;

    inviteTeamMember({
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      title: inviteTitle,
      department: inviteDept,
      phone: invitePhone,
      isGoogleAccount: inviteEmail.includes('gmail'),
    });

    setShowInviteModal(false);
    setInviteName('');
    setInviteEmail('');
  };

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight">
              Clinical Team & Role-Based Access Control (RBAC)
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
              {adminCount} Admins • {teamMemberCount} Team Members
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Enforce role boundaries, configure administrative oversight, and manage medical staff access.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowInviteModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm shadow-purple-600/30 transition-all active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Staff Member</span>
          </button>
        )}
      </div>

      {/* Role Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Administrator Role Info */}
        <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-purple-950">Administrator Role</h3>
                <span className="text-xs text-purple-700 font-semibold">{adminCount} Active Administrators</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-200 text-purple-900 text-[10px] font-extrabold uppercase">
              Full Governance
            </span>
          </div>
          <p className="text-xs text-purple-900/80 mt-2 mb-3">
            Administrators have executive oversight across all hospital departments, can delete EHR records, adjust staff roles, manage system settings, and inspect security audit logs.
          </p>
          <div className="space-y-1 text-xs text-purple-950 font-medium">
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-purple-600" /> Patient Ingestion & Excel Batch Import</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-purple-600" /> EHR Record Deletion & Discharge Override</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-purple-600" /> Staff Role Promotion / Demotion</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-purple-600" /> Security Audit Log Inspection</div>
          </div>
        </div>

        {/* Team Member Role Info */}
        <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-teal-950">Team Member Role</h3>
                <span className="text-xs text-teal-700 font-semibold">{teamMemberCount} Active Members</span>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-200 text-teal-900 text-[10px] font-extrabold uppercase">
              Clinical Access
            </span>
          </div>
          <p className="text-xs text-teal-900/80 mt-2 mb-3">
            Physicians, Resident Doctors, Staff Nurses, and Lab Techs who manage active patient consultations, log vital signs, write prescriptions, and import spreadsheets.
          </p>
          <div className="space-y-1 text-xs text-teal-950 font-medium">
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-teal-600" /> Admit & Update Patient Health Charts</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-teal-600" /> Excel & CSV Automated Intake</div>
            <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-teal-600" /> Record Telemetry & Prescribe Drugs</div>
            <div className="flex items-center gap-1.5"><X className="w-3.5 h-3.5 text-rose-500" /> Restrictive: Cannot Delete Patients or Change Roles</div>
          </div>
        </div>

      </div>

      {/* Staff Directory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
          <h3 className="font-bold text-sm text-slate-900">Hospital Medical Personnel Directory</h3>
          <span className="text-xs text-slate-500">{users.length} Registered Healthcare Providers</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase font-bold border-b border-slate-200">
                <th className="py-3 px-4">Staff Member</th>
                <th className="py-3 px-3">Role Designation</th>
                <th className="py-3 px-3">Clinical Department</th>
                <th className="py-3 px-3">Contact</th>
                <th className="py-3 px-3">Auth Provider</th>
                <th className="py-3 px-4 text-right">Role Governance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {users.map(user => {
                const isUserAdmin = user.role === 'admin';
                return (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                    
                    {/* User Info */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={user.avatarUrl || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150'}
                          alt={user.name}
                          className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200"
                        />
                        <div>
                          <div className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                            <span>{user.name}</span>
                            {currentUser?.id === user.id && (
                              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded">You</span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500">{user.title}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role Badge */}
                    <td className="py-3.5 px-3">
                      <span className={`inline-block text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        isUserAdmin
                          ? 'bg-purple-100 text-purple-800 border border-purple-200'
                          : 'bg-teal-100 text-teal-800 border border-teal-200'
                      }`}>
                        {isUserAdmin ? 'Administrator' : 'Team Member'}
                      </span>
                    </td>

                    {/* Department */}
                    <td className="py-3.5 px-3">
                      <span className="font-semibold text-slate-800">{user.department}</span>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-3">
                      <p className="text-slate-800">{user.email}</p>
                      <p className="text-[10px] text-slate-400">{user.phone}</p>
                    </td>

                    {/* Auth */}
                    <td className="py-3.5 px-3">
                      {user.isGoogleAccount ? (
                        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                          <span className="text-blue-500">G</span> Google Auth
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          Credentials
                        </span>
                      )}
                    </td>

                    {/* Role Control */}
                    <td className="py-3.5 px-4 text-right">
                      {isAdmin ? (
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => updateRole(user.id, isUserAdmin ? 'team_member' : 'admin')}
                            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                              isUserAdmin
                                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
                            }`}
                          >
                            {isUserAdmin ? 'Demote to Team Member' : 'Promote to Admin'}
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">Admin Protected</span>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-purple-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus className="w-5 h-5" />
                <h3 className="font-bold text-sm">Add Medical Staff Member</h3>
              </div>
              <button onClick={() => setShowInviteModal(false)} className="text-purple-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSendInvite} className="p-6 space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Robert Lang, MD"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. robert.lang@hospital.org"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Assign Role</label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as Role)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                  >
                    <option value="team_member">Team Member</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Department</label>
                  <select
                    value={inviteDept}
                    onChange={(e) => setInviteDept(e.target.value as Department)}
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
                  placeholder="e.g. Attending Cardiologist, Staff Nurse"
                  value={inviteTitle}
                  onChange={(e) => setInviteTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-lg shadow-sm"
                >
                  Confirm & Provision
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
