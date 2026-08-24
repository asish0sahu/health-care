import { Patient, Appointment, TeamMember, AuditLog, User } from '../types';

export const INITIAL_USERS: User[] = [
  {
    id: 'user-admin-1',
    name: 'Asish Sahu',
    email: 'asish0sahu84@gmail.com',
    role: 'admin',
    title: 'Hospital Director & Chief Medical Administrator',
    department: 'General Medicine',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&auto=format&fit=crop&q=80',
    isGoogleAccount: true,
    phone: '+1 (555) 234-5678',
    joinedDate: '2023-01-15',
  },
  {
    id: 'user-admin-2',
    name: 'Dr. Sarah Chen, MD',
    email: 'dr.sarah.chen@pulsecare.org',
    role: 'admin',
    title: 'Chief Medical Officer & Cardiologist',
    department: 'Cardiology',
    avatarUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 345-6789',
    joinedDate: '2023-03-10',
  },
  {
    id: 'user-team-1',
    name: 'Marcus Vance, RN',
    email: 'marcus.vance@pulsecare.org',
    role: 'team_member',
    title: 'Lead Critical Care Nurse & Triage Coordinator',
    department: 'Emergency & Trauma',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 456-7890',
    joinedDate: '2023-08-20',
  },
  {
    id: 'user-team-2',
    name: 'Dr. Priya Patel, MD',
    email: 'dr.priya.patel@pulsecare.org',
    role: 'team_member',
    title: 'Attending Neurologist',
    department: 'Neurology',
    avatarUrl: 'https://images.unsplash.com/photo-1594824813580-5a3d0f0ebefc?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 567-8901',
    joinedDate: '2024-02-01',
  },
  {
    id: 'user-team-3',
    name: 'David Rodriguez, PA-C',
    email: 'david.rodriguez@pulsecare.org',
    role: 'team_member',
    title: 'Physician Assistant',
    department: 'Orthopedics',
    avatarUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&auto=format&fit=crop&q=80',
    phone: '+1 (555) 678-9012',
    joinedDate: '2024-05-12',
  },
];

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: 'pat-101',
    mrn: 'MRN-2026-0811',
    firstName: 'Eleanor',
    lastName: 'Vanderbilt',
    age: 68,
    gender: 'Female',
    dateOfBirth: '1958-04-12',
    bloodGroup: 'O+',
    phone: '+1 (555) 782-9901',
    email: 'e.vanderbilt@example.com',
    address: '742 Evergreen Terrace, Springfield, OR',
    emergencyContactName: 'Robert Vanderbilt (Son)',
    emergencyContactPhone: '+1 (555) 782-9902',
    insuranceProvider: 'Blue Cross Blue Shield Gold Plan',
    insurancePolicyNumber: 'BCBS-88392019',
    primaryDoctor: 'Dr. Sarah Chen, MD',
    department: 'Cardiology',
    admissionDate: '2026-08-20',
    roomNumber: 'ICU-304',
    bedNumber: 'B-01',
    status: 'admitted',
    triageLevel: 'immediate',
    allergies: ['Penicillin', 'Sulfa Drugs'],
    diagnoses: ['Acute Coronary Syndrome', 'Essential Hypertension', 'Type 2 Diabetes'],
    medications: [
      { id: 'm-1', name: 'Atorvastatin', dosage: '40mg', frequency: 'Once daily at bedtime', route: 'Oral', startDate: '2026-08-20', prescribedBy: 'Dr. Sarah Chen', active: true },
      { id: 'm-2', name: 'Metoprolol Succinate', dosage: '50mg', frequency: 'Twice daily', route: 'Oral', startDate: '2026-08-20', prescribedBy: 'Dr. Sarah Chen', active: true },
      { id: 'm-3', name: 'Aspirin (Cardio)', dosage: '81mg', frequency: 'Once daily with meals', route: 'Oral', startDate: '2026-08-20', prescribedBy: 'Dr. Sarah Chen', active: true },
    ],
    vitalsHistory: [
      { id: 'v-1', timestamp: '2026-08-23 18:30', bloodPressureSys: 148, bloodPressureDia: 92, heartRate: 88, spo2: 96, temperature: 98.6, respiratoryRate: 18, glucose: 142, recordedBy: 'Marcus Vance, RN', notes: 'Patient resting comfortably post ECG' },
      { id: 'v-2', timestamp: '2026-08-23 12:00', bloodPressureSys: 154, bloodPressureDia: 96, heartRate: 94, spo2: 95, temperature: 99.1, respiratoryRate: 20, glucose: 158, recordedBy: 'Marcus Vance, RN', notes: 'Mild chest tightness reported' },
      { id: 'v-3', timestamp: '2026-08-22 20:00', bloodPressureSys: 160, bloodPressureDia: 98, heartRate: 102, spo2: 94, temperature: 99.4, respiratoryRate: 22, glucose: 165, recordedBy: 'Marcus Vance, RN', notes: 'Administered IV nitroglycerin as ordered' },
      { id: 'v-4', timestamp: '2026-08-22 08:00', bloodPressureSys: 168, bloodPressureDia: 102, heartRate: 110, spo2: 93, temperature: 99.8, respiratoryRate: 24, glucose: 180, recordedBy: 'Marcus Vance, RN', notes: 'Admission vitals' },
    ],
    labResults: [
      { id: 'l-1', testName: 'Troponin I (High-Sensitivity)', category: 'Cardiac Biomarkers', date: '2026-08-23', resultValue: '0.08 ng/mL', normalRange: '< 0.04 ng/mL', unit: 'ng/mL', status: 'abnormal', orderedBy: 'Dr. Sarah Chen' },
      { id: 'l-2', testName: 'Comprehensive Metabolic Panel', category: 'Biochemistry', date: '2026-08-22', resultValue: 'Creatinine: 1.1, eGFR: 62', normalRange: 'eGFR > 60', unit: 'mL/min', status: 'normal', orderedBy: 'Dr. Sarah Chen' },
      { id: 'l-3', testName: 'Lipid Panel', category: 'Lipids', date: '2026-08-21', resultValue: 'LDL: 158, HDL: 38, Trig: 210', normalRange: 'LDL < 100', unit: 'mg/dL', status: 'abnormal', orderedBy: 'Dr. Sarah Chen' },
    ],
    clinicalNotes: '68 y/o female admitted with subacute anterior wall non-ST elevation MI. Under continuous cardiac telemetry. Echocardiogram revealed LVEF 50%. Planning elective cardiac catheterization review tomorrow.',
    createdAt: '2026-08-20T10:15:00Z',
    updatedAt: '2026-08-23T18:30:00Z',
  },
  {
    id: 'pat-102',
    mrn: 'MRN-2026-0812',
    firstName: 'James',
    lastName: 'Harrison',
    age: 45,
    gender: 'Male',
    dateOfBirth: '1981-11-23',
    bloodGroup: 'A+',
    phone: '+1 (555) 612-3344',
    email: 'j.harrison@example.com',
    address: '1204 Pine Hollow Road, Portland, OR',
    emergencyContactName: 'Clara Harrison (Wife)',
    emergencyContactPhone: '+1 (555) 612-3345',
    insuranceProvider: 'Aetna Premier PPO',
    insurancePolicyNumber: 'AET-49201944',
    primaryDoctor: 'Dr. Priya Patel, MD',
    department: 'Neurology',
    admissionDate: '2026-08-21',
    roomNumber: 'NEU-210',
    bedNumber: 'A-02',
    status: 'admitted',
    triageLevel: 'urgent',
    allergies: ['NSAIDs (Ibuprofen, Aspirin)'],
    diagnoses: ['Complex Migraine with Visual Aura', 'Occipital Neuralgia', 'Cervical Spondylosis'],
    medications: [
      { id: 'm-4', name: 'Topiramate', dosage: '25mg', frequency: 'Twice daily', route: 'Oral', startDate: '2026-08-21', prescribedBy: 'Dr. Priya Patel', active: true },
      { id: 'm-5', name: 'Sumatriptan Succinate', dosage: '50mg', frequency: 'PRN for acute onset', route: 'Oral', startDate: '2026-08-21', prescribedBy: 'Dr. Priya Patel', active: true },
    ],
    vitalsHistory: [
      { id: 'v-5', timestamp: '2026-08-23 16:00', bloodPressureSys: 122, bloodPressureDia: 78, heartRate: 72, spo2: 99, temperature: 98.4, respiratoryRate: 16, glucose: 98, recordedBy: 'David Rodriguez, PA-C', notes: 'Headache pain score reduced to 2/10' },
      { id: 'v-6', timestamp: '2026-08-22 14:00', bloodPressureSys: 138, bloodPressureDia: 88, heartRate: 86, spo2: 98, temperature: 98.8, respiratoryRate: 18, glucose: 104, recordedBy: 'Marcus Vance, RN', notes: 'Severe photophobia and nausea' },
    ],
    labResults: [
      { id: 'l-4', testName: 'Brain MRI with Contrast', category: 'Radiology', date: '2026-08-22', resultValue: 'No acute intracranial hemorrhage or mass effect.', normalRange: 'Unremarkable', unit: '', status: 'normal', orderedBy: 'Dr. Priya Patel' },
    ],
    clinicalNotes: 'Patient responding well to prophylactic anticonvulsant migraine regimen. Visual scotomas resolved. Safe for discharge planning on oral regimen.',
    createdAt: '2026-08-21T09:00:00Z',
    updatedAt: '2026-08-23T16:00:00Z',
  },
  {
    id: 'pat-103',
    mrn: 'MRN-2026-0813',
    firstName: 'Amara',
    lastName: 'Okonkwo',
    age: 32,
    gender: 'Female',
    dateOfBirth: '1994-07-08',
    bloodGroup: 'B+',
    phone: '+1 (555) 902-8812',
    email: 'amara.okonkwo@example.com',
    address: '348 Riverbank Lane, Eugene, OR',
    emergencyContactName: 'Emeka Okonkwo (Brother)',
    emergencyContactPhone: '+1 (555) 902-8813',
    insuranceProvider: 'UnitedHealthcare Choice Plus',
    insurancePolicyNumber: 'UHC-77382901',
    primaryDoctor: 'David Rodriguez, PA-C',
    department: 'Orthopedics',
    admissionDate: '2026-08-22',
    roomNumber: 'ORTHO-105',
    bedNumber: 'B-02',
    status: 'admitted',
    triageLevel: 'standard',
    allergies: ['Latex', 'Codeine'],
    diagnoses: ['Right Tibial Plateau Fracture (Closed)', 'Lateral Meniscus Tear'],
    medications: [
      { id: 'm-6', name: 'Acetaminophen / Oxycodone', dosage: '5/325mg', frequency: 'Every 6 hrs PRN pain', route: 'Oral', startDate: '2026-08-22', prescribedBy: 'David Rodriguez', active: true },
      { id: 'm-7', name: 'Enoxaparin (Lovenox)', dosage: '40mg', frequency: 'Once daily SubQ', route: 'Subcutaneous', startDate: '2026-08-22', prescribedBy: 'David Rodriguez', active: true },
    ],
    vitalsHistory: [
      { id: 'v-7', timestamp: '2026-08-23 19:00', bloodPressureSys: 118, bloodPressureDia: 74, heartRate: 68, spo2: 99, temperature: 98.2, respiratoryRate: 15, glucose: 92, recordedBy: 'Marcus Vance, RN', notes: 'Distal pulses intact. Cast checked.' },
      { id: 'v-8', timestamp: '2026-08-22 18:00', bloodPressureSys: 128, bloodPressureDia: 82, heartRate: 80, spo2: 98, temperature: 98.7, respiratoryRate: 16, glucose: 96, recordedBy: 'David Rodriguez', notes: 'Post-reduction stabilization' },
    ],
    labResults: [
      { id: 'l-5', testName: 'Right Knee & Leg X-Ray (3 Views)', category: 'Radiology', date: '2026-08-22', resultValue: 'Anatomical reduction maintained with knee immobilizer', normalRange: 'Intact alignment', unit: '', status: 'normal', orderedBy: 'David Rodriguez' },
    ],
    clinicalNotes: 'Non-weight bearing on right lower extremity with crutches. DVT prophylaxis initiated with enoxaparin. Physical therapy scheduled.',
    createdAt: '2026-08-22T14:30:00Z',
    updatedAt: '2026-08-23T19:00:00Z',
  },
  {
    id: 'pat-104',
    mrn: 'MRN-2026-0814',
    firstName: 'Mateo',
    lastName: 'Hernandez',
    age: 9,
    gender: 'Male',
    dateOfBirth: '2017-03-14',
    bloodGroup: 'O-',
    phone: '+1 (555) 431-7788',
    email: 'hernandez.family@example.com',
    address: '89 Maple Ridge Court, Beaverton, OR',
    emergencyContactName: 'Lucia Hernandez (Mother)',
    emergencyContactPhone: '+1 (555) 431-7788',
    insuranceProvider: 'Kaiser Permanente Senior & Youth',
    insurancePolicyNumber: 'KP-33291044',
    primaryDoctor: 'Asish Sahu',
    department: 'Pediatrics',
    admissionDate: '2026-08-23',
    roomNumber: 'PED-12',
    bedNumber: 'A-01',
    status: 'outpatient',
    triageLevel: 'urgent',
    allergies: ['Peanuts (Severe Anaphylaxis)', 'Amoxicillin'],
    diagnoses: ['Acute Pediatric Asthma Exacerbation', 'Allergic Rhinitis'],
    medications: [
      { id: 'm-8', name: 'Albuterol Sulfate Inhaler', dosage: '90mcg (2 puffs)', frequency: 'Every 4 hrs PRN wheezing', route: 'Inhalation', startDate: '2026-08-23', prescribedBy: 'Asish Sahu', active: true },
      { id: 'm-9', name: 'Prednisolone Oral Solution', dosage: '15mg', frequency: 'Once daily for 5 days', route: 'Oral', startDate: '2026-08-23', prescribedBy: 'Asish Sahu', active: true },
    ],
    vitalsHistory: [
      { id: 'v-9', timestamp: '2026-08-23 17:30', bloodPressureSys: 104, bloodPressureDia: 66, heartRate: 98, spo2: 97, temperature: 98.9, respiratoryRate: 22, glucose: 102, recordedBy: 'Marcus Vance, RN', notes: 'Significant improvement post nebulizer' },
      { id: 'v-10', timestamp: '2026-08-23 15:00', bloodPressureSys: 110, bloodPressureDia: 70, heartRate: 122, spo2: 92, temperature: 99.2, respiratoryRate: 34, glucose: 108, recordedBy: 'Marcus Vance, RN', notes: 'Moderate intercostal retractions noted' },
    ],
    labResults: [
      { id: 'l-6', testName: 'Peak Expiratory Flow (PEF)', category: 'Pulmonary Function', date: '2026-08-23', resultValue: '280 L/min (75% predicted)', normalRange: '> 80% predicted', unit: 'L/min', status: 'abnormal', orderedBy: 'Asish Sahu' },
    ],
    clinicalNotes: 'Pediatric asthma flare triggered by seasonal pollen. Received dual Duoneb treatments in outpatient triage. Peak flow improved from 180 to 280 L/min. Safe to discharge home with Asthma Action Plan.',
    createdAt: '2026-08-23T14:45:00Z',
    updatedAt: '2026-08-23T17:30:00Z',
  },
  {
    id: 'pat-105',
    mrn: 'MRN-2026-0815',
    firstName: 'Sophia',
    lastName: 'Kowalski',
    age: 54,
    gender: 'Female',
    dateOfBirth: '1972-09-30',
    bloodGroup: 'AB+',
    phone: '+1 (555) 321-9988',
    email: 's.kowalski@example.com',
    address: '512 Oakwood Boulevard, Salem, OR',
    emergencyContactName: 'Jan Kowalski (Husband)',
    emergencyContactPhone: '+1 (555) 321-9989',
    insuranceProvider: 'Cigna HealthSpring',
    insurancePolicyNumber: 'CIG-90482110',
    primaryDoctor: 'Dr. Sarah Chen, MD',
    department: 'Pulmonology',
    admissionDate: '2026-08-19',
    roomNumber: 'PUL-402',
    bedNumber: 'A-01',
    status: 'admitted',
    triageLevel: 'immediate',
    allergies: ['Ciprofloxacin'],
    diagnoses: ['Community-Acquired Pneumonia (Right Lower Lobe)', 'COPD Exacerbation'],
    medications: [
      { id: 'm-10', name: 'Ceftriaxone IV', dosage: '1g', frequency: 'Once daily IV piggyback', route: 'IV', startDate: '2026-08-19', prescribedBy: 'Dr. Sarah Chen', active: true },
      { id: 'm-11', name: 'Azithromycin', dosage: '500mg', frequency: 'Once daily', route: 'Oral', startDate: '2026-08-19', prescribedBy: 'Dr. Sarah Chen', active: true },
      { id: 'm-12', name: 'Ipratropium / Albuterol (DuoNeb)', dosage: '3ml vial', frequency: 'Every 6 hrs nebulized', route: 'Inhalation', startDate: '2026-08-19', prescribedBy: 'Dr. Sarah Chen', active: true },
    ],
    vitalsHistory: [
      { id: 'v-11', timestamp: '2026-08-23 18:00', bloodPressureSys: 126, bloodPressureDia: 76, heartRate: 78, spo2: 95, temperature: 99.0, respiratoryRate: 18, glucose: 110, recordedBy: 'Marcus Vance, RN', notes: 'Weaned to 1.5L nasal cannula O2' },
      { id: 'v-12', timestamp: '2026-08-21 10:00', bloodPressureSys: 134, bloodPressureDia: 84, heartRate: 92, spo2: 90, temperature: 101.4, respiratoryRate: 24, glucose: 124, recordedBy: 'Marcus Vance, RN', notes: 'High fever, productive cough with purulent sputum' },
    ],
    labResults: [
      { id: 'l-7', testName: 'Chest X-Ray (AP & Lateral)', category: 'Radiology', date: '2026-08-22', resultValue: 'Dense right lower lobe consolidative infiltrate improving compared to 08/19', normalRange: 'Clear lung fields', unit: '', status: 'abnormal', orderedBy: 'Dr. Sarah Chen' },
      { id: 'l-8', testName: 'Arterial Blood Gas (ABG)', category: 'Biochemistry', date: '2026-08-20', resultValue: 'pH: 7.38, PaO2: 74, PaCO2: 44, HCO3: 26', normalRange: 'pH 7.35-7.45', unit: 'mmHg', status: 'normal', orderedBy: 'Dr. Sarah Chen' },
    ],
    clinicalNotes: 'Patient showing clinical recovery on dual antibiotic coverage. Fever lysis achieved over past 24 hrs. Oxygen saturation stable on minimal nasal cannula support.',
    createdAt: '2026-08-19T11:20:00Z',
    updatedAt: '2026-08-23T18:00:00Z',
  },
  {
    id: 'pat-106',
    mrn: 'MRN-2026-0816',
    firstName: 'Arthur',
    lastName: 'Pendleton',
    age: 77,
    gender: 'Male',
    dateOfBirth: '1949-01-20',
    bloodGroup: 'O+',
    phone: '+1 (555) 883-2001',
    email: 'arthur.p@example.com',
    address: '670 Highland Crest, Hillsboro, OR',
    emergencyContactName: 'Grace Pendleton (Daughter)',
    emergencyContactPhone: '+1 (555) 883-2002',
    insuranceProvider: 'Medicare Advantage Part C & D',
    insurancePolicyNumber: 'MED-11029384',
    primaryDoctor: 'Dr. Priya Patel, MD',
    department: 'Oncology',
    admissionDate: '2026-08-18',
    roomNumber: 'ONC-501',
    bedNumber: 'A-01',
    status: 'admitted',
    triageLevel: 'urgent',
    allergies: ['Iodinated Radiocontrast Media'],
    diagnoses: ['Non-Hodgkin Lymphoma (Stage IIB)', 'Chronic Kidney Disease (Stage 3a)'],
    medications: [
      { id: 'm-13', name: 'Ondansetron (Zofran)', dosage: '8mg', frequency: 'Every 8 hrs PRN nausea', route: 'Oral', startDate: '2026-08-18', prescribedBy: 'Dr. Priya Patel', active: true },
      { id: 'm-14', name: 'Allopurinol', dosage: '300mg', frequency: 'Once daily', route: 'Oral', startDate: '2026-08-18', prescribedBy: 'Dr. Priya Patel', active: true },
    ],
    vitalsHistory: [
      { id: 'v-13', timestamp: '2026-08-23 15:30', bloodPressureSys: 130, bloodPressureDia: 74, heartRate: 74, spo2: 97, temperature: 98.4, respiratoryRate: 16, glucose: 114, recordedBy: 'Marcus Vance, RN', notes: 'Completed hydration infusion' },
    ],
    labResults: [
      { id: 'l-9', testName: 'Complete Blood Count (CBC)', category: 'Hematology', date: '2026-08-23', resultValue: 'WBC: 3.8 (Low), Hgb: 10.4 (Low), Plt: 165', normalRange: 'WBC: 4.5-11.0', unit: '10^3/uL', status: 'abnormal', orderedBy: 'Dr. Priya Patel' },
    ],
    clinicalNotes: 'Cycle 2 chemo infusion completed yesterday. Tolerating diet without nausea. Monitoring renal indices closely.',
    createdAt: '2026-08-18T08:00:00Z',
    updatedAt: '2026-08-23T15:30:00Z',
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-201',
    patientId: 'pat-101',
    patientName: 'Eleanor Vanderbilt',
    patientMrn: 'MRN-2026-0811',
    patientAge: 68,
    patientGender: 'Female',
    doctorName: 'Dr. Sarah Chen, MD',
    doctorId: 'user-admin-2',
    department: 'Cardiology',
    dateTime: '2026-08-24T09:00:00',
    durationMinutes: 45,
    type: 'consultation',
    status: 'scheduled',
    priority: 'high',
    room: 'Cath Lab & Cardio Suite 3',
    chiefComplaint: 'Post-ACS coronary angiography and stent assessment',
    notes: 'Confirm fasting state since midnight. Pre-op labs verified.',
    createdAt: '2026-08-23T10:00:00Z',
  },
  {
    id: 'apt-202',
    patientId: 'pat-102',
    patientName: 'James Harrison',
    patientMrn: 'MRN-2026-0812',
    patientAge: 45,
    patientGender: 'Male',
    doctorName: 'Dr. Priya Patel, MD',
    doctorId: 'user-team-2',
    department: 'Neurology',
    dateTime: '2026-08-24T10:30:00',
    durationMinutes: 30,
    type: 'follow_up',
    status: 'scheduled',
    priority: 'medium',
    room: 'Exam Room 204',
    chiefComplaint: 'Neurological exam & prophylactic migraine adjustment',
    notes: 'Review MRI with patient and spouse.',
    createdAt: '2026-08-23T11:30:00Z',
  },
  {
    id: 'apt-203',
    patientId: 'pat-104',
    patientName: 'Mateo Hernandez',
    patientMrn: 'MRN-2026-0814',
    patientAge: 9,
    patientGender: 'Male',
    doctorName: 'Asish Sahu',
    doctorId: 'user-admin-1',
    department: 'Pediatrics',
    dateTime: '2026-08-24T11:15:00',
    durationMinutes: 30,
    type: 'routine_check',
    status: 'scheduled',
    priority: 'medium',
    room: 'Pediatric Suite 1',
    chiefComplaint: 'Pediatric Asthma 24-hr post-triage re-evaluation',
    notes: 'Check spacer technique and dispense home peak flow meter.',
    createdAt: '2026-08-23T17:45:00Z',
  },
  {
    id: 'apt-204',
    patientId: 'pat-103',
    patientName: 'Amara Okonkwo',
    patientMrn: 'MRN-2026-0813',
    patientAge: 32,
    patientGender: 'Female',
    doctorName: 'David Rodriguez, PA-C',
    doctorId: 'user-team-3',
    department: 'Orthopedics',
    dateTime: '2026-08-24T14:00:00',
    durationMinutes: 45,
    type: 'follow_up',
    status: 'scheduled',
    priority: 'low',
    room: 'Casting & Ortho Clinic 4',
    chiefComplaint: 'Tibial plateau cast fitting and physical therapy clearance',
    notes: 'Fit hinged knee brace and provide non-weight bearing crutch training.',
    createdAt: '2026-08-23T14:00:00Z',
  },
  {
    id: 'apt-205',
    patientId: 'pat-105',
    patientName: 'Sophia Kowalski',
    patientMrn: 'MRN-2026-0815',
    patientAge: 54,
    patientGender: 'Female',
    doctorName: 'Dr. Sarah Chen, MD',
    doctorId: 'user-admin-2',
    department: 'Pulmonology',
    dateTime: '2026-08-24T15:30:00',
    durationMinutes: 30,
    type: 'lab_review',
    status: 'scheduled',
    priority: 'medium',
    room: 'Pulmonary Consult Room 102',
    chiefComplaint: 'Repeat blood gas review and oxygen titration',
    notes: 'Assess readiness for step-down unit transition.',
    createdAt: '2026-08-23T12:00:00Z',
  },
  {
    id: 'apt-206',
    patientId: 'pat-106',
    patientName: 'Arthur Pendleton',
    patientMrn: 'MRN-2026-0816',
    patientAge: 77,
    patientGender: 'Male',
    doctorName: 'Dr. Priya Patel, MD',
    doctorId: 'user-team-2',
    department: 'Oncology',
    dateTime: '2026-08-23T08:30:00',
    durationMinutes: 45,
    type: 'consultation',
    status: 'completed',
    priority: 'high',
    room: 'Infusion Suite 4',
    chiefComplaint: 'Chemotherapy cycle tolerance evaluation',
    notes: 'Completed successfully without adverse drug reactions.',
    createdAt: '2026-08-22T08:30:00Z',
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-23 20:15:32',
    userId: 'user-admin-1',
    userName: 'Asish Sahu',
    userRole: 'admin',
    action: 'SYSTEM_STARTUP',
    category: 'system',
    details: 'PulseCare Health System EHR environment booted with RBAC security matrix enabled.',
  },
  {
    id: 'log-2',
    timestamp: '2026-08-23 18:32:10',
    userId: 'user-team-1',
    userName: 'Marcus Vance, RN',
    userRole: 'team_member',
    action: 'VITALS_RECORDED',
    category: 'patient',
    details: 'Logged updated vital metrics for patient Eleanor Vanderbilt (MRN-2026-0811).',
  },
  {
    id: 'log-3',
    timestamp: '2026-08-23 17:45:00',
    userId: 'user-admin-1',
    userName: 'Asish Sahu',
    userRole: 'admin',
    action: 'APPOINTMENT_SCHEDULED',
    category: 'appointment',
    details: 'Scheduled 24-hr Pediatric checkup for Mateo Hernandez (MRN-2026-0814).',
  },
  {
    id: 'log-4',
    timestamp: '2026-08-23 14:45:12',
    userId: 'user-team-1',
    userName: 'Marcus Vance, RN',
    userRole: 'team_member',
    action: 'PATIENT_TRIAGED',
    category: 'patient',
    details: 'Triaged Mateo Hernandez with Urgent priority (SpO2 92% on intake).',
  },
];

