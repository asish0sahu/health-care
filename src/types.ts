export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type VitalSign = VitalRecord;

export type Role = 'admin' | 'team_member';

export type TriageLevel = 'immediate' | 'urgent' | 'standard';

export type PatientStatus = 'admitted' | 'outpatient' | 'critical_care' | 'discharged';

export type AppointmentStatus = 'scheduled' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';

export type AppointmentType = 'consultation' | 'follow_up' | 'emergency' | 'routine_check' | 'lab_review' | 'telehealth';

export type Department = 
  | 'General Medicine'
  | 'Cardiology'
  | 'Neurology'
  | 'Pediatrics'
  | 'Orthopedics'
  | 'Oncology'
  | 'Emergency & Trauma'
  | 'Pulmonology';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  department: Department;
  avatarUrl?: string;
  isGoogleAccount?: boolean;
  phone?: string;
  joinedDate: string;
}

export interface VitalRecord {
  id: string;
  timestamp: string;
  bloodPressureSys: number;
  bloodPressureDia: number;
  heartRate: number;
  spo2: number;
  temperature: number; // °F
  respiratoryRate: number;
  glucose?: number; // mg/dL
  recordedBy: string;
  notes?: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  route: string;
  startDate: string;
  prescribedBy: string;
  active: boolean;
}

export interface LabResult {
  id: string;
  testName: string;
  category: string;
  date: string;
  resultValue: string;
  normalRange: string;
  unit: string;
  status: 'normal' | 'abnormal' | 'critical';
  orderedBy: string;
}

export interface Patient {
  id: string;
  mrn: string; // Medical Record Number e.g. MRN-2026-0412
  firstName: string;
  lastName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  dateOfBirth: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  phone: string;
  email: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  insuranceProvider: string;
  insurancePolicyNumber: string;
  primaryDoctor: string;
  department: Department;
  admissionDate: string;
  roomNumber?: string;
  bedNumber?: string;
  status: PatientStatus;
  triageLevel: TriageLevel;
  allergies: string[];
  diagnoses: string[];
  medications: Medication[];
  vitalsHistory: VitalRecord[];
  labResults: LabResult[];
  clinicalNotes: string;
  assignedTeamMemberId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientMrn: string;
  patientAge: number;
  patientGender: string;
  doctorName: string;
  doctorId?: string;
  department: Department;
  dateTime: string;
  durationMinutes: number;
  type: AppointmentType;
  status: AppointmentStatus;
  priority: 'high' | 'medium' | 'low';
  room: string;
  chiefComplaint: string;
  notes?: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  department: Department;
  specialization: string;
  phone: string;
  avatarUrl: string;
  status: 'active' | 'on_duty' | 'off_duty' | 'on_leave';
  assignedPatientsCount: number;
  joinedDate: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: Role;
  action: string;
  category: 'patient' | 'appointment' | 'import' | 'auth' | 'team' | 'system';
  details: string;
}

export interface ExcelImportRow {
  rowNumber: number;
  rawData: Record<string, any>;
  mappedPatient?: Partial<Patient>;
  status: 'valid' | 'warning' | 'error';
  messages: string[];
}
