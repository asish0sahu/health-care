import React, { useState } from 'react';
import { X, Calendar, Clock, User, Stethoscope } from 'lucide-react';
import { Patient, Appointment, Department } from '../types';
import { useAuth } from '../context/AuthContext';

interface NewAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  patients: Patient[];
  preSelectedPatient?: Patient | null;
  onAddAppointment: (appointment: Appointment) => void;
}

export const NewAppointmentModal: React.FC<NewAppointmentModalProps> = ({
  isOpen,
  onClose,
  patients,
  preSelectedPatient,
  onAddAppointment,
}) => {
  const { currentUser } = useAuth();
  
  const [patientId, setPatientId] = useState(preSelectedPatient?.id || patients[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:30');
  const [doctorName, setDoctorName] = useState(currentUser?.name || 'Dr. Sarah Chen, MD');
  const [department, setDepartment] = useState<Department>(preSelectedPatient?.department || 'General Medicine');
  const [type, setType] = useState<'In-Person' | 'Telehealth' | 'Follow-up' | 'Emergency'>('In-Person');
  const [room, setRoom] = useState('Clinic 204');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [chiefComplaint, setChiefComplaint] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selPatient = patients.find(p => p.id === patientId) || preSelectedPatient;
    if (!selPatient) return;

    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: selPatient.id,
      patientName: `${selPatient.firstName} ${selPatient.lastName}`,
      patientMrn: selPatient.mrn,
      patientAge: selPatient.age,
      patientGender: selPatient.gender,
      doctorName,
      department,
      dateTime: `${date}T${time}:00`,
      status: 'scheduled',
      type: 'consultation',
      priority: 'medium',
      chiefComplaint: chiefComplaint.trim() || 'Routine follow-up evaluation',
      room,
      durationMinutes: Number(durationMinutes),
      createdAt: new Date().toISOString(),
    };

    onAddAppointment(newApt);
    onClose();
  };

  const departments: Department[] = [
    'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
    'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-indigo-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-indigo-400" />
            <h3 className="font-bold text-sm">Schedule Clinical Consultation</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-indigo-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-3.5 text-xs">
          
          <div>
            <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Select Patient *</label>
            <select
              value={patientId}
              onChange={(e) => {
                setPatientId(e.target.value);
                const p = patients.find(pat => pat.id === e.target.value);
                if (p) setDepartment(p.department);
              }}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold"
              required
            >
              {patients.map(p => (
                <option key={p.id} value={p.id}>
                  {p.firstName} {p.lastName} ({p.mrn}) - {p.department}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                required
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Time *</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              >
                {departments.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Consultation Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              >
                <option value="In-Person">In-Person</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Telehealth">Telehealth</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Physician</label>
              <input
                type="text"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Room / Clinic</label>
              <input
                type="text"
                value={room}
                onChange={(e) => setRoom(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 uppercase text-[10px] block mb-1">Chief Complaint / Purpose</label>
            <input
              type="text"
              placeholder="e.g. 6-week post-op checkup, cardiac stress test review"
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              required
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-600/30"
            >
              Book Appointment
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
