import React from 'react';
import { usePatients } from '../context/PatientContext';
import { PatientHeader } from './PatientHeader';
import { Diagnoses } from './Diagnoses';
import { HistoryTabs } from './HistoryTabs';
import { LabTable } from './LabTable';
import { Evolutions } from './Evolutions';
import { PendingConducts } from './PendingConducts';
import { Attachments } from './Attachments';

export function PatientView() {
  const { patients, selectedPatientId } = usePatients();
  
  const patient = patients.find(p => p.id === selectedPatientId);

  if (!patient) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
        <div className="w-24 h-24 mb-6 rounded-full bg-slate-100 flex items-center justify-center">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-50"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <h2 className="text-xl font-medium text-slate-600 mb-2">Nenhum paciente selecionado</h2>
        <p className="text-sm">Selecione um paciente na lista lateral para visualizar sua evolução.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-slate-50/50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto">
        <PatientHeader patient={patient} />
        <PendingConducts patient={patient} />
        <Diagnoses patient={patient} />
        <HistoryTabs patient={patient} />
        <LabTable patient={patient} />
        <Evolutions patient={patient} />
        <Attachments patient={patient} />
      </div>
    </div>
  );
}
