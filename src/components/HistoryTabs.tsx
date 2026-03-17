import React, { useState } from 'react';
import { Patient } from '../types';
import { usePatients } from '../context/PatientContext';
import { FileText, Pill, History } from 'lucide-react';

export function HistoryTabs({ patient }: { patient: Patient }) {
  const { updatePatient } = usePatients();
  const [activeTab, setActiveTab] = useState<'hma' | 'pmh' | 'meds'>('hma');

  const tabs = [
    { id: 'hma', label: 'História de Admissão', icon: <History size={16} /> },
    { id: 'pmh', label: 'Antecedentes Pessoais', icon: <FileText size={16} /> },
    { id: 'meds', label: 'Medicamentos de Uso Habitual', icon: <Pill size={16} /> },
  ] as const;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (activeTab === 'hma') updatePatient(patient.id, { admissionHistory: e.target.value });
    if (activeTab === 'pmh') updatePatient(patient.id, { pastMedicalHistory: e.target.value });
    if (activeTab === 'meds') updatePatient(patient.id, { homeMedications: e.target.value });
  };

  const getValue = () => {
    if (activeTab === 'hma') return patient.admissionHistory;
    if (activeTab === 'pmh') return patient.pastMedicalHistory;
    if (activeTab === 'meds') return patient.homeMedications;
    return '';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 mb-4 overflow-hidden">
      <div className="flex border-b border-slate-200 bg-slate-50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-medium transition-colors ${
              activeTab === tab.id 
                ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            {React.cloneElement(tab.icon, { size: 14 })}
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-4">
        <textarea
          value={getValue()}
          onChange={handleChange}
          placeholder={`Digite aqui os detalhes de ${tabs.find(t => t.id === activeTab)?.label.toLowerCase()}...`}
          className="w-full h-24 p-2.5 border border-slate-200 rounded-md text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-y"
        />
      </div>
    </div>
  );
}
