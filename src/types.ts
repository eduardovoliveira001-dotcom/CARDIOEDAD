export type PatientLocation = 'UTI' | 'ENFERMARIA';

export interface DiagnosticHypothesis {
  id: string;
  text: string;
}

export interface LabResult {
  date: string; // YYYY-MM-DD
  values: Record<string, string>;
}

export interface ConductItem {
  id: string;
  text: string;
  status: 'pending' | 'done';
}

export interface DailyEvolution {
  id: string;
  date: string; // YYYY-MM-DD
  vitalSigns: {
    temp: string;
    fc: string;
    pas: string;
    pad: string;
    sat: string;
    dextro: string;
  };
  clinicalImpression: string;
  prescription: string;
  conducts: ConductItem[];
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'document';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  bed: string;
  weight: number;
  admissionDate: string; // YYYY-MM-DD
  location: PatientLocation;
  diagnoses: DiagnosticHypothesis[];
  admissionHistory: string;
  pastMedicalHistory: string;
  homeMedications: string;
  labTests: string[]; // List of tracked lab tests
  labResults: LabResult[];
  evolutions: DailyEvolution[];
  currentPrescription: string;
  attachments?: Attachment[];
}
