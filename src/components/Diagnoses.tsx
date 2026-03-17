import React, { useState } from 'react';
import { Patient, DiagnosticHypothesis } from '../types';
import { usePatients } from '../context/PatientContext';
import { GripVertical, Trash2, Plus, Activity, Edit2, Check } from 'lucide-react';

export function Diagnoses({ patient }: { patient: Patient }) {
  const { updatePatient } = usePatients();
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiagnosis.trim()) return;
    
    const newHd: DiagnosticHypothesis = {
      id: Math.random().toString(36).substring(2, 9),
      text: newDiagnosis.trim()
    };
    
    updatePatient(patient.id, {
      diagnoses: [...patient.diagnoses, newHd]
    });
    setNewDiagnosis('');
  };

  const handleRemove = (id: string) => {
    updatePatient(patient.id, {
      diagnoses: patient.diagnoses.filter(d => d.id !== id)
    });
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newDiagnoses = [...patient.diagnoses];
    if (direction === 'up' && index > 0) {
      [newDiagnoses[index - 1], newDiagnoses[index]] = [newDiagnoses[index], newDiagnoses[index - 1]];
    } else if (direction === 'down' && index < newDiagnoses.length - 1) {
      [newDiagnoses[index + 1], newDiagnoses[index]] = [newDiagnoses[index], newDiagnoses[index + 1]];
    }
    updatePatient(patient.id, { diagnoses: newDiagnoses });
  };

  const startEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditValue(text);
  };

  const saveEdit = (id: string) => {
    if (!editValue.trim()) return;
    updatePatient(patient.id, {
      diagnoses: patient.diagnoses.map(d => d.id === id ? { ...d, text: editValue.trim() } : d)
    });
    setEditingId(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Activity className="text-blue-600" size={18} />
        <h3 className="text-base font-semibold text-slate-800">Hipóteses Diagnósticas</h3>
      </div>

      <div className="space-y-1.5 mb-3">
        {patient.diagnoses.map((hd, index) => (
          <div key={hd.id} className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-md border border-slate-100 group">
            <div className="flex flex-col gap-0.5 text-slate-400">
              <button 
                onClick={() => handleMove(index, 'up')} 
                disabled={index === 0}
                className="hover:text-slate-600 disabled:opacity-30 p-0.5"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
              </button>
              <button 
                onClick={() => handleMove(index, 'down')} 
                disabled={index === patient.diagnoses.length - 1}
                className="hover:text-slate-600 disabled:opacity-30 p-0.5"
              >
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
            
            {editingId === hd.id ? (
              <div className="flex-1 flex gap-2">
                <input 
                  autoFocus
                  type="text" 
                  value={editValue} 
                  onChange={e => setEditValue(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') saveEdit(hd.id); if (e.key === 'Escape') setEditingId(null); }}
                  className="flex-1 border border-blue-300 rounded px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <button onClick={() => saveEdit(hd.id)} className="text-emerald-600 hover:text-emerald-700 p-1"><Check size={14}/></button>
              </div>
            ) : (
              <>
                <span className="flex-1 text-slate-700 font-medium text-xs">{index + 1}. {hd.text}</span>
                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => startEdit(hd.id, hd.text)}
                    className="text-slate-400 hover:text-blue-500 p-1.5"
                    title="Editar"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={() => handleRemove(hd.id)}
                    className="text-slate-400 hover:text-red-500 p-1.5"
                    title="Remover"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
        {patient.diagnoses.length === 0 && (
          <div className="text-xs text-slate-500 italic py-1">Nenhuma hipótese diagnóstica cadastrada.</div>
        )}
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={newDiagnosis}
          onChange={(e) => setNewDiagnosis(e.target.value)}
          placeholder="Nova hipótese diagnóstica..."
          className="flex-1 border border-slate-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button 
          type="submit"
          disabled={!newDiagnosis.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Plus size={14} />
          Adicionar
        </button>
      </form>
    </div>
  );
}
