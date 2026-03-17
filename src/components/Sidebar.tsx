import React, { useState } from 'react';
import { usePatients } from '../context/PatientContext';
import { Users, Plus, ChevronRight, ChevronDown, User, X } from 'lucide-react';

export function Sidebar() {
  const { patients, selectedPatientId, setSelectedPatientId, addPatient } = usePatients();
  const [openSection, setOpenSection] = useState<'UTI' | 'ENFERMARIA'>('UTI');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPatient, setNewPatient] = useState({ name: '', age: '', bed: '', weight: '', location: 'UTI' as 'UTI' | 'ENFERMARIA' });

  const utiPatients = patients.filter(p => p.location === 'UTI');
  const enfPatients = patients.filter(p => p.location === 'ENFERMARIA');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatient.name || !newPatient.age || !newPatient.bed || !newPatient.weight) return;
    
    addPatient({
      name: newPatient.name,
      age: Number(newPatient.age),
      bed: newPatient.bed,
      weight: Number(newPatient.weight),
      location: newPatient.location,
      admissionDate: new Date().toISOString().split('T')[0],
      diagnoses: [],
      admissionHistory: '',
      pastMedicalHistory: '',
      homeMedications: '',
      labTests: ['NA', 'K', 'UR', 'CR', 'HB', 'HT', 'LT', 'PLAQ', 'PH', 'PO2', 'PCO2', 'BIC', 'SAT', 'SATV', 'LACT', 'CAI', 'MG', 'P'],
      labResults: [],
      evolutions: [],
      currentPrescription: ''
    });
    
    setIsModalOpen(false);
    setNewPatient({ name: '', age: '', bed: '', weight: '', location: 'UTI' });
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800 relative z-20">
      <div className="p-4 border-b border-slate-800 flex items-center gap-2">
        <div className="bg-blue-600 p-2 rounded-lg text-white">
          <Users size={20} />
        </div>
        <h1 className="font-semibold text-slate-100 leading-tight">Evolução<br/>Cardiológica</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {/* UTI Section */}
        <div className="mb-2">
          <button
            onClick={() => setOpenSection(openSection === 'UTI' ? 'ENFERMARIA' : 'UTI')}
            className="w-full px-4 py-2 flex items-center justify-between text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              UTI ({utiPatients.length})
            </span>
            {openSection === 'UTI' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          
          {openSection === 'UTI' && (
            <div className="mt-1 space-y-1">
              {utiPatients.map(patient => (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
                    selectedPatientId === patient.id 
                      ? 'bg-blue-600/20 text-blue-400 border-r-2 border-blue-500' 
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <User size={16} className="opacity-50" />
                  <div className="truncate">
                    <div className="font-medium truncate">{patient.name}</div>
                    <div className="text-xs opacity-60">{patient.bed}</div>
                  </div>
                </button>
              ))}
              {utiPatients.length === 0 && (
                <div className="px-8 py-2 text-xs text-slate-500 italic">Nenhum paciente</div>
              )}
            </div>
          )}
        </div>

        {/* Enfermaria Section */}
        <div>
          <button
            onClick={() => setOpenSection(openSection === 'ENFERMARIA' ? 'UTI' : 'ENFERMARIA')}
            className="w-full px-4 py-2 flex items-center justify-between text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Enfermaria ({enfPatients.length})
            </span>
            {openSection === 'ENFERMARIA' ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
          
          {openSection === 'ENFERMARIA' && (
            <div className="mt-1 space-y-1">
              {enfPatients.map(patient => (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatientId(patient.id)}
                  className={`w-full text-left px-4 py-2 text-sm flex items-center gap-3 transition-colors ${
                    selectedPatientId === patient.id 
                      ? 'bg-blue-600/20 text-blue-400 border-r-2 border-blue-500' 
                      : 'hover:bg-slate-800 text-slate-300'
                  }`}
                >
                  <User size={16} className="opacity-50" />
                  <div className="truncate">
                    <div className="font-medium truncate">{patient.name}</div>
                    <div className="text-xs opacity-60">{patient.bed}</div>
                  </div>
                </button>
              ))}
              {enfPatients.length === 0 && (
                <div className="px-8 py-2 text-xs text-slate-500 italic">Nenhum paciente</div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-4 border-t border-slate-800">
        <button 
          className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2 px-4 rounded-lg text-sm font-medium transition-colors"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={16} />
          Novo Paciente
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white text-slate-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-slate-200">
              <h3 className="font-semibold text-lg">Adicionar Paciente</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
                <input required type="text" value={newPatient.name} onChange={e => setNewPatient({...newPatient, name: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Idade</label>
                  <input required type="number" value={newPatient.age} onChange={e => setNewPatient({...newPatient, age: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Peso (kg)</label>
                  <input required type="number" step="0.1" value={newPatient.weight} onChange={e => setNewPatient({...newPatient, weight: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Leito</label>
                  <input required type="text" value={newPatient.bed} onChange={e => setNewPatient({...newPatient, bed: e.target.value})} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Setor</label>
                  <select value={newPatient.location} onChange={e => setNewPatient({...newPatient, location: e.target.value as any})} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">
                    <option value="UTI">UTI</option>
                    <option value="ENFERMARIA">Enfermaria</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">Cancelar</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">Adicionar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
