import React, { useState } from 'react';
import { Patient, DailyEvolution, ConductItem } from '../types';
import { usePatients } from '../context/PatientContext';
import { FileSignature, Activity, ClipboardList, CheckCircle2, Circle, Plus, ChevronDown, ChevronUp } from 'lucide-react';

export function Evolutions({ patient }: { patient: Patient }) {
  const { updatePatient } = usePatients();
  const [expandedEvolutions, setExpandedEvolutions] = useState<string[]>([]);

  const handleAddEvolution = () => {
    const today = new Date().toISOString().split('T')[0];
    if (patient.evolutions.some(e => e.date === today)) {
      alert('Já existe uma evolução para a data de hoje.');
      return;
    }

    const newEvo: DailyEvolution = {
      id: Math.random().toString(36).substring(2, 9),
      date: today,
      vitalSigns: { temp: '', fc: '', pas: '', pad: '', sat: '', dextro: '' },
      clinicalImpression: '',
      prescription: patient.currentPrescription, // Copy current prescription
      conducts: []
    };

    updatePatient(patient.id, {
      evolutions: [newEvo, ...patient.evolutions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    });
    setExpandedEvolutions(prev => [...prev, newEvo.id]);
  };

  const toggleEvolution = (id: string) => {
    setExpandedEvolutions(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const updateEvolution = (evoId: string, updates: Partial<DailyEvolution>) => {
    const newEvolutions = patient.evolutions.map(e => e.id === evoId ? { ...e, ...updates } : e);
    updatePatient(patient.id, { evolutions: newEvolutions });
    
    // If prescription is updated, sync it with the global current prescription
    if (updates.prescription !== undefined) {
      updatePatient(patient.id, { currentPrescription: updates.prescription, evolutions: newEvolutions });
    }
  };

  const handleAddConduct = (evoId: string, text: string) => {
    if (!text.trim()) return;
    const evo = patient.evolutions.find(e => e.id === evoId);
    if (!evo) return;

    const newConduct: ConductItem = {
      id: Math.random().toString(36).substring(2, 9),
      text: text.trim(),
      status: 'pending'
    };

    updateEvolution(evoId, { conducts: [...evo.conducts, newConduct] });
  };

  const toggleConductStatus = (evoId: string, conductId: string) => {
    const evo = patient.evolutions.find(e => e.id === evoId);
    if (!evo) return;

    const newConducts: ConductItem[] = evo.conducts.map(c => 
      c.id === conductId ? { ...c, status: c.status === 'pending' ? 'done' : 'pending' } : c
    );

    updateEvolution(evoId, { conducts: newConducts });
  };

  return (
    <div className="space-y-4">
      {/* Current Prescription Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex items-center gap-2 mb-3">
          <FileSignature className="text-emerald-600" size={18} />
          <h3 className="text-base font-semibold text-slate-800">Prescrição Médica Atual</h3>
        </div>
        <textarea
          value={patient.currentPrescription}
          onChange={(e) => updatePatient(patient.id, { currentPrescription: e.target.value })}
          placeholder="Digite a prescrição atual..."
          className="w-full h-32 p-2.5 border border-slate-200 rounded-md text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-y font-mono"
        />
        <p className="text-[10px] text-slate-500 mt-1.5 italic">
          * As alterações aqui serão refletidas na próxima evolução diária.
        </p>
      </div>

      {/* Evolutions List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <ClipboardList className="text-orange-600" size={18} />
            <h3 className="text-base font-semibold text-slate-800">Evoluções Diárias</h3>
          </div>
          <button 
            onClick={handleAddEvolution}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-orange-600 hover:bg-orange-700 rounded-md transition-colors shadow-sm"
          >
            <Plus size={14} />
            Evolução de Hoje
          </button>
        </div>

        <div className="space-y-3">
          {patient.evolutions.map((evo, index) => {
            const isExpanded = expandedEvolutions.includes(evo.id) || (index === 0 && expandedEvolutions.length === 0);
            const dateStr = new Date(evo.date).toLocaleDateString('pt-BR');
            
            return (
              <div key={evo.id} className="border border-slate-200 rounded-lg overflow-hidden">
                <button 
                  onClick={() => toggleEvolution(evo.id)}
                  className={`w-full flex items-center justify-between p-3 text-left transition-colors ${
                    isExpanded ? 'bg-orange-50 border-b border-slate-200' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                    Evolução - {dateStr}
                    {index === 0 && <span className="text-[10px] bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded-full font-medium">Atual</span>}
                  </span>
                  {isExpanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                </button>

                {isExpanded && (
                  <div className="p-4 space-y-4 bg-white">
                    {/* Vital Signs */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                        <Activity size={14} className="text-rose-500" />
                        Sinais Vitais
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
                        {[
                          { key: 'temp', label: 'Temp (ºC)', placeholder: '36.5' },
                          { key: 'fc', label: 'FC (bpm)', placeholder: '80' },
                          { key: 'pas', label: 'PAS (mmHg)', placeholder: '120' },
                          { key: 'pad', label: 'PAD (mmHg)', placeholder: '80' },
                          { key: 'sat', label: 'SatO2 (%)', placeholder: '98' },
                          { key: 'dextro', label: 'Dextro (mg/dL)', placeholder: '100' },
                        ].map(field => (
                          <div key={field.key}>
                            <label className="block text-[10px] font-medium text-slate-500 mb-0.5">{field.label}</label>
                            <input
                              type="text"
                              value={evo.vitalSigns[field.key as keyof typeof evo.vitalSigns]}
                              onChange={(e) => updateEvolution(evo.id, { 
                                vitalSigns: { ...evo.vitalSigns, [field.key]: e.target.value } 
                              })}
                              placeholder={field.placeholder}
                              className="w-full border border-slate-200 rounded-md px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Clinical Impression */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 mb-1.5">Impressão Clínica</h4>
                      <textarea
                        value={evo.clinicalImpression}
                        onChange={(e) => updateEvolution(evo.id, { clinicalImpression: e.target.value })}
                        placeholder="Descreva a evolução clínica do paciente..."
                        className="w-full h-20 p-2 border border-slate-200 rounded-md text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 resize-y"
                      />
                    </div>

                    {/* Prescription */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 mb-1.5">Prescrição Médica do Dia</h4>
                      <textarea
                        value={evo.prescription}
                        onChange={(e) => updateEvolution(evo.id, { prescription: e.target.value })}
                        placeholder="Prescrição..."
                        className="w-full h-24 p-2 border border-slate-200 rounded-md text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 resize-y font-mono bg-slate-50"
                      />
                      <p className="text-[10px] text-slate-500 mt-1">
                        * Sincronizado automaticamente com a Prescrição Médica Atual.
                      </p>
                    </div>

                    {/* Conducts */}
                    <div>
                      <h4 className="text-xs font-semibold text-slate-700 mb-2">Condutas</h4>
                      <div className="space-y-1.5 mb-2">
                        {evo.conducts.map(conduct => (
                          <div key={conduct.id} className="flex items-start gap-2 p-1.5 rounded-md hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                            <button 
                              onClick={() => toggleConductStatus(evo.id, conduct.id)}
                              className="mt-0.5 flex-shrink-0"
                            >
                              {conduct.status === 'done' 
                                ? <CheckCircle2 size={14} className="text-emerald-500" />
                                : <Circle size={14} className="text-orange-500" />
                              }
                            </button>
                            <span className={`text-xs flex-1 ${conduct.status === 'done' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                              {conduct.text}
                            </span>
                          </div>
                        ))}
                        {evo.conducts.length === 0 && (
                          <div className="text-xs text-slate-500 italic py-1">Nenhuma conduta registrada.</div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Nova conduta..."
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddConduct(evo.id, e.currentTarget.value);
                              e.currentTarget.value = '';
                            }
                          }}
                          className="flex-1 border border-slate-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-orange-500"
                        />
                        <button 
                          onClick={(e) => {
                            const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                            handleAddConduct(evo.id, input.value);
                            input.value = '';
                          }}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors"
                        >
                          Adicionar
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          
          {patient.evolutions.length === 0 && (
            <div className="text-center py-8 text-slate-500 italic bg-slate-50 rounded-lg border border-dashed border-slate-300 text-xs">
              Nenhuma evolução registrada para este paciente.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
