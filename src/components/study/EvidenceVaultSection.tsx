import React, { useState } from 'react';
import { FileCheck, Plus, ExternalLink, CheckCircle2 } from 'lucide-react';
import { StudyDayItem } from '../../types';

interface EvidenceVaultSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const EvidenceVaultSection: React.FC<EvidenceVaultSectionProps> = ({ day, onUpdateDay }) => {
  const [newEvidenceNote, setNewEvidenceNote] = useState('');

  // Collect evidence from practical applications & custom notes
  const appEvidences = (day.practicalApplications || [])
    .filter(app => app.registeredEvidence && app.registeredEvidence.trim().length > 0)
    .map((app, idx) => ({
      id: `app-ev-${idx}`,
      title: `Evidência - ${app.principle || 'Aplicação Prática'}`,
      content: app.registeredEvidence,
      source: 'Aplicação Prática'
    }));

  const handleAddCustomEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvidenceNote.trim()) return;

    // Attach to first practical application or create one
    const apps = [...(day.practicalApplications || [])];
    if (apps.length > 0) {
      apps[0] = {
        ...apps[0],
        registeredEvidence: (apps[0].registeredEvidence ? apps[0].registeredEvidence + '\n' : '') + newEvidenceNote.trim(),
        status: 'completed'
      };
    }

    onUpdateDay({
      ...day,
      practicalApplications: apps
    });

    setNewEvidenceNote('');
  };

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
        Cortejo de evidências reais registradas para comprovar o aprendizado prático do Dia {day.dayNumber}.
      </p>

      {/* Add Evidence Input */}
      <form onSubmit={handleAddCustomEvidence} className="flex gap-2">
        <input
          type="text"
          value={newEvidenceNote}
          onChange={(e) => setNewEvidenceNote(e.target.value)}
          placeholder="Adicionar nova evidência física, link ou descrição de execução..."
          className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
        />
        <button
          type="submit"
          disabled={!newEvidenceNote.trim()}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" /> Registrar Evidência
        </button>
      </form>

      {/* Evidence List */}
      <div className="space-y-2.5">
        {appEvidences.length === 0 ? (
          <div className="p-4 text-center text-xs font-medium text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800/60 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            Nenhuma evidência registrada para este dia ainda. Preencha a seção de Aplicação Prática ou adicione uma acima.
          </div>
        ) : (
          appEvidences.map((ev) => (
            <div
              key={ev.id}
              className="bg-white dark:bg-slate-800/90 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {ev.title}
                </span>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-md">
                  {ev.source}
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium whitespace-pre-wrap">
                {ev.content}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
