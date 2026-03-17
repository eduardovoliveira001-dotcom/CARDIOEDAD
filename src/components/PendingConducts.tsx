import React from 'react';
import { Patient } from '../types';
import { usePatients } from '../context/PatientContext';
import { AlertCircle, Circle } from 'lucide-react';

export function PendingConducts({ patient }: { patient: Patient }) {
  const { toggleConductStatus } = usePatients();

  const pendingItems = patient.evolutions.flatMap(evo => 
    evo.conducts
      .filter(c => c.status === 'pending')
      .map(c => ({ ...c, evoDate: evo.date, evoId: evo.id }))
  );

  if (pendingItems.length === 0) return null;

  return (
    <div className="bg-amber-50 rounded-xl border border-amber-200 p-3 mb-4">
      <div className="flex items-center gap-1.5 mb-2 text-amber-800">
        <AlertCircle size={16} />
        <h3 className="text-xs font-semibold uppercase tracking-wider">Pendências em Aberto</h3>
      </div>
      <div className="space-y-1.5">
        {pendingItems.map(item => (
          <div key={item.id} className="flex items-start gap-2 text-xs">
            <button 
              onClick={() => toggleConductStatus(patient.id, item.evoId, item.id)}
              className="mt-0.5 flex-shrink-0 text-amber-500 hover:text-amber-600 transition-colors"
            >
              <Circle size={14} />
            </button>
            <div className="flex-1 flex flex-wrap items-center gap-x-2">
              <span className="text-slate-700 font-medium">{item.text}</span>
              <span className="text-amber-600/70 text-[10px] font-medium">({new Date(item.evoDate).toLocaleDateString('pt-BR')})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
