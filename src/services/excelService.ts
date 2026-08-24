import * as XLSX from 'xlsx';
import { Patient, ExcelImportRow, Department, TriageLevel, PatientStatus } from '../types';

export const EXCEL_COLUMNS_INFO = [
  { key: 'mrn', label: 'MRN / Patient ID', required: true, example: 'MRN-2026-9901' },
  { key: 'firstName', label: 'First Name', required: true, example: 'Claire' },
  { key: 'lastName', label: 'Last Name', required: true, example: 'Redfield' },
  { key: 'age', label: 'Age', required: true, example: '38' },
  { key: 'gender', label: 'Gender (Male/Female/Other)', required: true, example: 'Female' },
  { key: 'dateOfBirth', label: 'Date of Birth (YYYY-MM-DD)', required: false, example: '1988-06-15' },
  { key: 'bloodGroup', label: 'Blood Group (A+, B+, O+, AB-, etc.)', required: true, example: 'O+' },
  { key: 'phone', label: 'Contact Phone', required: false, example: '+1 (555) 443-1289' },
  { key: 'email', label: 'Email Address', required: false, example: 'claire.redfield@example.com' },
  { key: 'address', label: 'Residential Address', required: false, example: '104 West Elm St, Eugene, OR' },
  { key: 'emergencyContact', label: 'Emergency Contact & Phone', required: false, example: 'Chris Redfield (+1 555-443-1290)' },
  { key: 'insuranceProvider', label: 'Insurance Provider', required: false, example: 'Blue Cross Choice' },
  { key: 'primaryDoctor', label: 'Attending Doctor', required: false, example: 'Dr. Sarah Chen, MD' },
  { key: 'department', label: 'Department', required: true, example: 'General Medicine' },
  { key: 'admissionDate', label: 'Admission Date (YYYY-MM-DD)', required: false, example: '2026-08-23' },
  { key: 'roomNumber', label: 'Room Number', required: false, example: 'GEN-204' },
  { key: 'bedNumber', label: 'Bed Number', required: false, example: 'A-01' },
  { key: 'status', label: 'Status (Admitted / Outpatient / Critical Care / Discharged)', required: false, example: 'admitted' },
  { key: 'triageLevel', label: 'Triage Level (Immediate / Urgent / Standard)', required: false, example: 'urgent' },
  { key: 'allergies', label: 'Allergies (comma separated)', required: false, example: 'Sulfa, Penicillin' },
  { key: 'diagnoses', label: 'Diagnoses (comma separated)', required: false, example: 'Hypertension, Acute Bronchitis' },
  { key: 'medications', label: 'Medications (comma separated)', required: false, example: 'Lisinopril 10mg daily, Albuterol inhaler' },
  { key: 'bloodPressure', label: 'Blood Pressure (e.g. 120/80)', required: false, example: '128/82' },
  { key: 'heartRate', label: 'Heart Rate (bpm)', required: false, example: '76' },
  { key: 'spo2', label: 'SpO2 (%)', required: false, example: '98' },
  { key: 'temperature', label: 'Temperature (°F)', required: false, example: '98.6' },
  { key: 'clinicalNotes', label: 'Clinical Intake Notes', required: false, example: 'Patient presents with mild respiratory congestion and fatigue.' },
];

