import React, { useState } from 'react';
import { Patient } from '../types';
import { usePatients } from '../context/PatientContext';
import { Calendar, Bed, Weight, User, ArrowRightLeft, UserMinus, Edit2, Check, X } from 'lucide-react';

interface PatientHeaderProps {
  patient: Patient;
}

export function PatientHeader({ patient }: PatientHeaderProps) {
  const { updatePatient, transferPatient, deletePatient } = usePatients();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: patient.name,
    age: patient.age,
    bed: patient.bed,
    weight: patient.weight,
    admissionDate: patient.admissionDate
  });

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'transfer' | 'discharge' | null;
  }>({ isOpen: false, type: null });

  const calculateDays = (dateStr: string) => {
    const start = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays;
  };

  const daysHospitalized = calculateDays(patient.admissionDate);

  const handleSaveEdit = () => {
    updatePatient(patient.id, {
      name: editData.name,
      age: Number(editData.age),
      bed: editData.bed,
      weight: Number(editData.weight),
      admissionDate: editData.admissionDate
    });
    setIsEditing(false);
  };

  const handleConfirmAction = () => {
    if (modalState.type === 'transfer') {
      const newLoc = patient.location === 'UTI' ? 'ENFERMARIA' : 'UTI';
      transferPatient(patient.id, newLoc);
    } else if (modalState.type === 'discharge') {
      deletePatient(patient.id);
    }
    setModalState({ isOpen: false, type: null });
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4 relative group">
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="absolute top-4 right-4 text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
            title="Editar dados do paciente"
          >
            <Edit2 size={16} />
          </button>
        )}

        <div className="flex justify-between items-start mb-3 pr-8">
          {isEditing ? (
            <div className="flex-1 mr-4">
              <input 
                type="text" 
                value={editData.name}
                onChange={e => setEditData({...editData, name: e.target.value})}
                className="w-full text-xl font-bold text-slate-800 border-b border-blue-300 focus:outline-none focus:border-blue-600 bg-slate-50 px-1"
                placeholder="Nome do paciente"
              />
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                {patient.name}
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                  patient.location === 'UTI' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {patient.location}
                </span>
              </h2>
            </div>
          )}
          
          <div className="flex gap-2">
            <button 
              onClick={() => setModalState({ isOpen: true, type: 'transfer' })}
              className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
            >
              <ArrowRightLeft size={14} />
              Transferir
            </button>
            <button 
              onClick={() => setModalState({ isOpen: true, type: 'discharge' })}
              className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-md transition-colors"
            >
              <UserMinus size={14} />
              Alta/Remover
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-slate-100 p-1.5 rounded-md"><User size={16} className="text-slate-500"/></div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase">Idade</div>
              {isEditing ? (
                <input 
                  type="number" 
                  value={editData.age}
                  onChange={e => setEditData({...editData, age: Number(e.target.value)})}
                  className="w-16 text-xs font-semibold text-slate-700 border-b border-blue-300 focus:outline-none bg-slate-50 px-1"
                />
              ) : (
                <div className="text-xs font-semibold text-slate-700">{patient.age} anos</div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-slate-100 p-1.5 rounded-md"><Bed size={16} className="text-slate-500"/></div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase">Leito</div>
              {isEditing ? (
                <input 
                  type="text" 
                  value={editData.bed}
                  onChange={e => setEditData({...editData, bed: e.target.value})}
                  className="w-20 text-xs font-semibold text-slate-700 border-b border-blue-300 focus:outline-none bg-slate-50 px-1"
                />
              ) : (
                <div className="text-xs font-semibold text-slate-700">{patient.bed}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-slate-100 p-1.5 rounded-md"><Weight size={16} className="text-slate-500"/></div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase">Peso</div>
              {isEditing ? (
                <input 
                  type="number" 
                  value={editData.weight}
                  onChange={e => setEditData({...editData, weight: Number(e.target.value)})}
                  className="w-16 text-xs font-semibold text-slate-700 border-b border-blue-300 focus:outline-none bg-slate-50 px-1"
                />
              ) : (
                <div className="text-xs font-semibold text-slate-700">{patient.weight} kg</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-slate-100 p-1.5 rounded-md"><Calendar size={16} className="text-slate-500"/></div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase">Admissão</div>
              {isEditing ? (
                <input 
                  type="date" 
                  value={editData.admissionDate}
                  onChange={e => setEditData({...editData, admissionDate: e.target.value})}
                  className="text-xs font-semibold text-slate-700 border-b border-blue-300 focus:outline-none bg-slate-50 px-1"
                />
              ) : (
                <div className="text-xs font-semibold text-slate-700">{new Date(patient.admissionDate).toLocaleDateString('pt-BR')}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-blue-50 p-1.5 rounded-md"><Calendar size={16} className="text-blue-500"/></div>
            <div>
              <div className="text-[10px] font-medium text-blue-400 uppercase">Dias Int.</div>
              <div className="text-xs font-bold text-blue-700">{daysHospitalized} {daysHospitalized === 1 ? 'dia' : 'dias'}</div>
            </div>
          </div>
        </div>

        {isEditing && (
          <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
            <button 
              onClick={() => {
                setIsEditing(false);
                setEditData({
                  name: patient.name,
                  age: patient.age,
                  bed: patient.bed,
                  weight: patient.weight,
                  admissionDate: patient.admissionDate
                });
              }}
              className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSaveEdit}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
            >
              <Check size={14} />
              Salvar
            </button>
          </div>
        )}
      </div>

      {/* Custom Modal for Confirmations */}
      {modalState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-800">
                {modalState.type === 'transfer' ? 'Confirmar Transferência' : 'Confirmar Alta/Remoção'}
              </h3>
              <button 
                onClick={() => setModalState({ isOpen: false, type: null })}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 text-sm text-slate-600">
              {modalState.type === 'transfer' ? (
                <p>Deseja transferir <strong>{patient.name}</strong> para <strong>{patient.location === 'UTI' ? 'ENFERMARIA' : 'UTI'}</strong>?</p>
              ) : (
                <p>Deseja dar alta ou remover <strong>{patient.name}</strong> da lista de pacientes?</p>
              )}
            </div>
            <div className="p-4 bg-slate-50 flex justify-end gap-2">
              <button 
                onClick={() => setModalState({ isOpen: false, type: null })}
                className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
              >
                Cancelar
              </button>
              <button 
                onClick={handleConfirmAction}
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
                  modalState.type === 'transfer' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