class StorageService {
  private getStorageItem<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(`pulsecare_${key}`);
      return data ? JSON.parse(data) : fallback;
    } catch {
      return fallback;
    }
  }

  private setStorageItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(`pulsecare_${key}`, JSON.stringify(value));
    } catch (e) {
      console.error(`Failed saving to localStorage for key ${key}`, e);
    }
  }

  // Patients
  getPatients(): Patient[] {
    return this.getStorageItem<Patient[]>('patients', INITIAL_PATIENTS);
  }

  savePatients(patients: Patient[]): void {
    this.setStorageItem('patients', patients);
  }

  addPatient(patient: Patient, actor: User): Patient[] {
    const current = this.getPatients();
    const updated = [patient, ...current];
    this.savePatients(updated);
    this.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: actor.id,
      userName: actor.name,
      userRole: actor.role,
      action: 'PATIENT_CREATED',
      category: 'patient',
      details: `Created patient record for ${patient.firstName} ${patient.lastName} (${patient.mrn}) in ${patient.department}.`,
    });
    return updated;
  }

  updatePatient(patient: Patient, actor: User): Patient[] {
    const current = this.getPatients();
    const index = current.findIndex(p => p.id === patient.id);
    if (index !== -1) {
      current[index] = { ...patient, updatedAt: new Date().toISOString() };
      this.savePatients(current);
      this.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: actor.id,
        userName: actor.name,
        userRole: actor.role,
        action: 'PATIENT_UPDATED',
        category: 'patient',
        details: `Updated medical record for ${patient.firstName} ${patient.lastName} (${patient.mrn}).`,
      });
    }
    return current;
  }

  deletePatient(patientId: string, actor: User): Patient[] {
    const current = this.getPatients();
    const target = current.find(p => p.id === patientId);
    const updated = current.filter(p => p.id !== patientId);
    this.savePatients(updated);
    if (target) {
      this.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: actor.id,
        userName: actor.name,
        userRole: actor.role,
        action: 'PATIENT_DELETED',
        category: 'patient',
        details: `Deleted medical record for ${target.firstName} ${target.lastName} (${target.mrn}).`,
      });
    }
    return updated;
  }

  importBatchPatients(newPatients: Patient[], actor: User, mode: 'append' | 'overwrite' | 'smart_merge'): { updatedList: Patient[]; count: number } {
    const current = this.getPatients();
    let finalList: Patient[] = [];

    if (mode === 'append') {
      finalList = [...newPatients, ...current];
    } else if (mode === 'overwrite') {
      const existingMap = new Map(current.map(p => [p.mrn.toUpperCase(), p]));
      newPatients.forEach(p => existingMap.set(p.mrn.toUpperCase(), p));
      finalList = Array.from(existingMap.values());
    } else {
      // smart_merge
      const existingMap = new Map(current.map(p => [p.mrn.toUpperCase(), p]));
      newPatients.forEach(p => {
        const existing = existingMap.get(p.mrn.toUpperCase());
        if (existing) {
          existingMap.set(p.mrn.toUpperCase(), {
            ...existing,
            ...p,
            vitalsHistory: [...(p.vitalsHistory || []), ...(existing.vitalsHistory || [])],
            allergies: Array.from(new Set([...(existing.allergies || []), ...(p.allergies || [])])),
            diagnoses: Array.from(new Set([...(existing.diagnoses || []), ...(p.diagnoses || [])])),
            updatedAt: new Date().toISOString(),
          });
        } else {
          existingMap.set(p.mrn.toUpperCase(), p);
        }
      });
      finalList = Array.from(existingMap.values());
    }

    this.savePatients(finalList);
    const actorUser = actor || INITIAL_USERS[0];
    this.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: actorUser.id,
      userName: actorUser.name,
      userRole: actorUser.role,
      action: 'EXCEL_BATCH_IMPORT',
      category: 'import',
      details: `Batch imported and validated ${newPatients.length} patient records from Excel workbook using ${mode} mode.`,
    });

    return { updatedList: finalList, count: newPatients.length };
  }

  batchImportPatients(newPatients: Patient[], mode: 'append' | 'overwrite' | 'smart_merge', actor?: User): Patient[] {
    const res = this.importBatchPatients(newPatients, actor || INITIAL_USERS[0], mode);
    return res.updatedList;
  }

  // Appointments
  getAppointments(): Appointment[] {
    return this.getStorageItem<Appointment[]>('appointments', INITIAL_APPOINTMENTS);
  }

  saveAppointments(appointments: Appointment[]): void {
    this.setStorageItem('appointments', appointments);
  }

  addAppointment(appointment: Appointment, actor?: User): Appointment[] {
    const current = this.getAppointments();
    const updated = [appointment, ...current];
    this.saveAppointments(updated);
    const actorUser = actor || INITIAL_USERS[0];
    this.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: actorUser.id,
      userName: actorUser.name,
      userRole: actorUser.role,
      action: 'APPOINTMENT_CREATED',
      category: 'appointment',
      details: `Booked appointment for ${appointment.patientName} with ${appointment.doctorName} on ${new Date(appointment.dateTime).toLocaleDateString()}.`,
    });
    return updated;
  }

  updateAppointment(appointment: Appointment, actor?: User): Appointment[] {
    const current = this.getAppointments();
    const index = current.findIndex(a => a.id === appointment.id);
    if (index !== -1) {
      current[index] = appointment;
      this.saveAppointments(current);
      const actorUser = actor || INITIAL_USERS[0];
      this.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: actorUser.id,
        userName: actorUser.name,
        userRole: actorUser.role,
        action: 'APPOINTMENT_UPDATED',
        category: 'appointment',
        details: `Updated appointment #${appointment.id} status to ${appointment.status.toUpperCase()} for ${appointment.patientName}.`,
      });
    }
    return current;
  }

  updateAppointmentStatus(id: string, status: any, actor?: User): Appointment[] {
    const current = this.getAppointments();
    const target = current.find(a => a.id === id);
    if (target) {
      target.status = status;
      return this.updateAppointment(target, actor);
    }
    return current;
  }

  deleteAppointment(id: string, actor: User): Appointment[] {
    const current = this.getAppointments();
    const target = current.find(a => a.id === id);
    const updated = current.filter(a => a.id !== id);
    this.saveAppointments(updated);
    if (target) {
      this.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: actor.id,
        userName: actor.name,
        userRole: actor.role,
        action: 'APPOINTMENT_CANCELLED',
        category: 'appointment',
        details: `Cancelled appointment for ${target.patientName} (${target.department}).`,
      });
    }
    return updated;
  }

  // Users & Team
  getUsers(): User[] {
    return this.getStorageItem<User[]>('users', INITIAL_USERS);
  }

  saveUsers(users: User[]): void {
    this.setStorageItem('users', users);
  }

  updateUserRole(userId: string, newRole: 'admin' | 'team_member', actor: User): User[] {
    const current = this.getUsers();
    const target = current.find(u => u.id === userId);
    if (target) {
      target.role = newRole;
      this.saveUsers(current);
      this.addAuditLog({
        id: `log-${Date.now()}`,
        timestamp: new Date().toLocaleString(),
        userId: actor.id,
        userName: actor.name,
        userRole: actor.role,
        action: 'USER_ROLE_MODIFIED',
        category: 'team',
        details: `Modified RBAC privilege for ${target.name} (${target.email}) to ${newRole.toUpperCase()}.`,
      });
    }
    return current;
  }

  addUser(newUser: User, actor: User): User[] {
    const current = this.getUsers();
    const updated = [...current, newUser];
    this.saveUsers(updated);
    this.addAuditLog({
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: actor.id,
      userName: actor.name,
      userRole: actor.role,
      action: 'TEAM_MEMBER_INVITED',
      category: 'team',
      details: `Invited new clinical team member ${newUser.name} with role ${newUser.role.toUpperCase()} in ${newUser.department}.`,
    });
    return updated;
  }

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return this.getStorageItem<AuditLog[]>('audit_logs', INITIAL_AUDIT_LOGS);
  }

  addAuditLog(log: AuditLog): void {
    const current = this.getAuditLogs();
    const updated = [log, ...current].slice(0, 150); // Keep latest 150
    this.setStorageItem('audit_logs', updated);
  }

  // Reset demo data
  resetToFactoryDefaults(): void {
    localStorage.removeItem('pulsecare_patients');
    localStorage.removeItem('pulsecare_appointments');
    localStorage.removeItem('pulsecare_users');
    localStorage.removeItem('pulsecare_audit_logs');
  }
}

export const storageService = new StorageService();
