import { Patient } from '../types';

export const INITIAL_LAB_TESTS = [
  'NA', 'K', 'UR', 'CR', 'HB', 'HT', 'LT', 'PLAQ', 'PH', 'PO2', 'PCO2', 'BIC', 'SAT', 'SATV', 'LACT', 'CAI', 'MG', 'P'
];

export const MOCK_PATIENTS: Patient[] = [
  {
    id: '1',
    name: 'João da Silva',
    age: 65,
    bed: 'Leito 01',
    weight: 78.5,
    admissionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 5 days ago
    location: 'UTI',
    diagnoses: [
      { id: 'd1', text: 'Infarto Agudo do Miocárdio com Supradesnivelamento de ST' },
      { id: 'd2', text: 'Hipertensão Arterial Sistêmica' },
      { id: 'd3', text: 'Diabetes Mellitus Tipo 2' }
    ],
    admissionHistory: 'Paciente admitido na emergência com dor torácica típica iniciada há 2 horas, irradiada para membro superior esquerdo, associada a sudorese e náuseas.',
    pastMedicalHistory: 'HAS há 10 anos, DM2 há 5 anos. Nega tabagismo. Etilismo social.',
    homeMedications: 'Losartana 50mg 12/12h\nMetformina 850mg 12/12h',
    labTests: [...INITIAL_LAB_TESTS],
    labResults: [
      {
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        values: { 'NA': '140', 'K': '4.2', 'UR': '45', 'CR': '1.1', 'HB': '13.5', 'HT': '40', 'LT': '8500', 'PLAQ': '250000' }
      },
      {
        date: new Date().toISOString().split('T')[0],
        values: { 'NA': '138', 'K': '4.5', 'UR': '40', 'CR': '1.0', 'HB': '13.2', 'HT': '39', 'LT': '7800', 'PLAQ': '245000' }
      }
    ],
    currentPrescription: '1. Dieta oral para diabético\n2. AAS 100mg VO 1x/dia\n3. Clopidogrel 75mg VO 1x/dia\n4. Enoxaparina 1mg/kg SC 12/12h\n5. Atorvastatina 80mg VO 1x/dia\n6. Captopril 25mg VO 8/8h\n7. Metoprolol 25mg VO 12/12h',
    evolutions: [
      {
        id: 'e1',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        vitalSigns: { temp: '36.5', fc: '75', pas: '120', pad: '80', sat: '96', dextro: '145' },
        clinicalImpression: 'Paciente evolui bem, sem dor torácica. Hemodinamicamente estável.',
        prescription: '1. Dieta oral para diabético\n2. AAS 100mg VO 1x/dia\n3. Clopidogrel 75mg VO 1x/dia\n4. Enoxaparina 1mg/kg SC 12/12h\n5. Atorvastatina 80mg VO 1x/dia\n6. Captopril 25mg VO 8/8h',
        conducts: [
          { id: 'c1', text: 'Solicitar ecocardiograma transtorácico', status: 'done' },
          { id: 'c2', text: 'Avaliar alta da UTI amanhã', status: 'pending' }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    age: 72,
    bed: 'Leito 15',
    weight: 65.0,
    admissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 2 days ago
    location: 'ENFERMARIA',
    diagnoses: [
      { id: 'd1', text: 'Insuficiência Cardíaca Descompensada (Perfil B)' },
      { id: 'd2', text: 'Fibrilação Atrial Crônica' }
    ],
    admissionHistory: 'Admitida por dispneia aos mínimos esforços e ortopneia, associada a edema de membros inferiores.',
    pastMedicalHistory: 'ICFEr (FE 35%), FA crônica anticoagulada. Hipotireoidismo.',
    homeMedications: 'Carvedilol 12.5mg 12/12h\nEnalapril 10mg 12/12h\nFurosemida 40mg 1x/dia\nApixabana 5mg 12/12h\nLevotiroxina 50mcg 1x/dia',
    labTests: [...INITIAL_LAB_TESTS],
    labResults: [],
    currentPrescription: '1. Dieta hipossódica\n2. Furosemida 40mg EV 8/8h\n3. Carvedilol 6.25mg VO 12/12h\n4. Enalapril 5mg VO 12/12h\n5. Apixabana 5mg VO 12/12h',
    evolutions: []
  }
];
