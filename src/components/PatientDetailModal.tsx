import React, { useState, useEffect } from 'react';
import { 
  X, 
  Activity, 
  Heart, 
  Sparkles, 
  Pill, 
  FlaskConical, 
  FileText, 
  Plus, 
  AlertTriangle, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Clock, 
  Calendar,
  Send,
  RefreshCw,
  CheckCircle2,
  Share2
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Patient, VitalSign, Medication, LabResult } from '../types';
import { useAuth } from '../context/AuthContext';
import { requestClinicalAIAnalysis, ClinicalAnalysisResult } from '../services/geminiService';

interface PatientDetailModalProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePatient: (updatedPatient: Patient) => void;
  onOpenPrescription: (patient: Patient) => void;
  onScheduleAppointment: (patient: Patient) => void;
}

export const PatientDetailModal: React.FC<PatientDetailModalProps> = ({
  patient,
  isOpen,
  onClose,
  onUpdatePatient,
  onOpenPrescription,
  onScheduleAppointment,
}) => {
  const { currentUser, isAdmin } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'overview' | 'vitals' | 'medications' | 'labs' | 'ai_copilot'>('overview');
  
  // Vitals form state
  const [showAddVitals, setShowAddVitals] = useState(false);
  const [bpSys, setBpSys] = useState(120);
  const [bpDia, setBpDia] = useState(80);
  const [hr, setHr] = useState(75);
  const [spo2, setSpo2] = useState(98);
  const [temp, setTemp] = useState(98.6);
  const [respRate, setRespRate] = useState(16);
  const [vitalNotes, setVitalNotes] = useState('');

  // Medication form state
  const [showAddMed, setShowAddMed] = useState(false);
  const [medName, setMedName] = useState('');
  const [medDosage, setMedDosage] = useState('');
  const [medFreq, setMedFreq] = useState('Once daily');

  // AI Copilot state
  const [aiResult, setAiResult] = useState<ClinicalAnalysisResult | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [aiQuery, setAiQuery] = useState('');

  useEffect(() => {
    if (patient && activeTab === 'ai_copilot' && !aiResult) {
      handleRunAiAnalysis();
    }
  }, [activeTab, patient]);

  if (!isOpen || !patient) return null;

  const handleRunAiAnalysis = async (customQuestion?: string) => {
    setIsLoadingAi(true);
    try {
      const res = await requestClinicalAIAnalysis(patient, customQuestion || aiQuery);
      setAiResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleSaveVital = (e: React.FormEvent) => {
    e.preventDefault();
    const newVital: VitalSign = {
      id: `v-${Date.now()}`,
      timestamp: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      bloodPressureSys: Number(bpSys),
      bloodPressureDia: Number(bpDia),
      heartRate: Number(hr),
      spo2: Number(spo2),
      temperature: Number(temp),
      respiratoryRate: Number(respRate),
      recordedBy: currentUser?.name || 'Staff Specialist',
      notes: vitalNotes || 'Shift vitals check',
    };

    const updated: Patient = {
      ...patient,
      vitalsHistory: [newVital, ...(patient.vitalsHistory || [])],
      updatedAt: new Date().toISOString(),
    };

    onUpdatePatient(updated);
    setShowAddVitals(false);
    setVitalNotes('');
  };

  const handleAddMedication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!medName.trim()) return;

    const newMed: Medication = {
      id: `med-${Date.now()}`,
      name: medName.trim(),
      dosage: medDosage.trim() || 'Standard dose',
      frequency: medFreq,
      route: 'Oral',
      startDate: new Date().toISOString().split('T')[0],
      prescribedBy: currentUser?.name || 'Attending Physician',
      active: true,
    };

    const updated: Patient = {
      ...patient,
      medications: [...(patient.medications || []), newMed],
      updatedAt: new Date().toISOString(),
    };

    onUpdatePatient(updated);
    setShowAddMed(false);
    setMedName('');
    setMedDosage('');
  };

  const latestVital = patient.vitalsHistory?.[0];

  // Recharts formatted vitals history
  const vitalsChartData = (patient.vitalsHistory || [])
    .slice()
    .reverse()
    .map(v => ({
      time: v.timestamp.split(' ')[0] || v.timestamp,
      sys: v.bloodPressureSys,
      dia: v.bloodPressureDia,
      hr: v.heartRate,
      spo2: v.spo2,
    }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-extrabold text-base shadow-md ${
              patient.gender === 'Female' ? 'bg-pink-600 text-white' : 'bg-blue-600 text-white'
            }`}>
              {patient.firstName[0]}{patient.lastName[0]}
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-extrabold tracking-tight">
                  {patient.firstName} {patient.lastName}
                </h2>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  {patient.mrn}
                </span>
                <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                  patient.triageLevel === 'immediate' ? 'bg-red-500/20 text-red-300 border border-red-500/40' :
                  patient.triageLevel === 'urgent' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
                  'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                }`}>
                  {patient.triageLevel} Triage
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {patient.age} yrs • {patient.gender} • Blood Group: <span className="text-rose-400 font-bold">{patient.bloodGroup}</span> • Ward: {patient.department} (Room {patient.roomNumber || 'Outpatient'})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onScheduleAppointment(patient)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consult</span>
            </button>
            <button
              onClick={() => onOpenPrescription(patient)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Prescription</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-bold text-slate-600 overflow-x-auto">
          <div className="flex items-center gap-2">
            {[
              { id: 'overview', label: 'EHR Summary & Intake', icon: User },
              { id: 'vitals', label: `Vitals & Telemetry (${patient.vitalsHistory?.length || 0})`, icon: Activity },
              { id: 'medications', label: `Medications (${patient.medications?.length || 0})`, icon: Pill },
              { id: 'labs', label: `Diagnostic Labs (${patient.labResults?.length || 0})`, icon: FlaskConical },
              { id: 'ai_copilot', label: 'Gemini AI Copilot', icon: Sparkles, badge: 'Smart AI' },
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-3 px-3 border-b-2 transition-all whitespace-nowrap ${
                    isActive
                      ? 'border-blue-600 text-blue-600 font-extrabold'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                  {tab.badge && (
                    <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700 uppercase">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
            Admitted: {patient.admissionDate || 'Today'}
          </span>
        </div>

        {/* Modal Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Allergies Critical Alert if present */}
              {patient.allergies?.length > 0 && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
                    <div>
                      <span className="font-bold">KNOWN CLINICAL ALLERGIES:</span>
                      <p className="font-semibold text-rose-700 mt-0.5">{patient.allergies.join(', ')}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-rose-200 text-rose-900 font-extrabold text-[10px] uppercase">
                    High Precaution
                  </span>
                </div>
              )}

              {/* Patient Core Profile Card */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Contact & Demographics */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-blue-600" />
                    <span>Demographics & Contact</span>
                  </h4>
                  <div className="space-y-1.5 text-slate-600">
                    <p><span className="text-slate-400">Phone:</span> <span className="font-semibold text-slate-800">{patient.phone}</span></p>
                    <p><span className="text-slate-400">Email:</span> <span className="font-semibold text-slate-800">{patient.email}</span></p>
                    <p><span className="text-slate-400">Address:</span> <span className="font-semibold text-slate-800">{patient.address}</span></p>
                    <p><span className="text-slate-400">DOB:</span> <span className="font-semibold text-slate-800">{patient.dateOfBirth} ({patient.age}y)</span></p>
                    <p><span className="text-slate-400">Emergency Contact:</span> <span className="font-semibold text-slate-800">{patient.emergencyContactName} ({patient.emergencyContactPhone})</span></p>
                  </div>
                </div>

                {/* Insurance & Admission */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-purple-600" />
                    <span>Coverage & Admission</span>
                  </h4>
                  <div className="space-y-1.5 text-slate-600">
                    <p><span className="text-slate-400">Insurance Provider:</span> <span className="font-semibold text-slate-800">{patient.insuranceProvider}</span></p>
                    <p><span className="text-slate-400">Policy #:</span> <span className="font-mono font-semibold text-slate-800">{patient.insurancePolicyNumber}</span></p>
                    <p><span className="text-slate-400">Admission Date:</span> <span className="font-semibold text-slate-800">{patient.admissionDate}</span></p>
                    <p><span className="text-slate-400">Attending Physician:</span> <span className="font-semibold text-blue-600">{patient.primaryDoctor}</span></p>
                    <p><span className="text-slate-400">Bed Allocation:</span> <span className="font-semibold text-slate-800">Room {patient.roomNumber} / Bed {patient.bedNumber}</span></p>
                  </div>
                </div>

                {/* Vitals Snapshot */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-rose-600" />
                      <span>Latest Vital Signs</span>
                    </h4>
                    <button
                      onClick={() => setShowAddVitals(true)}
                      className="text-[10px] font-bold text-blue-600 hover:underline"
                    >
                      + Log Vitals
                    </button>
                  </div>
                  {latestVital ? (
                    <div className="space-y-1 text-slate-600">
                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span>Blood Pressure:</span>
                        <span className="font-mono font-bold text-slate-900">{latestVital.bloodPressureSys}/{latestVital.bloodPressureDia} mmHg</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span>Heart Rate / Pulse:</span>
                        <span className="font-mono font-bold text-slate-900">{latestVital.heartRate} bpm</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-slate-200/60">
                        <span>Oxygen Saturation (SpO2):</span>
                        <span className="font-mono font-bold text-slate-900">{latestVital.spo2}%</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>Temperature:</span>
                        <span className="font-mono font-bold text-slate-900">{latestVital.temperature}°F</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-400 italic">No vitals logged yet.</p>
                  )}
                </div>

              </div>

              {/* Active Diagnoses & Clinical Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">
                    Confirmed & Working Diagnoses
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {patient.diagnoses?.map((dx, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
                        {dx}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">
                    Attending Physician Intake Notes
                  </h4>
                  <p className="text-xs text-slate-700 leading-relaxed italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                    "{patient.clinicalNotes || 'No specific intake notes entered.'}"
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: VITALS & TELEMETRY */}
          {activeTab === 'vitals' && (
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Vital Signs History & Hemodynamic Trend</h3>
                  <p className="text-xs text-slate-500">Tracking BP, Heart Rate, and Oxygenation levels</p>
                </div>
                <button
                  onClick={() => setShowAddVitals(!showAddVitals)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{showAddVitals ? 'Cancel' : 'Record New Vital Signs'}</span>
                </button>
              </div>

              {/* Add Vitals Inline Form */}
              {showAddVitals && (
                <form onSubmit={handleSaveVital} className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3">
                  <h4 className="font-bold text-xs text-blue-900 uppercase tracking-wider">Log Clinical Vital Entry</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Sys BP (mmHg)</label>
                      <input
                        type="number"
                        value={bpSys}
                        onChange={(e) => setBpSys(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Dia BP (mmHg)</label>
                      <input
                        type="number"
                        value={bpDia}
                        onChange={(e) => setBpDia(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">HR (bpm)</label>
                      <input
                        type="number"
                        value={hr}
                        onChange={(e) => setHr(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">SpO2 (%)</label>
                      <input
                        type="number"
                        value={spo2}
                        onChange={(e) => setSpo2(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Temp (°F)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={temp}
                        onChange={(e) => setTemp(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Resp Rate</label>
                      <input
                        type="number"
                        value={respRate}
                        onChange={(e) => setRespRate(Number(e.target.value))}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Optional clinical observations or nurse shift notes..."
                      value={vitalNotes}
                      onChange={(e) => setVitalNotes(e.target.value)}
                      className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddVitals(false)}
                      className="px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs"
                    >
                      Save Vital Entry
                    </button>
                  </div>
                </form>
              )}

              {/* Vitals Trend Chart */}
              {vitalsChartData.length > 0 && (
                <div className="bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-800 block mb-3">Telemetry Progression Chart</span>
                  <div className="h-56 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={vitalsChartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                        <YAxis tick={{ fontSize: 11 }} />
                        <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                        <Line type="monotone" dataKey="sys" stroke="#3b82f6" strokeWidth={2} name="Systolic BP" />
                        <Line type="monotone" dataKey="dia" stroke="#60a5fa" strokeWidth={2} strokeDasharray="3 3" name="Diastolic BP" />
                        <Line type="monotone" dataKey="hr" stroke="#e11d48" strokeWidth={2} name="Heart Rate (bpm)" />
                        <Line type="monotone" dataKey="spo2" stroke="#10b981" strokeWidth={2} name="SpO2 (%)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {/* Vitals History Table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Timestamp</th>
                      <th className="py-2.5 px-3">BP (Sys/Dia)</th>
                      <th className="py-2.5 px-3">Heart Rate</th>
                      <th className="py-2.5 px-3">SpO2</th>
                      <th className="py-2.5 px-3">Temperature</th>
                      <th className="py-2.5 px-3">Staff Nurse</th>
                      <th className="py-2.5 px-3">Clinical Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(patient.vitalsHistory || []).map(v => (
                      <tr key={v.id} className="hover:bg-slate-50">
                        <td className="py-2.5 px-3 font-medium text-slate-800">{v.timestamp}</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{v.bloodPressureSys}/{v.bloodPressureDia} mmHg</td>
                        <td className="py-2.5 px-3 font-mono text-slate-800">{v.heartRate} bpm</td>
                        <td className="py-2.5 px-3 font-mono text-slate-800">{v.spo2}%</td>
                        <td className="py-2.5 px-3 font-mono text-slate-800">{v.temperature}°F</td>
                        <td className="py-2.5 px-3 text-slate-600">{v.recordedBy}</td>
                        <td className="py-2.5 px-3 text-slate-500 italic">{v.notes || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* TAB 3: MEDICATIONS */}
          {activeTab === 'medications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Active Medication Administration Record (MAR)</h3>
                  <p className="text-xs text-slate-500">Prescribed pharmaceuticals, dosages, and schedules</p>
                </div>
                <button
                  onClick={() => setShowAddMed(!showAddMed)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Prescribe New Drug</span>
                </button>
              </div>

              {showAddMed && (
                <form onSubmit={handleAddMedication} className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-3">
                  <h4 className="font-bold text-xs text-blue-900 uppercase tracking-wider">New Medication Order</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Drug Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Lisinopril, Metformin"
                        value={medName}
                        onChange={(e) => setMedName(e.target.value)}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Dosage & Strength</label>
                      <input
                        type="text"
                        placeholder="e.g. 10mg, 500mg"
                        value={medDosage}
                        onChange={(e) => setMedDosage(e.target.value)}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Frequency / Directions</label>
                      <input
                        type="text"
                        placeholder="e.g. Once daily in morning"
                        value={medFreq}
                        onChange={(e) => setMedFreq(e.target.value)}
                        className="w-full mt-1 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddMed(false)}
                      className="px-3 py-1.5 rounded-lg text-xs text-slate-600 hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                    >
                      Add to Active MAR
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-2">
                {(patient.medications || []).length === 0 ? (
                  <p className="text-xs text-slate-400 italic p-6 text-center bg-slate-50 rounded-xl">
                    No active medications recorded for this patient.
                  </p>
                ) : (
                  patient.medications.map(med => (
                    <div
                      key={med.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                          <Pill className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-bold text-xs text-slate-900">{med.name}</span>
                          <p className="text-xs text-slate-500">{med.dosage} • {med.frequency} • Route: {med.route}</p>
                        </div>
                      </div>

                      <div className="text-right text-xs">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 uppercase">
                          Active
                        </span>
                        <p className="text-[11px] text-slate-400 mt-1">Prescribed by {med.prescribedBy}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 4: LABS */}
          {activeTab === 'labs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Diagnostic Laboratory & Pathology Panels</h3>
                  <p className="text-xs text-slate-500">Hematology, Metabolic, and Biomarker evaluations</p>
                </div>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Test Name</th>
                      <th className="py-2.5 px-3">Result Value</th>
                      <th className="py-2.5 px-3">Standard Reference Range</th>
                      <th className="py-2.5 px-3">Interpretation Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(patient.labResults || []).length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-slate-400 italic">
                          No laboratory test results on record.
                        </td>
                      </tr>
                    ) : (
                      patient.labResults.map(lab => (
                        <tr key={lab.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 text-slate-700">{lab.date}</td>
                          <td className="py-2.5 px-3 font-semibold text-slate-900">{lab.testName}</td>
                          <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{lab.value} {lab.unit}</td>
                          <td className="py-2.5 px-3 text-slate-500">{lab.referenceRange}</td>
                          <td className="py-2.5 px-3">
                            <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                              lab.status === 'critical' ? 'bg-rose-100 text-rose-800' :
                              lab.status === 'abnormal' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                              {lab.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: AI CLINICAL DECISION COPILOT */}
          {activeTab === 'ai_copilot' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-900 to-blue-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-indigo-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">Clinical AI Copilot (Powered by Gemini 3.7)</h3>
                    <p className="text-xs text-indigo-200">
                      Automated telemetry interpretation, drug interaction cross-checking, and diagnostic differential support
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleRunAiAnalysis()}
                  disabled={isLoadingAi}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-indigo-900 text-xs font-bold hover:bg-indigo-50 transition-all shadow-xs"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingAi ? 'animate-spin' : ''}`} />
                  <span>{isLoadingAi ? 'Synthesizing...' : 'Re-run Evaluation'}</span>
                </button>
              </div>

              {/* Custom Doctor Query Input */}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask Gemini AI anything about this patient's case, medication conflicts, or next steps..."
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRunAiAnalysis(aiQuery)}
                  className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                />
                <button
                  onClick={() => handleRunAiAnalysis(aiQuery)}
                  disabled={isLoadingAi}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Analyze</span>
                </button>
              </div>

              {isLoadingAi ? (
                <div className="p-12 text-center text-slate-500 space-y-3">
                  <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto" />
                  <p className="text-xs font-semibold">Gemini 3.7 is reviewing EHR records, vitals telemetry, and pharmacological contraindications...</p>
                </div>
              ) : aiResult ? (
                <div className="space-y-4">
                  
                  {/* Executive Summary & Risk Badge */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-slate-900 uppercase">Clinical Synthesis</span>
                        <span className="text-[10px] text-slate-400 font-mono">Source: {aiResult.source}</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {aiResult.analysis.clinicalSummary}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Acuity Risk</span>
                      <span className={`inline-block text-xs font-extrabold px-2.5 py-1 rounded-full uppercase mt-0.5 ${
                        aiResult.analysis.riskLevel === 'Critical' ? 'bg-rose-100 text-rose-800 border border-rose-200' :
                        aiResult.analysis.riskLevel === 'High' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                        'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}>
                        {aiResult.analysis.riskLevel} (Score: {aiResult.analysis.riskScore}/10)
                      </span>
                    </div>
                  </div>

                  {/* 2-Column AI Findings Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Key Observations */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                        <span>Key Clinical Observations</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {aiResult.analysis.keyObservations.map((obs, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-blue-500 font-bold">•</span>
                            <span>{obs}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Medication Safety & Interactions */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Medication Safety & Cross-Checks</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {aiResult.analysis.medicationWarnings.map((warn, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-amber-500 font-bold">•</span>
                            <span>{warn}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Doctor Actions */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Recommended Physician Next Steps</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {aiResult.analysis.recommendedActions.map((act, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-indigo-500 font-bold">•</span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Nursing & Care Protocol */}
                    <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 text-rose-600" />
                        <span>Nursing & Supportive Protocol</span>
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {aiResult.analysis.dietaryAndNursingCare.map((care, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-rose-500 font-bold">•</span>
                            <span>{care}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                </div>
              ) : null}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>PulseCare Certified Clinical Information System</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-900 transition-colors"
          >
            Close Chart
          </button>
        </div>

      </div>
    </div>
  );
};