export async function parseExcelFile(file: File): Promise<{
  rows: ExcelImportRow[];
  totalCount: number;
  validCount: number;
  warningCount: number;
  errorCount: number;
  headers: string[];
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array', cellDates: true });
        
        const firstSheetName = workbook.SheetNames[0];
        if (!firstSheetName) {
          throw new Error('The workbook contains no sheets.');
        }

        const worksheet = workbook.Sheets[firstSheetName];
        const rawJson: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

        if (!rawJson || rawJson.length < 2) {
          throw new Error('Excel sheet appears empty or has no data rows beneath the headers.');
        }

        const headerRow: string[] = (rawJson[0] as string[]).map(h => String(h || '').trim());
        const dataRows = rawJson.slice(1);

        const rows: ExcelImportRow[] = [];
        let validCount = 0;
        let warningCount = 0;
        let errorCount = 0;

        dataRows.forEach((rowArray: any[], index: number) => {
          // Skip completely blank rows
          const hasAnyValue = rowArray.some(val => val !== undefined && val !== null && String(val).trim() !== '');
          if (!hasAnyValue) return;

          const rowNum = index + 2;
          const rawRowObj: Record<string, any> = {};
          headerRow.forEach((h, hIdx) => {
            if (h) rawRowObj[h] = rowArray[hIdx] !== undefined ? rowArray[hIdx] : '';
          });

          // Normalize and map fields
          const mapped: Partial<Patient> = {};
          const messages: string[] = [];
          let isError = false;
          let isWarning = false;

          // Helper to find value from possible aliases
          const findVal = (aliases: string[]): any => {
            for (const key of Object.keys(rawRowObj)) {
              const cleanedKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
              for (const alias of aliases) {
                const cleanedAlias = alias.toLowerCase().replace(/[^a-z0-9]/g, '');
                if (cleanedKey === cleanedAlias || cleanedKey.includes(cleanedAlias)) {
                  return rawRowObj[key];
                }
              }
            }
            return '';
          };

          // 1. MRN
          let mrn = String(findVal(['mrn', 'patientid', 'id', 'medicalrecordnumber', 'recordnumber']) || '').trim();
          if (!mrn) {
            mrn = `MRN-IMP-${Date.now().toString().slice(-4)}${Math.floor(100 + Math.random() * 900)}`;
            messages.push('Auto-generated MRN since none was provided');
            isWarning = true;
          }
          mapped.mrn = mrn;
          mapped.id = `pat-imp-${Date.now()}-${index}`;

          // 2. Name
          let firstName = String(findVal(['firstname', 'first', 'fname']) || '').trim();
          let lastName = String(findVal(['lastname', 'last', 'lname', 'surname']) || '').trim();
          const fullName = String(findVal(['fullname', 'name', 'patientname']) || '').trim();

          if (!firstName && fullName) {
            const parts = fullName.split(' ');
            firstName = parts[0] || '';
            lastName = parts.slice(1).join(' ') || 'Unknown';
          }

          if (!firstName) {
            messages.push('First Name is missing or empty');
            isError = true;
            firstName = 'Unnamed';
          }
          if (!lastName) {
            lastName = 'Patient';
          }
          mapped.firstName = firstName;
          mapped.lastName = lastName;

          // 3. Age
          const rawAge = findVal(['age', 'years']);
          let age = parseInt(String(rawAge), 10);
          if (isNaN(age) || age < 0 || age > 130) {
            age = 35;
            messages.push('Age invalid or not provided (defaulted to 35)');
            isWarning = true;
          }
          mapped.age = age;

          // 4. Gender
          const rawGender = String(findVal(['gender', 'sex']) || '').trim().toLowerCase();
          if (rawGender.startsWith('m')) mapped.gender = 'Male';
          else if (rawGender.startsWith('f')) mapped.gender = 'Female';
          else mapped.gender = 'Other';

          // 5. Blood Group
          const rawBlood = String(findVal(['bloodgroup', 'bloodtype', 'blood', 'abo']) || '').trim().toUpperCase();
          const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
          if (validBloodGroups.includes(rawBlood)) {
            mapped.bloodGroup = rawBlood as any;
          } else {
            mapped.bloodGroup = 'O+';
            messages.push(`Blood group '${rawBlood || 'Empty'}' adjusted to O+ default`);
            isWarning = true;
          }

          // 6. Contact & Details
          mapped.phone = String(findVal(['phone', 'contactnumber', 'contact', 'telephone', 'mobile']) || '+1 (555) 000-0000').trim();
          mapped.email = String(findVal(['email', 'mail', 'emailaddress']) || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`).trim();
          mapped.address = String(findVal(['address', 'residence', 'city', 'location']) || 'Clinical Outpatient Intake').trim();
          
          const emergency = String(findVal(['emergencycontact', 'emergency', 'relative', 'nextofkin']) || '').trim();
          mapped.emergencyContactName = emergency || 'Family Contact';
          mapped.emergencyContactPhone = mapped.phone;

          mapped.insuranceProvider = String(findVal(['insuranceprovider', 'insurance', 'carrier', 'payer']) || 'Standard Healthcare Coverage').trim();
          mapped.insurancePolicyNumber = String(findVal(['insurancepolicynumber', 'policynumber', 'policy', 'memberid']) || `POL-${Math.floor(100000 + Math.random() * 900000)}`).trim();

          // 7. Department & Doctor
          const rawDept = String(findVal(['department', 'dept', 'specialty', 'ward']) || '').trim().toLowerCase();
          const departments: Department[] = [
            'General Medicine', 'Cardiology', 'Neurology', 'Pediatrics',
            'Orthopedics', 'Oncology', 'Emergency & Trauma', 'Pulmonology'
          ];
          const matchedDept = departments.find(d => d.toLowerCase().includes(rawDept)) || 'General Medicine';
          mapped.department = matchedDept;

          mapped.primaryDoctor = String(findVal(['primarydoctor', 'doctor', 'physician', 'attending']) || 'Dr. Sarah Chen, MD').trim();

          // 8. Dates & Room
          const rawAdm = findVal(['admissiondate', 'admittedon', 'date', 'admission']);
          let admDate = new Date().toISOString().split('T')[0];
          if (rawAdm instanceof Date) {
            admDate = rawAdm.toISOString().split('T')[0];
          } else if (typeof rawAdm === 'string' && rawAdm.trim()) {
            admDate = rawAdm.trim();
          }
          mapped.admissionDate = admDate;
          mapped.dateOfBirth = String(findVal(['dateofbirth', 'dob', 'birthdate']) || `${2026 - age}-01-01`).trim();
          mapped.roomNumber = String(findVal(['roomnumber', 'room', 'wardroom']) || 'GEN-101').trim();
          mapped.bedNumber = String(findVal(['bednumber', 'bed']) || 'A-01').trim();

          // 9. Status & Triage
          const rawStatus = String(findVal(['status', 'patientstatus', 'state']) || '').trim().toLowerCase();
          if (rawStatus.includes('crit')) mapped.status = 'critical_care';
          else if (rawStatus.includes('out')) mapped.status = 'outpatient';
          else if (rawStatus.includes('disch')) mapped.status = 'discharged';
          else mapped.status = 'admitted';

          const rawTriage = String(findVal(['triagelevel', 'triage', 'urgency', 'priority', 'severity']) || '').trim().toLowerCase();
          if (rawTriage.includes('immed') || rawTriage.includes('red') || rawTriage.includes('crit')) mapped.triageLevel = 'immediate';
          else if (rawTriage.includes('urg') || rawTriage.includes('yellow') || rawTriage.includes('mod')) mapped.triageLevel = 'urgent';
          else mapped.triageLevel = 'standard';

          // 10. Allergies, Diagnoses, Medications
          const rawAllergies = String(findVal(['allergies', 'allergy', 'allergens']) || '').trim();
          mapped.allergies = rawAllergies ? rawAllergies.split(/[,;|]/).map(s => s.trim()).filter(Boolean) : [];

          const rawDiagnoses = String(findVal(['diagnoses', 'diagnosis', 'condition', 'conditions']) || '').trim();
          mapped.diagnoses = rawDiagnoses ? rawDiagnoses.split(/[,;|]/).map(s => s.trim()).filter(Boolean) : ['Clinical Evaluation Pending'];

          const rawMeds = String(findVal(['medications', 'meds', 'prescriptions']) || '').trim();
          mapped.medications = rawMeds
            ? rawMeds.split(/[,;|]/).map((medName, mIdx) => ({
                id: `m-imp-${mIdx}`,
                name: medName.trim(),
                dosage: 'Standard Dosage',
                frequency: 'As directed',
                route: 'Oral',
                startDate: admDate,
                prescribedBy: mapped.primaryDoctor || 'Attending Physician',
                active: true,
              }))
            : [];

          // 11. Initial Vitals
          const rawBp = String(findVal(['bloodpressure', 'bp', 'bloodpressuresys']) || '').trim();
          let sys = 120;
          let dia = 80;
          if (rawBp.includes('/')) {
            const [s, d] = rawBp.split('/');
            sys = parseInt(s, 10) || 120;
            dia = parseInt(d, 10) || 80;
          }

          const rawHr = parseInt(String(findVal(['heartrate', 'pulse', 'hr', 'pulsebpm'])), 10) || 72;
          const rawSpo2 = parseInt(String(findVal(['spo2', 'oxygen', 'o2sat', 'o2'])), 10) || 98;
          const rawTemp = parseFloat(String(findVal(['temperature', 'temp']))) || 98.6;

          mapped.vitalsHistory = [
            {
              id: `v-imp-${Date.now()}-${index}`,
              timestamp: `${admDate} 09:00`,
              bloodPressureSys: sys,
              bloodPressureDia: dia,
              heartRate: rawHr,
              spo2: rawSpo2,
              temperature: rawTemp,
              respiratoryRate: 16,
              recordedBy: 'Intake Parsing Engine',
              notes: 'Ingested via automated Excel clinical batch'
            }
          ];

          mapped.labResults = [];
          mapped.clinicalNotes = String(findVal(['clinicalnotes', 'notes', 'history', 'complaint', 'summary']) || 'Imported EHR entry. Awaiting primary physician intake review.').trim();
          mapped.createdAt = new Date().toISOString();
          mapped.updatedAt = new Date().toISOString();

          let rowStatus: 'valid' | 'warning' | 'error' = 'valid';
          if (isError) {
            rowStatus = 'error';
            errorCount++;
          } else if (isWarning) {
            rowStatus = 'warning';
            warningCount++;
          } else {
            validCount++;
            messages.push('All parameters clean and validated');
          }

          rows.push({
            rowNumber: rowNum,
            rawData: rawRowObj,
            mappedPatient: mapped,
            status: rowStatus,
            messages,
          });
        });

        resolve({
          rows,
          totalCount: rows.length,
          validCount,
          warningCount,
          errorCount,
          headers: headerRow,
        });

      } catch (err: any) {
        reject(new Error(err.message || 'Failed to parse Excel file. Please ensure it is a valid .xlsx, .xls, or .csv document.'));
      }
    };

    reader.onerror = () => reject(new Error('Failed reading binary file stream.'));
    reader.readAsArrayBuffer(file);
  });
}

export function downloadSampleExcelTemplate(): void {
  const sampleData = [
    {
      'MRN': 'MRN-2026-9011',
      'First Name': 'Charlotte',
      'Last Name': 'Bennett',
      'Age': 42,
      'Gender': 'Female',
      'Blood Group': 'O+',
      'Contact Phone': '+1 (555) 712-4455',
      'Email': 'charlotte.b@example.com',
      'Address': '810 Cascade Way, Portland, OR',
      'Emergency Contact': 'Paul Bennett (Husband, +1 555-712-4456)',
      'Insurance Provider': 'Aetna Health Advantage',
      'Primary Doctor': 'Dr. Sarah Chen, MD',
      'Department': 'Cardiology',
      'Admission Date': '2026-08-23',
      'Room Number': 'CARD-201',
      'Bed Number': 'A-01',
      'Status': 'admitted',
      'Triage Level': 'urgent',
      'Allergies': 'Penicillin, Aspirin',
      'Diagnoses': 'Atrial Fibrillation, Hyperlipidemia',
      'Medications': 'Warfarin 5mg daily, Metoprolol 25mg BID',
      'Blood Pressure': '132/86',
      'Heart Rate': '84',
      'SpO2': '97',
      'Temperature': '98.7',
      'Clinical Notes': 'Elective cardioversion workup. INR levels monitored.'
    },
    {
      'MRN': 'MRN-2026-9012',
      'First Name': 'Daniel',
      'Last Name': 'Kim',
      'Age': 29,
      'Gender': 'Male',
      'Blood Group': 'A+',
      'Contact Phone': '+1 (555) 890-1122',
      'Email': 'daniel.kim@example.com',
      'Address': '450 Timberline Dr, Beaverton, OR',
      'Emergency Contact': 'Grace Kim (Mother, +1 555-890-1123)',
      'Insurance Provider': 'Regence BlueCross',
      'Primary Doctor': 'David Rodriguez, PA-C',
      'Department': 'Orthopedics',
      'Admission Date': '2026-08-23',
      'Room Number': 'ORTH-108',
      'Bed Number': 'B-01',
      'Status': 'outpatient',
      'Triage Level': 'standard',
      'Allergies': 'None (NKDA)',
      'Diagnoses': 'Right ACL Sprain, Lateral Meniscus Contusion',
      'Medications': 'Ibuprofen 600mg TID PRN',
      'Blood Pressure': '118/76',
      'Heart Rate': '68',
      'SpO2': '99',
      'Temperature': '98.4',
      'Clinical Notes': 'Sports injury post-soccer match. MRI scheduled.'
    },
    {
      'MRN': 'MRN-2026-9013',
      'First Name': 'Victoria',
      'Last Name': 'Sterling',
      'Age': 71,
      'Gender': 'Female',
      'Blood Group': 'B+',
      'Contact Phone': '+1 (555) 334-9988',
      'Email': 'v.sterling@example.com',
      'Address': '124 Heritage Woods, Salem, OR',
      'Emergency Contact': 'Henry Sterling (Son, +1 555-334-9989)',
      'Insurance Provider': 'Medicare Part B',
      'Primary Doctor': 'Dr. Priya Patel, MD',
      'Department': 'Neurology',
      'Admission Date': '2026-08-23',
      'Room Number': 'NEU-302',
      'Bed Number': 'A-02',
      'Status': 'admitted',
      'Triage Level': 'immediate',
      'Allergies': 'Sulfa, Contrast Dye',
      'Diagnoses': 'Transient Ischemic Attack (TIA), Carotid Stenosis',
      'Medications': 'Clopidogrel 75mg daily, Rosuvastatin 20mg',
      'Blood Pressure': '158/94',
      'Heart Rate': '82',
      'SpO2': '96',
      'Temperature': '98.6',
      'Clinical Notes': 'Left-sided transient weakness lasting 15 minutes. CTA neck in progress.'
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(sampleData);
  
  // Set clean column widths
  const colWidths = Object.keys(sampleData[0]).map(key => ({
    wch: Math.max(key.length + 4, 16)
  }));
  worksheet['!cols'] = colWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Patient_Intake_Template');

  XLSX.writeFile(workbook, 'PulseCare_Patient_Batch_Template.xlsx');
}

export function exportPatientsToExcel(patients: Patient[], format: 'xlsx' | 'csv' = 'xlsx', filename: string = 'PulseCare_Patient_Records'): void {
  const exportRows = patients.map(p => {
    const latestVital = p.vitalsHistory?.[0];
    return {
      'MRN': p.mrn,
      'First Name': p.firstName,
      'Last Name': p.lastName,
      'Full Name': `${p.firstName} ${p.lastName}`,
      'Age': p.age,
      'Gender': p.gender,
      'Blood Group': p.bloodGroup,
      'Department': p.department,
      'Status': p.status.toUpperCase(),
      'Triage Level': p.triageLevel.toUpperCase(),
      'Primary Doctor': p.primaryDoctor,
      'Room / Bed': `${p.roomNumber || 'N/A'} - ${p.bedNumber || 'N/A'}`,
      'Admission Date': p.admissionDate,
      'Contact Phone': p.phone,
      'Email': p.email,
      'Insurance Provider': p.insuranceProvider,
      'Policy Number': p.insurancePolicyNumber,
      'Allergies': p.allergies?.join(', ') || 'NKDA',
      'Active Diagnoses': p.diagnoses?.join(', ') || 'None',
      'Medications': p.medications?.map(m => `${m.name} (${m.dosage})`).join('; ') || 'None',
      'Latest BP': latestVital ? `${latestVital.bloodPressureSys}/${latestVital.bloodPressureDia}` : 'N/A',
      'Heart Rate': latestVital ? latestVital.heartRate : 'N/A',
      'SpO2 (%)': latestVital ? latestVital.spo2 : 'N/A',
      'Temperature (°F)': latestVital ? latestVital.temperature : 'N/A',
      'Clinical Notes': p.clinicalNotes || ''
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(exportRows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Patients');

  const extension = format === 'csv' ? 'csv' : 'xlsx';
  const fullFileName = `${filename}_${new Date().toISOString().split('T')[0]}.${extension}`;
  
  if (format === 'csv') {
    XLSX.writeFile(workbook, fullFileName, { bookType: 'csv' });
  } else {
    XLSX.writeFile(workbook, fullFileName, { bookType: 'xlsx' });
  }
}
