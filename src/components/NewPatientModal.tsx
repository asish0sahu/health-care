import React, { useState } from 'react';
import { X, UserPlus, Heart, Shield, Activity } from 'lucide-react';
import { Patient, Department, BloodGroup, TriageLevel, PatientStatus } from '../types';
import { useAuth } from '../context/AuthContext';

interface NewPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPatient: (patient: Patient) => void;
}

export const NewPatientModal: React.FC<NewPatientModalProps> = ({
  isOpen,
  onClose,
  onAddPatient,
}) => {
  const { currentUser } = useAuth();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState<number>(35);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('O+');
  const [department, setDepartment] = useState<Department>('General Medicine');
  const [primaryDoctor, setPrimaryDoctor] = useState(currentUser?.name || 'Dr. Sarah Chen, MD');
  const [roomNumber, setRoomNumber] = useState('GEN-102');
  const [bedNumber, setBedNumber] = useState('A-01');
  const [status, setStatus] = useState<PatientStatus>('admitted');
  const [triageLevel, setTriageLevel] = useState<TriageLevel>('standard');
  const [phone, setPhone] = useState('+1 (555) 304-9912');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('120 Maple Ave, City');
  const [insuranceProvider, setInsuranceProvider] = useState('Blue Cross Choice');
  const [allergiesText, setAllergiesText] = useState('');
  const [diagnosesText, setDiagnosesText] = useState('');
  const [clinicalNotes, setClinicalNotes] = useState('');

  // Initial vitals
  const [bpSys, setBpSys] = useState(120);
  const [bpDia, setBpDia] = useState(80);
  const [hr, setHr] = useState(72);
  const [spo2, setSpo2] = useState(98);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;

    const mrn = `MRN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];

    const newPatient: Patient = {
      id: `pat-${Date.now()}`,
      mrn,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: Number(age),
      gender,
      dateOfBirth: `${2026 - Number(age)}-01-01`,
      bloodGroup,
      phone: phone || '+1 (555) 000-0000',
      email: email || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
      address: address || 'Clinical Inpatient',
      emergencyContactName: 'Family Member',
      emergencyContactPhone: phone,
      insuranceProvider: insuranceProvider || 'Standard Health',
      insurancePolicyNumber: `POL-${Math.floor(100000 + Math.random() * 900000)}`,
      primaryDoctor,
      department,
      admissionDate: today,
      roomNumber,
      bedNumber,
      status,
      triageLevel,
      allergies: allergiesText ? allergiesText.split(',').map(s => s.trim()).filter(Boolean) : [],
      diagnoses: diagnosesText ? diagnosesText.split(',').map(s => s.trim()).filter(Boolean) : ['Clinical Evaluation'],
      medications: [],
      vitalsHistory: [
        {
          id: `v-${Date.now()}`,
          timestamp: `${today} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          bloodPressureSys: Number(bpSys),
          bloodPressureDia: Number(bpDia),
          heartRate: Number(hr),
          spo2: Number(spo2),
          temperature: 98.6,
          respiratoryRate: 16,
          recordedBy: currentUser?.name || 'Admissions Nurse',
          notes: 'Baseline intake vitals',
        }
      ],
      labResults: [],
      clinicalNotes: clinicalNotes || 'Initial admissions workup completed.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onAddPatient(newPatient);
    onClose();
  };

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-blue-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-700/60 flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Admit New Inpatient / Create EHR Record</h2>
              <p className="text-xs text-blue-200">Register demographics, triage acuity, and baseline vitals</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-blue-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-4 text-xs">
          
          {/* Names & Demographics */}
          <div>
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block mb-2">
              1. Patient Demographics
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">First Name *</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="e.g. Eleanor"
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  required
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Last Name *</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="e.g. Vance"
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  required
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Age (Years) *</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                  required
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Clinical Department & Triage */}
          <div>
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block mb-2">
              2. Ward Allocation & Triage Acuity
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Department *</label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-blue-900"
                >
                  {departments.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Triage Urgency *</label>
                <select
                  value={triageLevel}
                  onChange={(e) => setTriageLevel(e.target.value as TriageLevel)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold"
                >
                  <option value="standard">Standard (Green)</option>
                  <option value="urgent">Urgent (Yellow)</option>
                  <option value="immediate">Immediate (Red)</option>
                </select>
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Blood Group *</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-rose-600"
                >
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-slate-600 block mb-1 font-semibold">Status *</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PatientStatus)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                >
                  <option value="admitted">Admitted Inpatient</option>
                  <option value="outpatient">Outpatient</option>
                  <option value="critical_care">Critical Care / ICU</option>
                </select>
              </div>
            </div>
          </div>

          {/* Room & Doctor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Attending Doctor</label>
              <input
                type="text"
                value={primaryDoctor}
                onChange={(e) => setPrimaryDoctor(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Room Number</label>
              <input
                type="text"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Bed Allocation</label>
              <input
                type="text"
                value={bedNumber}
                onChange={(e) => setBedNumber(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>

          {/* Baseline Vitals */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <span className="font-bold text-slate-800 uppercase tracking-wider text-[10px] block mb-2">
              3. Baseline Intake Vitals
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-600 block mb-1">Sys BP (mmHg)</label>
                <input
                  type="number"
                  value={bpSys}
                  onChange={(e) => setBpSys(Number(e.target.value))}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1">Dia BP (mmHg)</label>
                <input
                  type="number"
                  value={bpDia}
                  onChange={(e) => setBpDia(Number(e.target.value))}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1">Heart Rate (bpm)</label>
                <input
                  type="number"
                  value={hr}
                  onChange={(e) => setHr(Number(e.target.value))}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-slate-600 block mb-1">SpO2 (%)</label>
                <input
                  type="number"
                  value={spo2}
                  onChange={(e) => setSpo2(Number(e.target.value))}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                />
              </div>
            </div>
          </div>

          {/* Allergies, Diagnoses, Notes */}
          <div className="space-y-3">
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Known Allergies (Comma separated)</label>
              <input
                type="text"
                placeholder="e.g. Penicillin, Sulfa drugs, Peanuts"
                value={allergiesText}
                onChange={(e) => setAllergiesText(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Diagnoses (Comma separated)</label>
              <input
                type="text"
                placeholder="e.g. Essential Hypertension, Type 2 Diabetes"
                value={diagnosesText}
                onChange={(e) => setDiagnosesText(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="text-slate-600 block mb-1 font-semibold">Clinical Intake Observations</label>
              <textarea
                rows={2}
                placeholder="Initial physician notes on patient presentation..."
                value={clinicalNotes}
                onChange={(e) => setClinicalNotes(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-600 hover:bg-slate-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30"
            >
              Admit & Save Patient Record
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
