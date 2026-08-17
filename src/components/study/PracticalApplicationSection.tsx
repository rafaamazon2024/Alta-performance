import React from 'react';
import { Target, CheckCircle2, Clock, Plus, Trash2, FileCheck } from 'lucide-react';
import { StudyDayItem, PracticalApplicationExercise } from '../../types';

interface PracticalApplicationSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const PracticalApplicationSection: React.FC<PracticalApplicationSectionProps> = ({ day, onUpdateDay }) => {
  const applications = day.practicalApplications || [];

  const handleUpdateApp = (id: string, field: keyof PracticalApplicationExercise, value: string) => {
    const updatedApps = applications.map(app => {
      if (app.id !== id) return app;
      const newApp = { ...app, [field]: value };
      const isComplete = !!(newApp.action24h && newApp.action24h.trim().length > 0 && newApp.registeredEvidence && newApp.registeredEvidence.trim().length > 0);
      newApp.status = isComplete ? 'completed' : newApp.action24h.trim().length > 0 ? 'in_progress' : 'pending';
      return newApp;
    });

    onUpdateDay({
      ...day,
      practicalApplications: updatedApps
    });
  };

  const handleAddApp = () => {
    const newApp: PracticalApplicationExercise = {
      id: `app-${day.dayNumber}-${Date.now()}`,
      principle: `Princípio do Dia ${day.dayNumber}`,
      realSituation: '',
      action24h: '',
      action7d: '',
      deadline: '24 Horas',
      requiredEvidence: 'Anotação, foto ou comprovante de execução',
      registeredEvidence: '',
      status: 'pending'
    };

    onUpdateDay({
      ...day,
      practicalApplications: [...applications, newApp]
    });
  };

  const handleDeleteApp = (id: string) => {
    onUpdateDay({
      ...day,
      practicalApplications: applications.filter(a => a.id !== id)
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Defina uma aplicação prática real para transformar a leitura em ação nas próximas 24h.
        </p>
        <button
          type="button"
          onClick={handleAddApp}
          className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 flex items-center gap-1 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 px-3 py-1.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Adicionar Aplicação
        </button>
      </div>

      <div className="space-y-4">
        {applications.map((app, idx) => (
          <div
            key={app.id}
            className="bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2.5">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-orange-500" />
                <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  Aplicação Prática #{idx + 1}
                </h5>
              </div>

              <div className="flex items-center gap-2">
                {app.status === 'completed' ? (
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Concluída com Evidência
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Pendente de Ação / Evidência
                  </span>
                )}

                {applications.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteApp(app.id)}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Princípio Estudado:
                </label>
                <input
                  type="text"
                  value={app.principle}
                  onChange={(e) => handleUpdateApp(app.id, 'principle', e.target.value)}
                  placeholder="Princípio do livro..."
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Situação Real Escolhida:
                </label>
                <input
                  type="text"
                  value={app.realSituation}
                  onChange={(e) => handleUpdateApp(app.id, 'realSituation', e.target.value)}
                  placeholder="Em qual projeto/reunião/momento vai aplicar..."
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ação de 24 Horas (Obrigatória):
                </label>
                <textarea
                  rows={2}
                  value={app.action24h}
                  onChange={(e) => handleUpdateApp(app.id, 'action24h', e.target.value)}
                  placeholder="O que você vai fazer exatamente nas próximas 24 horas..."
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Ação de 7 Dias (Sustentação):
                </label>
                <textarea
                  rows={2}
                  value={app.action7d}
                  onChange={(e) => handleUpdateApp(app.id, 'action7d', e.target.value)}
                  placeholder="Como vai sustentar essa mudança ao longo dos próximos 7 dias..."
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-emerald-500" /> Registro de Evidência Exigida:
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Prazo: {app.deadline || '24 Horas'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Evidência exigida: {app.requiredEvidence}
              </p>

              <div>
                <textarea
                  rows={2}
                  value={app.registeredEvidence}
                  onChange={(e) => handleUpdateApp(app.id, 'registeredEvidence', e.target.value)}
                  placeholder="Registre a evidência concreta da execução (descreva o que foi feito, link, foto ou nota)..."
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
