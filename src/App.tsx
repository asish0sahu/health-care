import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { storageService } from './services/storageService';
import { Patient, Appointment, AppointmentStatus } from './types';

// UI Components
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PatientsPage } from './components/PatientsPage';
import { AppointmentsPage } from './components/AppointmentsPage';
import { TeamManagementPage } from './components/TeamManagementPage';

// Modals
import { ExcelImportModal } from './components/ExcelImportModal';
import { PatientDetailModal } from './components/PatientDetailModal';
import { NewPatientModal } from './components/NewPatientModal';
import { NewAppointmentModal } from './components/NewAppointmentModal';
import { PrescriptionModal } from './components/PrescriptionModal';
import { AiClinicalAssistantModal } from './components/AiClinicalAssistantModal';
import { AuditLogModal } from './components/AuditLogModal';
import { AuthModal } from './components/AuthModal';

const AppContent: React.FC = () => {
  const { currentUser, isAdmin } = useAuth();

  // State initialization from storageService
  const [patients, setPatients] = useState<Patient[]>(() => storageService.getPatients());
  const [appointments, setAppointments] = useState<Appointment[]>(() => storageService.getAppointments());
  const [activeView, setActiveView] = useState<string>('dashboard');

  // Modals state
  const [showImportModal, setShowImportModal] = useState(false);
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);
  const [showNewAppointmentModal, setShowNewAppointmentModal] = useState(false);
  const [showAuditLogsModal, setShowAuditLogsModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  // Selected patient for specific modals
  const [selectedPatientForDetail, setSelectedPatientForDetail] = useState<Patient | null>(null);
  const [selectedPatientForPrescription, setSelectedPatientForPrescription] = useState<Patient | null>(null);
  const [selectedPatientForAi, setSelectedPatientForAi] = useState<Patient | null>(null);
  const [preSelectedPatientForAppointment, setPreSelectedPatientForAppointment] = useState<Patient | null>(null);

  // CRUD Handlers
  const handleAddPatient = (newPatient: Patient) => {
    const updated = storageService.addPatient(newPatient, currentUser || undefined);
    setPatients(updated);
  };

  const handleUpdatePatient = (updatedPatient: Patient) => {
    const updated = storageService.updatePatient(updatedPatient, currentUser || undefined);
    setPatients(updated);
    if (selectedPatientForDetail?.id === updatedPatient.id) {
      setSelectedPatientForDetail(updatedPatient);
    }
  };

  const handleDeletePatient = (patientId: string) => {
    const updated = storageService.deletePatient(patientId, currentUser || undefined);
    setPatients(updated);
    if (selectedPatientForDetail?.id === patientId) {
      setSelectedPatientForDetail(null);
    }
  };

  const handleImportComplete = (importedPatients: Patient[], mode: 'append' | 'overwrite' | 'smart_merge') => {
    const updated = storageService.batchImportPatients(importedPatients, mode, currentUser || undefined);
    setPatients(updated);
  };

  const handleAddAppointment = (newAppointment: Appointment) => {
    const updated = storageService.addAppointment(newAppointment, currentUser || undefined);
    setAppointments(updated);
  };

  const handleUpdateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    const updated = storageService.updateAppointmentStatus(id, status, currentUser || undefined);
    setAppointments(updated);
  };

  const handleSelectPatientByMrn = (mrn: string) => {
    const found = patients.find(p => p.mrn === mrn);
    if (found) {
      setSelectedPatientForDetail(found);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans antialiased text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Top Hospital Navigation Bar */}
      <Navbar
        onOpenImport={() => setShowImportModal(true)}
        onOpenNewPatient={() => setShowNewPatientModal(true)}
        onOpenAuditLogs={() => setShowAuditLogsModal(true)}
        onOpenAuthModal={() => setShowAuthModal(true)}
        patients={patients}
        onSelectPatient={(p) => setSelectedPatientForDetail(p)}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Main Layout Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto overflow-hidden">
        
        {/* Sidebar Navigation */}
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          patientCount={patients.length}
          appointmentCount={appointments.length}
          onOpenImport={() => setShowImportModal(true)}
        />

        {/* View Main Content Area */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto max-h-[calc(100vh-65px)]">
          
          {activeView === 'dashboard' && (
            <Dashboard
              patients={patients}
              appointments={appointments}
              onOpenImport={() => setShowImportModal(true)}
              onOpenNewPatient={() => setShowNewPatientModal(true)}
              onOpenNewAppointment={() => {
                setPreSelectedPatientForAppointment(null);
                setShowNewAppointmentModal(true);
              }}
              onSelectPatient={(p) => setSelectedPatientForDetail(p)}
              setActiveView={setActiveView}
              onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            />
          )}

          {activeView === 'patients' && (
            <PatientsPage
              patients={patients}
              onSelectPatient={(p) => setSelectedPatientForDetail(p)}
              onOpenImport={() => setShowImportModal(true)}
              onOpenNewPatient={() => setShowNewPatientModal(true)}
              onDeletePatient={handleDeletePatient}
              onOpenAiAssistant={(p) => setSelectedPatientForAi(p)}
              onOpenPrescription={(p) => setSelectedPatientForPrescription(p)}
              onScheduleForPatient={(p) => {
                setPreSelectedPatientForAppointment(p);
                setShowNewAppointmentModal(true);
              }}
            />
          )}

          {activeView === 'appointments' && (
            <AppointmentsPage
              appointments={appointments}
              patients={patients}
              onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
              onOpenNewAppointment={() => {
                setPreSelectedPatientForAppointment(null);
                setShowNewAppointmentModal(true);
              }}
              onSelectPatientByMrn={handleSelectPatientByMrn}
            />
          )}

          {activeView === 'team' && (
            <TeamManagementPage />
          )}

          {activeView === 'prescriptions' && (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-4 text-center max-w-xl mx-auto">
              <h2 className="text-lg font-bold text-slate-900">Hospital Rx Document Generator</h2>
              <p className="text-xs text-slate-500">
                Select any patient from the registry to produce official medical prescriptions with automated dosing, signatures, and printer styling.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2">
                {patients.slice(0, 4).map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatientForPrescription(p)}
                    className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold transition-colors"
                  >
                    Rx for {p.firstName} {p.lastName}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeView === 'audit_logs' && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Security & Compliance Audit Trail</h2>
                  <p className="text-xs text-slate-500">Immutable chronological log of all hospital operations</p>
                </div>
                <button
                  onClick={() => setShowAuditLogsModal(true)}
                  className="px-3.5 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-bold"
                >
                  Expand Full Screen View
                </button>
              </div>
              <AuditLogModal isOpen={true} onClose={() => setActiveView('dashboard')} />
            </div>
          )}

          {activeView === 'ai_assistant' && (
            <div className="space-y-4">
              <AiClinicalAssistantModal
                isOpen={true}
                onClose={() => setActiveView('dashboard')}
                patients={patients}
                preSelectedPatient={patients[0]}
                onSelectPatient={(p) => setSelectedPatientForDetail(p)}
              />
            </div>
          )}

        </main>
      </div>

      {/* Floating Modals */}
      <ExcelImportModal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImportComplete={handleImportComplete}
      />

      <PatientDetailModal
        patient={selectedPatientForDetail}
        isOpen={!!selectedPatientForDetail}
        onClose={() => setSelectedPatientForDetail(null)}
        onUpdatePatient={handleUpdatePatient}
        onOpenPrescription={(p) => setSelectedPatientForPrescription(p)}
        onScheduleAppointment={(p) => {
          setPreSelectedPatientForAppointment(p);
          setShowNewAppointmentModal(true);
        }}
      />

      <NewPatientModal
        isOpen={showNewPatientModal}
        onClose={() => setShowNewPatientModal(false)}
        onAddPatient={handleAddPatient}
      />

      <NewAppointmentModal
        isOpen={showNewAppointmentModal}
        onClose={() => setShowNewAppointmentModal(false)}
        patients={patients}
        preSelectedPatient={preSelectedPatientForAppointment}
        onAddAppointment={handleAddAppointment}
      />

      <PrescriptionModal
        patient={selectedPatientForPrescription}
        isOpen={!!selectedPatientForPrescription}
        onClose={() => setSelectedPatientForPrescription(null)}
      />

      {selectedPatientForAi && (
        <AiClinicalAssistantModal
          isOpen={!!selectedPatientForAi}
          onClose={() => setSelectedPatientForAi(null)}
          patients={patients}
          preSelectedPatient={selectedPatientForAi}
          onSelectPatient={(p) => setSelectedPatientForDetail(p)}
        />
      )}

      <AuditLogModal
        isOpen={showAuditLogsModal}
        onClose={() => setShowAuditLogsModal(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
