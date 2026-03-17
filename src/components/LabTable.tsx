import React, { useState } from 'react';
import { Patient, LabResult } from '../types';
import { usePatients } from '../context/PatientContext';
import { TestTube, Plus, CalendarPlus, ArrowUp, ArrowDown } from 'lucide-react';

const NORMAL_RANGES: Record<string, [number, number]> = {
  'NA': [135, 145], 'K': [3.5, 5.1], 'UR': [15, 50], 'CR': [0.7, 1.2],
  'HB': [12, 16], 'HT': [36, 50], 'LT': [4000, 11000], 'PLAQ': [150000, 450000],
  'PH': [7.35, 7.45], 'PO2': [80, 100], 'PCO2': [35, 45], 'BIC': [22, 26],
  'SAT': [92, 100], 'SATV': [65, 75], 'LACT': [0.5, 2.0], 'CAI': [1.10, 1.30],
  'MG': [1.7, 2.2], 'P': [2.5, 4.5]
};

const formatTestName = (name: string) => {
  if (!name) return '';
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

export function LabTable({ patient }: { patient: Patient }) {
  const { updatePatient } = usePatients();
  const [newTestName, setNewTestName] = useState('');

  const handleAddTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestName.trim() || patient.labTests.includes(newTestName.trim().toUpperCase())) return;
    
    updatePatient(patient.id, {
      labTests: [...patient.labTests, newTestName.trim().toUpperCase()]
    });
    setNewTestName('');
  };

  const handleAddDate = () => {
    const today = new Date().toISOString().split('T')[0];
    if (patient.labResults.some(r => r.date === today)) {
      alert('Já existe uma coluna para a data de hoje.');
      return;
    }
    
    const newResult: LabResult = {
      date: today,
      values: {}
    };
    
    updatePatient(patient.id, {
      labResults: [...patient.labResults, newResult].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    });
  };

  const handleValueChange = (date: string, test: string, value: string) => {
    const newResults = patient.labResults.map(result => {
      if (result.date === date) {
        return {
          ...result,
          values: { ...result.values, [test]: value }
        };
      }
      return result;
    });
    
    updatePatient(patient.id, { labResults: newResults });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <TestTube className="text-purple-600" size={18} />
          <h3 className="text-base font-semibold text-slate-800">Exames Laboratoriais</h3>
        </div>
        <button 
          onClick={handleAddDate}
          className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors"
        >
          <CalendarPlus size={14} />
          Nova Data
        </button>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-md mb-3">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
            <tr>
              <th className="px-3 py-2 border-r border-slate-200 min-w-[100px]">Exame</th>
              {patient.labResults.map(result => (
                <th key={result.date} className="px-2 py-2 border-r border-slate-200 min-w-[80px] text-center">
                  {new Date(result.date).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {patient.labTests.map(test => (
              <tr key={test} className="border-b border-slate-100 hover:bg-slate-50/50">
                <td className="px-3 py-1.5 border-r border-slate-200 font-medium text-slate-700 bg-slate-50/30">
                  {formatTestName(test)}
                </td>
                {patient.labResults.map((result, index) => {
                  const valStr = result.values[test] || '';
                  const currentValue = parseFloat(valStr.replace(',', '.'));
                  let isAltered = false;
                  let trend: 'up' | 'down' | null = null;
                  
                  if (!isNaN(currentValue) && NORMAL_RANGES[test]) {
                    const [min, max] = NORMAL_RANGES[test];
                    if (currentValue < min || currentValue > max) isAltered = true;
                  }
                  
                  const prevResult = patient.labResults[index - 1];
                  if (prevResult && prevResult.values[test]) {
                    const prevValue = parseFloat(prevResult.values[test].replace(',', '.'));
                    if (!isNaN(currentValue) && !isNaN(prevValue)) {
                      if (currentValue > prevValue) trend = 'up';
                      else if (currentValue < prevValue) trend = 'down';
                    }
                  }

                  return (
                    <td key={`${result.date}-${test}`} className="px-1 py-1 border-r border-slate-200">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="text"
                          value={valStr}
                          onChange={(e) => handleValueChange(result.date, test, e.target.value)}
                          className={`w-full bg-transparent border-none focus:ring-1 focus:ring-purple-500 rounded px-1 py-0.5 text-center text-xs ${isAltered ? 'text-red-600 font-bold' : 'text-slate-700'}`}
                          placeholder="-"
                        />
                        {trend === 'up' && <ArrowUp size={10} className="absolute right-0 text-slate-400 pointer-events-none" />}
                        {trend === 'down' && <ArrowDown size={10} className="absolute right-0 text-slate-400 pointer-events-none" />}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        {patient.labResults.length === 0 && (
          <div className="text-center py-6 text-slate-500 text-xs italic">
            Nenhum resultado de exame cadastrado. Clique em "Nova Data" para começar.
          </div>
        )}
      </div>

      <form onSubmit={handleAddTest} className="flex gap-2 max-w-sm">
        <input
          type="text"
          value={newTestName}
          onChange={(e) => setNewTestName(e.target.value)}
          placeholder="Adicionar novo exame..."
          className="flex-1 border border-slate-200 rounded-md px-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-purple-500 uppercase"
        />
        <button 
          type="submit"
          disabled={!newTestName.trim()}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Plus size={14} />
          Adicionar
        </button>
      </form>
    </div>
  );
}
