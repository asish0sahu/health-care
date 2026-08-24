import React from 'react';
import { 
  Users, 
  Calendar, 
  BedDouble, 
  AlertTriangle, 
  TrendingUp, 
  FileSpreadsheet, 
  PlusCircle, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  Activity, 
  Stethoscope, 
  ShieldAlert, 
  UserPlus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { Patient, Appointment } from '../types';
import { useAuth } from '../context/AuthContext';

interface DashboardProps {
  patients: Patient[];
  appointments: Appointment[];
  onOpenImport: () => void;
  onOpenNewPatient: () => void;
  onOpenNewAppointment: () => void;
  onSelectPatient: (patient: Patient) => void;
  setActiveView: (view: string) => void;
  onUpdateAppointmentStatus: (id: string, status: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  patients,
  appointments,
  onOpenImport,
  onOpenNewPatient,
  onOpenNewAppointment,
  onSelectPatient,
  setActiveView,
  onUpdateAppointmentStatus,
}) => {
  const { currentUser, isAdmin } = useAuth();

  // Metrics calculations
  const totalPatients = patients.length;
  const admittedPatients = patients.filter(p => p.status === 'admitted' || p.status === 'critical_care').length;
  const criticalPatients = patients.filter(p => p.triageLevel === 'immediate').length;
  const urgentPatients = patients.filter(p => p.triageLevel === 'urgent').length;
  
  // Today's appointments
  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.dateTime.startsWith(todayStr) || true); // demo show all scheduled
  const completedCount = appointments.filter(a => a.status === 'completed').length;
  const pendingCount = appointments.filter(a => a.status === 'scheduled' || a.status === 'in_progress').length;

  // Department distribution data for BarChart
  const deptCounts: Record<string, number> = {};
  patients.forEach(p => {
    deptCounts[p.department] = (deptCounts[p.department] || 0) + 1;
  });

  const departmentData = Object.entries(deptCounts).map(([name, count]) => ({
    name: name.replace(' & ', '\n& '),
    count,
  }));

  // Triage Distribution Data for PieChart
  const triageData = [
    { name: 'Immediate (Red)', value: criticalPatients || 1, color: '#e11d48' },
    { name: 'Urgent (Yellow)', value: urgentPatients || 2, color: '#f59e0b' },
    { name: 'Standard (Green)', value: Math.max(1, totalPatients - criticalPatients - urgentPatients), color: '#10b981' },
  ];

  // 7-day intake simulation trend
  const trendData = [
    { day: 'Mon', admissions: 4, discharges: 2 },
    { day: 'Tue', admissions: 7, discharges: 5 },
    { day: 'Wed', admissions: 5, discharges: 3 },
    { day: 'Thu', admissions: 8, discharges: 6 },
    { day: 'Fri', admissions: 6, discharges: 4 },
    { day: 'Sat', admissions: 3, discharges: 3 },
    { day: 'Sun', admissions: 5, discharges: 2 },
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner / Welcome & Quick Actions */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                isAdmin ? 'bg-purple-500/30 text-purple-200 border border-purple-400/40' : 'bg-teal-500/30 text-teal-200 border border-teal-400/40'
              }`}>
                {isAdmin ? 'Administrator Console' : 'Clinical Care Workspace'}
              </span>
              <span className="text-xs text-slate-400">• High-Reliability Health Operations</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">
              Welcome back, {currentUser?.name}
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Real-time patient telemetry, appointment scheduling, and automated Excel intake processing are active.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenImport}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 transition-all active:scale-95"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Import Excel Records</span>
            </button>
            <button
              onClick={onOpenNewPatient}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-500/25 transition-all active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span>Admit Patient</span>
            </button>
            <button
              onClick={onOpenNewAppointment}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Critical Triage Banner if critical patients exist */}
      {criticalPatients > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-rose-900">
                Immediate Triage Alert: {criticalPatients} Patient{criticalPatients > 1 ? 's' : ''} Require Urgent Observation
              </h4>
              <p className="text-xs text-rose-700 mt-0.5">
                Patients classified under Immediate (Red) triage protocol with acute vital decompensation or severe cardiac/pulmonary symptoms.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveView('patients')}
            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold whitespace-nowrap shadow-xs"
          >
            Review Critical EHRs →
          </button>
        </div>
      )}

      {/* Key Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Patients */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Active Patients</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{totalPatients}</span>
            <span className="text-xs font-semibold text-emerald-600 flex items-center">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +12% this week
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
            <span>{admittedPatients} Admitted</span>
            <span>•</span>
            <span>{totalPatients - admittedPatients} Outpatient</span>
          </div>
        </div>

        {/* Appointments Today */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Today's Schedule</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{appointments.length}</span>
            <span className="text-xs font-semibold text-blue-600">
              {pendingCount} Pending
            </span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs text-slate-500">
            <span className="text-emerald-600 font-semibold">{completedCount} Completed</span>
            <span>•</span>
            <span>{appointments.length - completedCount} In Queue</span>
          </div>
        </div>

        {/* Bed Occupancy Rate */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Bed Occupancy Rate</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <BedDouble className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">84.2%</span>
            <span className="text-xs font-semibold text-amber-600">18 Beds Open</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
              <div className="h-full bg-purple-600 rounded-full" style={{ width: '84.2%' }}></div>
            </div>
            <span className="text-[11px] font-bold text-slate-600">96/114</span>
          </div>
        </div>

        {/* High Risk / Triage Red Alerts */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Triage Acuity</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-rose-600">{criticalPatients + urgentPatients}</span>
            <span className="text-xs font-bold text-slate-500">High / Urgent</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs">
            <span className="text-rose-600 font-bold">{criticalPatients} Immediate</span>
            <span>•</span>
            <span className="text-amber-600 font-bold">{urgentPatients} Urgent</span>
          </div>
        </div>

      </div>

      {/* Interactive Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Volume Chart */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Patient Census by Clinical Department</h3>
              <p className="text-xs text-slate-500">Active inpatient & outpatient records distribution</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700">
              Live Registry
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} interval={0} angle={-15} textAnchor="end" />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} 
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Triage Urgency Distribution */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-sm text-slate-900">Triage Severity Breakdown</h3>
              <Activity className="w-4 h-4 text-slate-400" />
            </div>
            <p className="text-xs text-slate-500 mb-4">Emergency severity index (ESI) stratification</p>
            
            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={triageData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {triageData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            {triageData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-slate-600 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Two Column Grid: Today's Appointments & Recent Patient Admissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Appointments Queue */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Upcoming Clinical Consultations</h3>
              <p className="text-xs text-slate-500">Today's appointments & status manager</p>
            </div>
            <button
              onClick={() => setActiveView('appointments')}
              className="text-xs text-blue-600 font-bold hover:text-blue-800 flex items-center gap-1"
            >
              Full Calendar →
            </button>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {appointments.slice(0, 5).map(apt => (
              <div
                key={apt.id}
                className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-blue-50/40 transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex flex-col items-center justify-center shrink-0 font-bold text-[10px] leading-tight">
                    <span>{new Date(apt.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-800">{apt.patientName}</span>
                      <span className="text-[10px] font-mono px-1 rounded bg-slate-200 text-slate-700">{apt.patientMrn}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {apt.department} • Dr. {apt.doctorName} • {apt.room}
                    </p>
                    <p className="text-[11px] text-slate-600 italic mt-0.5">"{apt.chiefComplaint}"</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    apt.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                    apt.status === 'in_progress' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                    apt.status === 'checked_in' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {apt.status.replace('_', ' ')}
                  </span>

                  {apt.status === 'scheduled' && (
                    <button
                      onClick={() => onUpdateAppointmentStatus(apt.id, 'in_progress')}
                      className="text-[10px] font-bold text-blue-600 hover:text-blue-800 underline"
                    >
                      Start Consult
                    </button>
                  )}
                  {apt.status === 'in_progress' && (
                    <button
                      onClick={() => onUpdateAppointmentStatus(apt.id, 'completed')}
                      className="text-[10px] font-bold text-emerald-600 hover:text-emerald-800 underline"
                    >
                      Mark Done ✓
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Patient Admissions */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Recent Inpatient Admissions</h3>
              <p className="text-xs text-slate-500">Live EHR records and triage indicators</p>
            </div>
            <button
              onClick={() => setActiveView('patients')}
              className="text-xs text-blue-600 font-bold hover:text-blue-800 flex items-center gap-1"
            >
              All Patients ({totalPatients}) →
            </button>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
            {patients.slice(0, 5).map(patient => {
              const latestVital = patient.vitalsHistory?.[0];
              return (
                <div
                  key={patient.id}
                  onClick={() => onSelectPatient(patient)}
                  className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-blue-50/60 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                      patient.gender === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {patient.firstName[0]}{patient.lastName[0]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-800 group-hover:text-blue-700">
                          {patient.firstName} {patient.lastName}
                        </span>
                        <span className="text-[10px] font-mono px-1 rounded bg-slate-200 text-slate-700">{patient.mrn}</span>
                        <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                          patient.triageLevel === 'immediate' ? 'bg-red-100 text-red-700' :
                          patient.triageLevel === 'urgent' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {patient.triageLevel}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {patient.age}y • {patient.department} • Room {patient.roomNumber || 'N/A'}
                      </p>
                      {patient.diagnoses?.length > 0 && (
                        <p className="text-[11px] text-slate-600 truncate max-w-xs mt-0.5 font-medium">
                          Dx: {patient.diagnoses.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    {latestVital ? (
                      <div className="text-[11px] text-slate-600">
                        <span className="font-mono font-bold text-slate-900">{latestVital.bloodPressureSys}/{latestVital.bloodPressureDia}</span> mmHg
                        <div className="text-[10px] text-slate-400">HR: {latestVital.heartRate} bpm</div>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400">No vitals</span>
                    )}
                    <span className="text-[10px] font-semibold text-blue-600 mt-1 inline-block">
                      View Chart →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
};
