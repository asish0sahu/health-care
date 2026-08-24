import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  FileSpreadsheet, 
  Download, 
  PlusCircle, 
  Sparkles, 
  AlertTriangle, 
  Trash2, 
  Eye, 
  FileText, 
  Heart, 
  Activity, 
  ShieldAlert, 
  CheckCircle,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { Patient, Department, TriageLevel, PatientStatus } from '../types';
import { useAuth } from '../context/AuthContext';
import { exportPatientsToExcel } from '../services/excelService';

interface PatientsPageProps {
  patients: Patient[];
  onSelectPatient: (patient: Patient) => void;
  onOpenImport: () => void;
  onOpenNewPatient: () => void;
  onDeletePatient: (patientId: string) => void;
  onOpenAiAssistant: (patient: Patient) => void;
  onOpenPrescription: (patient: Patient) => void;
  onScheduleForPatient: (patient: Patient) => void;
}

export const PatientsPage: React.FC<PatientsPageProps> = ({
  patients,
  onSelectPatient,
  onOpenImport,
  onOpenNewPatient,
  onDeletePatient,
  onOpenAiAssistant,
  onOpenPrescription,
  onScheduleForPatient,
}) => {
  const { isAdmin, canDeletePatients } = useAuth();
  
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedTriage, setSelectedTriage] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedBlood, setSelectedBlood] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  // Filtering
  const filteredPatients = patients.filter(patient => {
    const q = search.toLowerCase();
    const matchesSearch = 
      `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(q) ||
      patient.mrn.toLowerCase().includes(q) ||
      patient.primaryDoctor.toLowerCase().includes(q) ||
      patient.diagnoses.some(d => d.toLowerCase().includes(q)) ||
      patient.allergies.some(a => a.toLowerCase().includes(q));

    const matchesDept = selectedDept === 'all' || patient.department === selectedDept;
    const matchesTriage = selectedTriage === 'all' || patient.triageLevel === selectedTriage;
    const matchesStatus = selectedStatus === 'all' || patient.status === selectedStatus;
    const matchesBlood = selectedBlood === 'all' || patient.bloodGroup === selectedBlood;

    return matchesSearch && matchesDept && matchesTriage && matchesStatus && matchesBlood;
  });

  const handleExport = (format: 'xlsx' | 'csv') => {
    exportPatientsToExcel(filteredPatients, format, `PulseCare_Patients_${selectedDept !== 'all' ? selectedDept : 'All'}`);
  };

  return (
    <div className="space-y-5">
      
      {/* Header with Title & Primary Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight">
              Patient Health Records (EHR)
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-extrabold">
              {filteredPatients.length} Active Records
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Track clinical metrics, vital sign trends, diagnoses, and medical histories.
          </p>
        </div>

        {/* Action Buttons: Import, Export, Add */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Excel Import Highlight Button */}
          <button
            onClick={onOpenImport}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-600/30 transition-all active:scale-95 cursor-pointer"
            title="Import Excel (.xlsx/.xls/.csv) files with automatic column mapping"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Import Excel / CSV</span>
          </button>

          {/* Export Dropdown */}
          <div className="relative group">
            <button
              onClick={() => handleExport('xlsx')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export ({filteredPatients.length})</span>
            </button>
          </div>

          {/* New Patient Button */}
          <button
            onClick={onOpenNewPatient}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-600/30 transition-all active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Patient</span>
          </button>

          {/* View Toggle */}
          <div className="hidden lg:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setViewMode('table')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              Cards
            </button>
          </div>

        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center gap-3">
        
        {/* Search Input */}
        <div className="flex-1 min-w-[220px] relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, MRN, diagnosis, allergy, or doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
          />
        </div>

        {/* Department Filter */}
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Departments</option>
          {departments.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        {/* Triage Level Filter */}
        <select
          value={selectedTriage}
          onChange={(e) => setSelectedTriage(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Triage Levels</option>
          <option value="immediate">Immediate (Red)</option>
          <option value="urgent">Urgent (Yellow)</option>
          <option value="standard">Standard (Green)</option>
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="admitted">Admitted</option>
          <option value="outpatient">Outpatient</option>
          <option value="critical_care">Critical Care</option>
          <option value="discharged">Discharged</option>
        </select>

        {/* Blood Group Filter */}
        <select
          value={selectedBlood}
          onChange={(e) => setSelectedBlood(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 font-medium focus:bg-white outline-none"
        >
          <option value="all">All Blood Groups</option>
          {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(b => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>

        {(search || selectedDept !== 'all' || selectedTriage !== 'all' || selectedStatus !== 'all' || selectedBlood !== 'all') && (
          <button
            onClick={() => {
              setSearch('');
              setSelectedDept('all');
              setSelectedTriage('all');
              setSelectedStatus('all');
              setSelectedBlood('all');
            }}
            className="text-xs text-rose-600 font-semibold hover:underline px-2"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Patient Records Display */}
      {filteredPatients.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-2xs">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">No Matching Patient Records</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-4">
            Try adjusting your search query or filters, or import fresh patient records from your Excel database.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={onOpenImport}
              className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 shadow-sm"
            >
              Import Excel File (.xlsx)
            </button>
            <button
              onClick={onOpenNewPatient}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 shadow-sm"
            >
              Add New Patient
            </button>
          </div>
        </div>
      ) : viewMode === 'table' ? (
        
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4">Patient & MRN</th>
                  <th className="py-3 px-3">Triage / Status</th>
                  <th className="py-3 px-3">Age / Blood</th>
                  <th className="py-3 px-3">Department & Doctor</th>
                  <th className="py-3 px-3">Room / Bed</th>
                  <th className="py-3 px-3">Latest Vitals</th>
                  <th className="py-3 px-3">Allergies & Diagnoses</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredPatients.map(patient => {
                  const latestVital = patient.vitalsHistory?.[0];
                  return (
                    <tr 
                      key={patient.id} 
                      className="hover:bg-blue-50/40 transition-colors group cursor-pointer"
                      onClick={() => onSelectPatient(patient)}
                    >
                      {/* Patient Name & MRN */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                            patient.gender === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {patient.firstName[0]}{patient.lastName[0]}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 group-hover:text-blue-700 text-xs">
                              {patient.firstName} {patient.lastName}
                            </div>
                            <div className="font-mono text-[10px] text-slate-500">
                              {patient.mrn}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Triage & Status */}
                      <td className="py-3.5 px-3">
                        <div className="space-y-1">
                          <span className={`inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            patient.triageLevel === 'immediate' ? 'bg-red-100 text-red-800 border border-red-200' :
                            patient.triageLevel === 'urgent' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                            'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          }`}>
                            {patient.triageLevel}
                          </span>
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">
                            {patient.status.replace('_', ' ')}
                          </div>
                        </div>
                      </td>

                      {/* Age / Blood */}
                      <td className="py-3.5 px-3">
                        <span className="font-semibold text-slate-900">{patient.age}y</span> • {patient.gender[0]}
                        <div className="text-[10px] font-bold text-rose-600">{patient.bloodGroup}</div>
                      </td>

                      {/* Department & Doctor */}
                      <td className="py-3.5 px-3">
                        <div className="font-semibold text-slate-800">{patient.department}</div>
                        <div className="text-[10px] text-slate-500 truncate max-w-[130px]">{patient.primaryDoctor}</div>
                      </td>

                      {/* Room & Bed */}
                      <td className="py-3.5 px-3">
                        <div className="font-mono font-medium text-slate-800">{patient.roomNumber || 'Outpatient'}</div>
                        {patient.bedNumber && <div className="text-[10px] text-slate-400">Bed: {patient.bedNumber}</div>}
                      </td>

                      {/* Latest Vitals */}
                      <td className="py-3.5 px-3">
                        {latestVital ? (
                          <div className="space-y-0.5">
                            <div className="font-mono font-bold text-slate-800 text-[11px]">
                              {latestVital.bloodPressureSys}/{latestVital.bloodPressureDia} <span className="text-[10px] font-normal text-slate-400">mmHg</span>
                            </div>
                            <div className="text-[10px] text-slate-500">
                              HR: <span className="font-semibold">{latestVital.heartRate}</span> bpm • SpO2: <span className="font-semibold">{latestVital.spo2}%</span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">No vitals logged</span>
                        )}
                      </td>

                      {/* Allergies & Diagnoses */}
                      <td className="py-3.5 px-3">
                        {patient.allergies?.length > 0 && (
                          <div className="flex items-center gap-1 text-[10px] text-rose-700 font-bold mb-0.5">
                            <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
                            <span className="truncate max-w-[130px]">{patient.allergies.join(', ')}</span>
                          </div>
                        )}
                        <div className="text-[11px] text-slate-600 truncate max-w-[150px]">
                          {patient.diagnoses?.join(', ') || 'No active Dx'}
                        </div>
                      </td>

                      {/* Action Buttons */}
                      <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectPatient(patient)}
                            className="p-1.5 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            title="View Full Patient EHR Chart"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onOpenAiAssistant(patient)}
                            className="p-1.5 rounded-lg text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition-colors"
                            title="AI Clinical Reasoning & Summary"
                          >
                            <Sparkles className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onScheduleForPatient(patient)}
                            className="p-1.5 rounded-lg text-blue-600 hover:text-blue-800 hover:bg-blue-50 transition-colors"
                            title="Schedule Consultation"
                          >
                            <Calendar className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onOpenPrescription(patient)}
                            className="p-1.5 rounded-lg text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
                            title="Generate Printable Prescription"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          {/* Admin Only Delete */}
                          {canDeletePatients && (
                            deleteConfirmId === patient.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => {
                                    onDeletePatient(patient.id);
                                    setDeleteConfirmId(null);
                                  }}
                                  className="px-2 py-1 rounded bg-rose-600 text-white text-[10px] font-bold hover:bg-rose-700"
                                >
                                  Confirm
                                </button>
                                <button
                                  onClick={() => setDeleteConfirmId(null)}
                                  className="px-1.5 py-1 text-[10px] text-slate-400 hover:text-slate-600"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirmId(patient.id)}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                title="Delete Record (Admin)"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      ) : (

        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.map(patient => {
            const latestVital = patient.vitalsHistory?.[0];
            return (
              <div
                key={patient.id}
                onClick={() => onSelectPatient(patient)}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                        patient.gender === 'Female' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {patient.firstName[0]}{patient.lastName[0]}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-700">
                          {patient.firstName} {patient.lastName}
                        </h3>
                        <p className="text-xs font-mono text-slate-500">{patient.mrn}</p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      patient.triageLevel === 'immediate' ? 'bg-red-100 text-red-800' :
                      patient.triageLevel === 'urgent' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {patient.triageLevel}
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Department:</span>
                      <span className="font-semibold text-slate-800">{patient.department}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Attending Doctor:</span>
                      <span className="font-medium text-slate-700">{patient.primaryDoctor}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Room / Bed:</span>
                      <span className="font-mono text-slate-700">{patient.roomNumber || 'Outpatient'} - {patient.bedNumber || 'N/A'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Blood Group / Age:</span>
                      <span className="font-bold text-rose-600">{patient.bloodGroup} • {patient.age}y ({patient.gender})</span>
                    </div>
                  </div>

                  {/* Vitals Snapshot */}
                  {latestVital && (
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 mb-3 text-xs flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">BP</span>
                        <p className="font-mono font-bold text-slate-800">{latestVital.bloodPressureSys}/{latestVital.bloodPressureDia}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">HR</span>
                        <p className="font-mono font-bold text-slate-800">{latestVital.heartRate} bpm</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase font-bold">SpO2</span>
                        <p className="font-mono font-bold text-slate-800">{latestVital.spo2}%</p>
                      </div>
                    </div>
                  )}

                  {patient.allergies?.length > 0 && (
                    <div className="mb-3 p-2 rounded-lg bg-rose-50 border border-rose-100 text-[11px] text-rose-700 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      <span className="truncate">Allergies: {patient.allergies.join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onSelectPatient(patient)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800"
                  >
                    View Chart →
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onOpenAiAssistant(patient)}
                      className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50"
                      title="AI Clinical Reasoning"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenPrescription(patient)}
                      className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50"
                      title="Prescription"
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
