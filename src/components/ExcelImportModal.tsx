import React, { useState, useRef } from 'react';
import { 
  X, 
  FileSpreadsheet, 
  UploadCloud, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowRight, 
  RefreshCw, 
  Sparkles, 
  FileText, 
  ShieldCheck,
  Users
} from 'lucide-react';
import { parseExcelFile, downloadSampleExcelTemplate } from '../services/excelService';
import { Patient, ExcelImportRow } from '../types';
import { useAuth } from '../context/AuthContext';
import { requestImportBriefing } from '../services/geminiService';

interface ExcelImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportComplete: (importedPatients: Patient[], mode: 'append' | 'overwrite' | 'smart_merge') => void;
}

export const ExcelImportModal: React.FC<ExcelImportModalProps> = ({
  isOpen,
  onClose,
  onImportComplete,
}) => {
  const { currentUser } = useAuth();
  
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [file, setFile] = useState<File | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsedRows, setParsedRows] = useState<ExcelImportRow[]>([]);
  const [importMode, setImportMode] = useState<'append' | 'overwrite' | 'smart_merge'>('smart_merge');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [aiBriefing, setAiBriefing] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'all' | 'valid' | 'warning' | 'error'>('all');

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      await processSelectedFile(selectedFile);
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      await processSelectedFile(droppedFile);
    }
  };

  const processSelectedFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setIsParsing(true);
    setParseError(null);

    try {
      const result = await parseExcelFile(selectedFile);
      setParsedRows(result.rows);
      setStep(2);
    } catch (err: any) {
      setParseError(err.message || 'Failed to read file. Please ensure it is a valid Excel or CSV document.');
    } finally {
      setIsParsing(false);
    }
  };

  const validRows = parsedRows.filter(r => r.status === 'valid' || r.status === 'warning');
  const errorRows = parsedRows.filter(r => r.status === 'error');
  const warningRows = parsedRows.filter(r => r.status === 'warning');

  const displayedRows = parsedRows.filter(r => {
    if (filterTab === 'valid') return r.status === 'valid';
    if (filterTab === 'warning') return r.status === 'warning';
    if (filterTab === 'error') return r.status === 'error';
    return true;
  });

  const handleExecuteImport = async () => {
    if (validRows.length === 0) return;
    setIsSubmitting(true);

    const patientsToImport: Patient[] = validRows.map(r => r.mappedPatient as Patient);
    const departments = Array.from(new Set(patientsToImport.map(p => p.department)));

    // Request clinical AI summary
    const briefing = await requestImportBriefing(patientsToImport.length, departments);
    setAiBriefing(briefing);

    setTimeout(() => {
      onImportComplete(patientsToImport, importMode);
      setStep(3);
      setIsSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setStep(1);
    setFile(null);
    setParsedRows([]);
    setParseError(null);
    setAiBriefing(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">
                Excel & CSV Automated Patient Intake Engine
              </h2>
              <p className="text-xs text-slate-300">
                Direct spreadsheet parsing with auto column normalization, validation & EHR synchronization
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Steps Indicator */}
        <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-blue-600 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>1</span>
              <span>Upload Workbook</span>
            </div>
            <span className="text-slate-300">→</span>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-blue-600 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'}`}>2</span>
              <span>Validation & Merge Rules</span>
            </div>
            <span className="text-slate-300">→</span>
            <div className={`flex items-center gap-2 ${step === 3 ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 3 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>3</span>
              <span>EHR Ingestion Done</span>
            </div>
          </div>

          {step === 2 && (
            <button
              onClick={handleReset}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 font-medium"
            >
              <RefreshCw className="w-3 h-3" /> Re-upload File
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* STEP 1: Upload Dropzone */}
          {step === 1 && (
            <div className="space-y-6">
              
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 hover:border-blue-500 hover:bg-blue-50/30 rounded-2xl p-10 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 group"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".xlsx, .xls, .csv"
                  className="hidden"
                />
                
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center shadow-md shadow-blue-500/10">
                  <UploadCloud className="w-8 h-8" />
                </div>

                <div>
                  <p className="text-base font-bold text-slate-800">
                    Click to browse or drag & drop your Excel/CSV file here
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Supports Microsoft Excel (<span className="font-mono">.xlsx, .xls</span>) and Comma-Separated Values (<span className="font-mono">.csv</span>)
                  </p>
                </div>

                <span className="px-3.5 py-1.5 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white text-slate-700 text-xs font-bold transition-colors">
                  Select File from Computer
                </span>
              </div>

              {isParsing && (
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-center text-blue-800 text-xs font-semibold flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                  <span>Parsing spreadsheet cells and running clinical validation checks...</span>
                </div>
              )}

              {parseError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">File Parsing Error:</span>
                    <p className="mt-0.5">{parseError}</p>
                  </div>
                </div>
              )}

              {/* Template Download Section */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Download Pre-Formatted Excel Template</h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Need a sample file? Download our verified Excel template populated with sample patients, vitals, and diagnoses.
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadSampleExcelTemplate();
                  }}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all whitespace-nowrap active:scale-95"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .XLSX Template</span>
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: Verification Grid & Ingestion Options */}
          {step === 2 && (
            <div className="space-y-5">
              
              {/* Summary Stats Pill Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Total Rows</span>
                  <p className="text-lg font-extrabold text-slate-900">{parsedRows.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-[10px] font-bold uppercase text-emerald-600">Valid Records</span>
                  <p className="text-lg font-extrabold text-emerald-700">{validRows.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <span className="text-[10px] font-bold uppercase text-amber-600">Warnings (Auto-Fixed)</span>
                  <p className="text-lg font-extrabold text-amber-700">{warningRows.length}</p>
                </div>
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                  <span className="text-[10px] font-bold uppercase text-rose-600">Invalid / Skipped</span>
                  <p className="text-lg font-extrabold text-rose-700">{errorRows.length}</p>
                </div>
              </div>

              {/* Ingestion Conflict Strategy */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-slate-800 block mb-2">Duplicate Resolution & Ingestion Rule:</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <label className={`p-2.5 rounded-lg border flex items-start gap-2 cursor-pointer transition-colors ${
                    importMode === 'smart_merge' ? 'bg-blue-50 border-blue-500 text-blue-900 font-semibold' : 'bg-white border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'smart_merge'}
                      onChange={() => setImportMode('smart_merge')}
                      className="mt-0.5"
                    />
                    <div>
                      <span className="font-bold">Smart Merge (Recommended)</span>
                      <p className="text-[10px] text-slate-500 font-normal mt-0.5">Merges new vitals & diagnoses into existing MRNs, adds new patients.</p>
                    </div>
                  </label>

                  <label className={`p-2.5 rounded-lg border flex items-start gap-2 cursor-pointer transition-colors ${
                    importMode === 'overwrite' ? 'bg-blue-50 border-blue-500 text-blue-900 font-semibold' : 'bg-white border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'overwrite'}
                      onChange={() => setImportMode('overwrite')}
                      className="mt-0.5"
                    />
                    <div>
                      <span className="font-bold">Overwrite by MRN</span>
                      <p className="text-[10px] text-slate-500 font-normal mt-0.5">Replaces existing patient profiles matching the same MRN.</p>
                    </div>
                  </label>

                  <label className={`p-2.5 rounded-lg border flex items-start gap-2 cursor-pointer transition-colors ${
                    importMode === 'append' ? 'bg-blue-50 border-blue-500 text-blue-900 font-semibold' : 'bg-white border-slate-200 text-slate-600'
                  }`}>
                    <input
                      type="radio"
                      name="importMode"
                      checked={importMode === 'append'}
                      onChange={() => setImportMode('append')}
                      className="mt-0.5"
                    />
                    <div>
                      <span className="font-bold">Append as New</span>
                      <p className="text-[10px] text-slate-500 font-normal mt-0.5">Inserts all rows as distinct records regardless of MRN match.</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Verification Table */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setFilterTab('all')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${filterTab === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}`}
                    >
                      All ({parsedRows.length})
                    </button>
                    <button
                      onClick={() => setFilterTab('valid')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${filterTab === 'valid' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}
                    >
                      Valid ({parsedRows.filter(r => r.status === 'valid').length})
                    </button>
                    <button
                      onClick={() => setFilterTab('warning')}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${filterTab === 'warning' ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-700'}`}
                    >
                      Warnings ({warningRows.length})
                    </button>
                    {errorRows.length > 0 && (
                      <button
                        onClick={() => setFilterTab('error')}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${filterTab === 'error' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700'}`}
                      >
                        Errors ({errorRows.length})
                      </button>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400">Showing {displayedRows.length} rows</span>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden max-h-64 overflow-y-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 sticky top-0 border-b border-slate-200 text-slate-500 text-[10px] uppercase font-bold">
                      <tr>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">MRN</th>
                        <th className="py-2.5 px-3">Patient Name</th>
                        <th className="py-2.5 px-3">Age/Gender</th>
                        <th className="py-2.5 px-3">Department</th>
                        <th className="py-2.5 px-3">Triage</th>
                        <th className="py-2.5 px-3">Validation Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {displayedRows.map((row, i) => {
                        const pat = row.mappedPatient;
                        return (
                          <tr key={i} className="hover:bg-slate-50/80">
                            <td className="py-2 px-3">
                              {row.status === 'valid' && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                              {row.status === 'warning' && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                              {row.status === 'error' && <XCircle className="w-4 h-4 text-rose-600" />}
                            </td>
                            <td className="py-2 px-3 font-mono font-bold text-slate-800 text-[11px]">
                              {pat?.mrn || 'N/A'}
                            </td>
                            <td className="py-2 px-3 font-semibold text-slate-900">
                              {pat?.firstName} {pat?.lastName}
                            </td>
                            <td className="py-2 px-3">
                              {pat?.age}y • {pat?.gender}
                            </td>
                            <td className="py-2 px-3">
                              {pat?.department}
                            </td>
                            <td className="py-2 px-3">
                              <span className={`text-[10px] font-extrabold uppercase px-1.5 py-0.2 rounded ${
                                pat?.triageLevel === 'immediate' ? 'bg-red-100 text-red-700' :
                                pat?.triageLevel === 'urgent' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                              }`}>
                                {pat?.triageLevel}
                              </span>
                            </td>
                            <td className="py-2 px-3 text-[11px]">
                              <span className={row.status === 'error' ? 'text-rose-600 font-bold' : row.status === 'warning' ? 'text-amber-700 font-medium' : 'text-emerald-700'}>
                                {row.messages.join('; ')}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* STEP 3: Success Confirmation */}
          {step === 3 && (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20 animate-bounce">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Batch Import Successfully Ingested!
                </h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  {validRows.length} patient records have been parsed, validated, and merged into the PulseCare live database.
                </p>
              </div>

              {/* AI Clinical Intake Briefing */}
              {aiBriefing && (
                <div className="max-w-lg mx-auto p-4 rounded-xl bg-blue-50 border border-blue-200 text-left">
                  <div className="flex items-center gap-1.5 text-blue-900 font-bold text-xs mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                    <span>AI Clinical Intake Briefing (Gemini 3.7)</span>
                  </div>
                  <p className="text-xs text-blue-800 leading-relaxed">{aiBriefing}</p>
                </div>
              )}

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all"
                >
                  View Updated Patients Registry
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        {step === 2 && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
            >
              Back
            </button>

            <button
              onClick={handleExecuteImport}
              disabled={validRows.length === 0 || isSubmitting}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all active:scale-95 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Syncing to Database...</span>
                </>
              ) : (
                <>
                  <span>Ingest {validRows.length} Valid Records</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
