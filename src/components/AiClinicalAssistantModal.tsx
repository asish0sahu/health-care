import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Heart, 
  RefreshCw, 
  ShieldAlert,
  BrainCircuit,
  User
} from 'lucide-react';
import { Patient } from '../types';
import { requestClinicalAIAnalysis, ClinicalAnalysisResult } from '../services/geminiService';

interface AiClinicalAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  patients: Patient[];
  preSelectedPatient?: Patient | null;
  onSelectPatient: (patient: Patient) => void;
}

export const AiClinicalAssistantModal: React.FC<AiClinicalAssistantModalProps> = ({
  isOpen,
  onClose,
  patients,
  preSelectedPatient,
  onSelectPatient,
}) => {
  const [selectedPatientId, setSelectedPatientId] = useState(preSelectedPatient?.id || patients[0]?.id || '');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ClinicalAnalysisResult | null>(null);

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || preSelectedPatient || patients[0];

  if (!isOpen) return null;

  const handleEvaluate = async (customPrompt?: string) => {
    if (!selectedPatient) return;
    setIsLoading(true);
    try {
      const res = await requestClinicalAIAnalysis(selectedPatient, customPrompt || query);
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'Check for drug-allergy contraindications and side effects',
    'Generate differential diagnoses based on active vital signs',
    'Provide nursing care recommendations and monitoring schedule',
    'Summarize patient case for shift handoff'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold">PulseCare Clinical AI Copilot</h2>
                <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-xs text-slate-300">Automated differential diagnosis, vital telemetry triage, and pharmacology cross-check</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Patient Selector Bar */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-slate-400" />
            <span className="font-bold text-slate-700">Target Patient:</span>
            <select
              value={selectedPatientId}
              onChange={(e) => {
                setSelectedPatientId(e.target.value);
                setResult(null);
              }}
              className="p-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
            >
              {patients.map(p => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName} ({p.mrn}) - {p.department} [{p.triageLevel.toUpperCase()}]
                </option>
              ))}
            </select>
          </div>

          {selectedPatient && (
            <div className="flex items-center gap-3 text-[11px] text-slate-600">
              <span>{selectedPatient.age}y {selectedPatient.gender}</span>
              <span>•</span>
              <span className="text-rose-600 font-bold">{selectedPatient.bloodGroup}</span>
              <span>•</span>
              <span className="font-semibold text-blue-600">Dr. {selectedPatient.primaryDoctor}</span>
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* Query Bar */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Ask clinical assistant anything (e.g. evaluate hemodynamic stability, recommend discharge criteria)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleEvaluate()}
                className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
              />
              <button
                onClick={() => handleEvaluate()}
                disabled={isLoading}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/25 active:scale-95 disabled:opacity-50"
              >
                {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>Evaluate</span>
              </button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setQuery(qp);
                    handleEvaluate(qp);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-600 text-[11px] font-medium transition-colors"
                >
                  ⚡ {qp}
                </button>
              ))}
            </div>
          </div>

          {/* AI Result Presentation */}
          {isLoading ? (
            <div className="p-16 text-center text-slate-500 space-y-3">
              <BrainCircuit className="w-10 h-10 animate-spin text-indigo-600 mx-auto" />
              <p className="text-xs font-semibold">
                Synthesizing multi-modal clinical EHR data, cross-referencing pharmacology tables, and calculating risk acuity...
              </p>
            </div>
          ) : result ? (
            <div className="space-y-4 animate-fade-in">
              
              {/* Executive Summary Card */}
              <div className="p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-indigo-950 uppercase">Clinical Intelligence Synthesis</span>
                    <span className="text-[10px] text-indigo-500 font-mono">Model: {result.source}</span>
                  </div>
                  <p className="text-xs text-indigo-950 leading-relaxed font-medium">
                    {result.analysis.clinicalSummary}
                  </p>
                </div>

                <div className="text-right shrink-0 bg-white p-3 rounded-xl border border-indigo-100 shadow-2xs">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Risk Acuity Level</span>
                  <span className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full uppercase mt-1 ${
                    result.analysis.riskLevel === 'Critical' ? 'bg-rose-100 text-rose-800' :
                    result.analysis.riskLevel === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {result.analysis.riskLevel} ({result.analysis.riskScore}/10)
                  </span>
                </div>
              </div>

              {/* 4 Quadrant Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                
                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span>Key Findings & Telemetry</span>
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    {result.analysis.keyObservations.map((obs, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-500 font-bold">•</span>
                        <span>{obs}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>Medication Safety & Cross-Checks</span>
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    {result.analysis.medicationWarnings.map((warn, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{warn}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-indigo-600" />
                    <span>Recommended Physician Actions</span>
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    {result.analysis.recommendedActions.map((act, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-rose-600" />
                    <span>Supportive & Nursing Plan</span>
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    {result.analysis.dietaryAndNursingCare.map((care, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-500 font-bold">•</span>
                        <span>{care}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
              <Sparkles className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              <h4 className="font-bold text-slate-700 text-sm">Ready to evaluate patient {selectedPatient?.firstName} {selectedPatient?.lastName}</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Select a quick prompt or type a custom question above to launch the AI diagnostic synthesis.
              </p>
              <button
                onClick={() => handleEvaluate()}
                className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-sm"
              >
                Run Comprehensive Case Synthesis
              </button>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>AI Decision Support Tool for Authorized Medical Staff</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-900"
          >
            Close Copilot
          </button>
        </div>

      </div>
    </div>
  );
};
