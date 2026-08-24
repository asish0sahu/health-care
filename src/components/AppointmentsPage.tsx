import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Plus, 
  Search, 
  CheckCircle2, 
  PlayCircle, 
  XCircle, 
  Filter, 
  AlertCircle,
  Stethoscope,
  ChevronRight
} from 'lucide-react';
import { Appointment, Patient, AppointmentStatus, Department } from '../types';
import { useAuth } from '../context/AuthContext';

interface AppointmentsPageProps {
  appointments: Appointment[];
  patients: Patient[];
  onUpdateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  onOpenNewAppointment: () => void;
  onSelectPatientByMrn: (mrn: string) => void;
}

export const AppointmentsPage: React.FC<AppointmentsPageProps> = ({
  appointments,
  patients,
  onUpdateAppointmentStatus,
  onOpenNewAppointment,
  onSelectPatientByMrn,
}) => {
  const { currentUser, isAdmin } = useAuth();
  
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDept, setFilterDept] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = appointments.filter(apt => {
    const q = search.toLowerCase();
    const matchesSearch = 
      apt.patientName.toLowerCase().includes(q) ||
      apt.patientMrn.toLowerCase().includes(q) ||
      apt.doctorName.toLowerCase().includes(q) ||
      apt.chiefComplaint.toLowerCase().includes(q);

    const matchesStatus = filterStatus === 'all' || apt.status === filterStatus;
    const matchesDept = filterDept === 'all' || apt.department === filterDept;

    return matchesSearch && matchesStatus && matchesDept;
  });

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight">
              Clinical Appointments & Consultations
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">
              {appointments.length} In Queue
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage outpatient consults, triage queues, physician calendars, and room assignments.
          </p>
        </div>

        <button
          onClick={onOpenNewAppointment}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-600/30 transition-all active:scale-95 whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule New Consult</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center gap-3">
        
        <div className="flex-1 min-w-[200px] relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by patient, MRN, physician, or reason..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="scheduled">Scheduled</option>
          <option value="checked_in">Checked In</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Departments</option>
          {departments.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {(search || filterStatus !== 'all' || filterDept !== 'all') && (
          <button
            onClick={() => {
              setSearch('');
              setFilterStatus('all');
              setFilterDept('all');
            }}
            className="text-xs text-rose-600 font-semibold hover:underline px-2"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Appointments List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(apt => (
          <div
            key={apt.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 font-bold flex flex-col items-center justify-center text-[10px] leading-tight shrink-0 border border-blue-100">
                    <Clock className="w-3.5 h-3.5 mb-0.5 text-blue-600" />
                    <span>{new Date(apt.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div>
                    <h3 
                      onClick={() => onSelectPatientByMrn(apt.patientMrn)}
                      className="font-bold text-sm text-slate-900 hover:text-blue-600 cursor-pointer"
                    >
                      {apt.patientName}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-500">{apt.patientMrn}</p>
                  </div>
                </div>

                <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                  apt.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                  apt.status === 'in_progress' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                  apt.status === 'checked_in' ? 'bg-blue-100 text-blue-800' : 
                  apt.status === 'cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-700'
                }`}>
                  {apt.status.replace('_', ' ')}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 mb-3">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Department:</span>
                  <span className="font-semibold text-slate-800">{apt.department}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Attending Doctor:</span>
                  <span className="font-medium text-slate-700">{apt.doctorName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Location / Room:</span>
                  <span className="font-mono text-slate-700">{apt.room}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Duration:</span>
                  <span className="text-slate-700">{apt.durationMinutes} mins ({apt.type})</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 mb-4">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Reason for Consult</span>
                <p className="italic">"{apt.chiefComplaint}"</p>
              </div>
            </div>

            {/* Quick Status Workflow Controller */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Update Status:</span>
              <div className="flex items-center gap-1.5">
                {apt.status === 'scheduled' && (
                  <button
                    onClick={() => onUpdateAppointmentStatus(apt.id, 'checked_in')}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-colors"
                  >
                    Check In
                  </button>
                )}
                {apt.status === 'checked_in' && (
                  <button
                    onClick={() => onUpdateAppointmentStatus(apt.id, 'in_progress')}
                    className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-xs font-bold transition-colors"
                  >
                    Begin Consult
                  </button>
                )}
                {apt.status === 'in_progress' && (
                  <button
                    onClick={() => onUpdateAppointmentStatus(apt.id, 'completed')}
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-bold transition-colors"
                  >
                    Complete ✓
                  </button>
                )}
                {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                  <button
                    onClick={() => onUpdateAppointmentStatus(apt.id, 'cancelled')}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Cancel Appointment"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
