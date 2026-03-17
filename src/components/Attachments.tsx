import React, { useState, useRef } from 'react';
import { Patient, Attachment } from '../types';
import { usePatients } from '../context/PatientContext';
import { Paperclip, Plus, Trash2, Edit2, Check, Image as ImageIcon, FileText, X } from 'lucide-react';

export function Attachments({ patient }: { patient: Patient }) {
  const { updatePatient } = usePatients();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const attachments = patient.attachments || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const newAttachment: Attachment = {
        id: Math.random().toString(36).substring(2, 9),
        name: file.name,
        url: reader.result as string,
        type: file.type.startsWith('image/') ? 'image' : 'document'
      };

      updatePatient(patient.id, {
        attachments: [...attachments, newAttachment]
      });
    };
    reader.readAsDataURL(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleRemove = (id: string) => {
    updatePatient(patient.id, {
      attachments: attachments.filter(a => a.id !== id)
    });
  };

  const startEdit = (id: string, name: string) => {
    setEditingId(id);
    setEditValue(name);
  };

  const saveEdit = (id: string) => {
    if (!editValue.trim()) return;
    updatePatient(patient.id, {
      attachments: attachments.map(a => a.id === id ? { ...a, name: editValue.trim() } : a)
    });
    setEditingId(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Paperclip className="text-indigo-600" size={18} />
          <h3 className="text-base font-semibold text-slate-800">Anexos</h3>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-1 px-2 py-1 text-xs font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
        >
          <Plus size={14} />
          Adicionar
        </button>
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          className="hidden" 
          accept="image/*,.pdf,.doc,.docx"
        />
      </div>

      {attachments.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic border border-dashed border-slate-300 rounded-md">
          Nenhum anexo adicionado.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {attachments.map(attachment => (
            <div key={attachment.id} className="border border-slate-200 rounded-lg overflow-hidden group relative bg-slate-50">
              <div 
                className="aspect-square bg-slate-100 flex items-center justify-center cursor-pointer overflow-hidden"
                onClick={() => attachment.type === 'image' && setPreviewUrl(attachment.url)}
              >
                {attachment.type === 'image' ? (
                  <img src={attachment.url} alt={attachment.name} className="w-full h-full object-cover" />
                ) : (
                  <FileText size={32} className="text-slate-400" />
                )}
              </div>
              
              <div className="p-2">
                {editingId === attachment.id ? (
                  <div className="flex gap-1">
                    <input 
                      autoFocus
                      type="text" 
                      value={editValue} 
                      onChange={e => setEditValue(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') saveEdit(attachment.id); if (e.key === 'Escape') setEditingId(null); }}
                      className="w-full border border-indigo-300 rounded px-1 py-0.5 text-[10px] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button onClick={() => saveEdit(attachment.id)} className="text-emerald-600 p-0.5"><Check size={12}/></button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700 truncate pr-2" title={attachment.name}>
                      {attachment.name}
                    </span>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(attachment.id, attachment.name)} className="text-slate-400 hover:text-indigo-600">
                        <Edit2 size={12} />
                      </button>
                      <button onClick={() => handleRemove(attachment.id)} className="text-slate-400 hover:text-red-600">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Image Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setPreviewUrl(null)}>
          <div className="relative max-w-4xl max-h-full">
            <button 
              className="absolute -top-10 right-0 text-white hover:text-slate-300"
              onClick={() => setPreviewUrl(null)}
            >
              <X size={24} />
            </button>
            <img src={previewUrl} alt="Preview" className="max-w-full max-h-[80vh] object-contain rounded-md" onClick={e => e.stopPropagation()} />
          </div>
        </div>
      )}
    </div>
  );
}
