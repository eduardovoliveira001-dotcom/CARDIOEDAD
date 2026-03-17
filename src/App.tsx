import React from 'react';
import { PatientProvider } from './context/PatientContext';
import { Sidebar } from './components/Sidebar';
import { PatientView } from './components/PatientView';

export default function App() {
  return (
    <PatientProvider>
      <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-900 font-sans">
        <Sidebar />
        <PatientView />
      </div>
    </PatientProvider>
  );
}
