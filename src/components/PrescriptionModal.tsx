import React, { useRef } from 'react';
import { X, Printer, FileText, HeartPulse, Sparkles, CheckCircle2 } from 'lucide-react';
import { Patient } from '../types';
import { useAuth } from '../context/AuthContext';

interface PrescriptionModalProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PrescriptionModal: React.FC<PrescriptionModalProps> = ({
  patient,
  isOpen,
  onClose,
}) => {
  const { currentUser } = useAuth();
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen || !patient) return null;

  const handlePrint = () => {
    window.print();
  };

  const todayStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header Actions */}
        <div className="px-6 py-3 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-sm">Official Clinical Prescription (Rx)</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print Prescription</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable RX Paper Slip */}
        <div ref={printRef} className="p-8 overflow-y-auto flex-1 bg-white text-slate-900 font-sans space-y-6">
          
          {/* Hospital Top Letterhead */}
          <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <HeartPulse className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-slate-900">PULSECARE MEMORIAL HOSPITAL</h1>
                <p className="text-xs font-semibold text-slate-600">Department of {patient.department}</p>
                <p className="text-[10px] text-slate-400">100 Health Sciences Blvd, Portland, OR • Tel: +1 (555) 019-2831</p>
              </div>
            </div>

            <div className="text-right text-xs">
              <p className="font-bold text-slate-900">{patient.primaryDoctor || currentUser?.name}</p>
              <p className="text-[11px] text-slate-500">License: #MED-OR-88291</p>
              <p className="text-[11px] font-mono text-slate-500">Date: {todayStr}</p>
            </div>
          </div>

          {/* Patient Details Band */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Patient Name</span>
              <p className="font-extrabold text-slate-900 text-sm">{patient.firstName} {patient.lastName}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">MRN / ID</span>
              <p className="font-mono font-bold text-slate-800">{patient.mrn}</p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Age / Gender / Blood</span>
              <p className="font-semibold text-slate-800">{patient.age}y / {patient.gender} / <span className="text-rose-600 font-bold">{patient.bloodGroup}</span></p>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold">Known Allergies</span>
              <p className="font-bold text-rose-700">{patient.allergies?.join(', ') || 'NKDA (None Known)'}</p>
            </div>
          </div>

          {/* Diagnoses */}
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Clinical Diagnosis:</span>
            <div className="flex flex-wrap gap-2">
              {patient.diagnoses?.map((dx, idx) => (
                <span key={idx} className="px-2.5 py-1 rounded bg-blue-50 text-blue-900 font-bold text-xs border border-blue-200">
                  {dx}
                </span>
              ))}
            </div>
          </div>

          {/* Rx Symbol & Medication List */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2">
              <span className="font-serif italic text-3xl font-black text-blue-700">℞</span>
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Prescribed Pharmaceuticals</span>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Medication Name</th>
                    <th className="py-2.5 px-3">Dosage & Strength</th>
                    <th className="py-2.5 px-3">Directions & Frequency</th>
                    <th className="py-2.5 px-3">Route</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(patient.medications || []).length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-4 text-center text-slate-400 italic">
                        No specific active medications listed. Use generic consultation instructions.
                      </td>
                    </tr>
                  ) : (
                    patient.medications.map((med, i) => (
                      <tr key={med.id}>
                        <td className="py-3 px-3 font-mono text-slate-400">{i + 1}</td>
                        <td className="py-3 px-3 font-bold text-slate-900 text-xs">{med.name}</td>
                        <td className="py-3 px-3 font-semibold text-slate-800">{med.dosage}</td>
                        <td className="py-3 px-3 text-slate-700">{med.frequency}</td>
                        <td className="py-3 px-3 text-slate-500">{med.route}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Attending Notes */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
            <span className="font-bold text-slate-700 uppercase text-[10px]">Physician Instructions & Diet:</span>
            <p className="text-slate-600 leading-relaxed">
              Take medications as directed with full glass of water. Report any sudden rash, shortness of breath, or dizziness immediately to the on-duty clinical nurse.
            </p>
          </div>

          {/* Signature Block */}
          <div className="pt-8 flex items-end justify-between border-t border-slate-200 text-xs">
            <div>
              <p className="text-[10px] text-slate-400">Electronic Verification Hash: <span className="font-mono">PULSE-{patient.id.slice(-8).toUpperCase()}</span></p>
              <p className="text-[10px] text-slate-400">Valid for 30 days from issuance</p>
            </div>

            <div className="text-center w-60">
              <div className="border-b-2 border-slate-800 pb-1 mb-1 font-serif italic text-blue-900 text-lg">
                {patient.primaryDoctor || currentUser?.name}
              </div>
              <p className="text-xs font-bold text-slate-800">Authorized Physician Signature</p>
              <p className="text-[10px] text-slate-400">PulseCare Clinical Medical Staff</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
