import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Patient, PatientLocation } from '../types';
import { MOCK_PATIENTS } from '../data/mockData';

interface PatientContextType {
  patients: Patient[];
  selectedPatientId: string | null;
  setSelectedPatientId: (id: string | null) => void;
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  deletePatient: (id: string) => void;
  transferPatient: (id: string, newLocation: PatientLocation) => void;
  toggleConductStatus: (patientId: string, evoId: string, conductId: string) => void;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export function PatientProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const addPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: Math.random().toString(36).substring(2, 9),
    };
    setPatients(prev => [...prev, newPatient]);
    setSelectedPatientId(newPatient.id);
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePatient = (id: string) => {
    setPatients(prev => prev.filter(p => p.id !== id));
    if (selectedPatientId === id) {
      setSelectedPatientId(null);
    }
  };

  const transferPatient = (id: string, newLocation: PatientLocation) => {
    updatePatient(id, { location: newLocation });
  };

  const toggleConductStatus = (patientId: string, evoId: string, conductId: string) => {
    setPatients(prev => prev.map(p => {
      if (p.id !== patientId) return p;
      const newEvolutions = p.evolutions.map(e => {
        if (e.id !== evoId) return e;
        const newConducts = e.conducts.map(c => 
          c.id === conductId ? { ...c, status: c.status === 'pending' ? 'done' : 'pending' as const } : c
        );
        return { ...e, conducts: newConducts };
      });
      return { ...p, evolutions: newEvolutions };
    }));
  };

  return (
    <PatientContext.Provider value={{
      patients,
      selectedPatientId,
      setSelectedPatientId,
      addPatient,
      updatePatient,
      deletePatient,
      transferPatient,
      toggleConductStatus
    }}>
      {children}
    </PatientContext.Provider>
  );
}

export function usePatients() {
  const context = useContext(PatientContext);
  if (context === undefined) {
    throw new Error('usePatients must be used within a PatientProvider');
  }
  return context;
}
