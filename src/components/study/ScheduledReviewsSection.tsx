import React from 'react';
import { Calendar, CheckCircle2, Clock } from 'lucide-react';
import { StudyDayItem, ScheduledReview } from '../../types';

interface ScheduledReviewsSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const ScheduledReviewsSection: React.FC<ScheduledReviewsSectionProps> = ({ day, onUpdateDay }) => {
  const reviews = day.scheduledReviews || [
    { id: 'rev-1', cycle: '1 dia', dueDate: 'Amanhã', status: 'pending', perceivedRetention: 'Media' },
    { id: 'rev-3', cycle: '3 dias', dueDate: 'Em 3 dias', status: 'pending', perceivedRetention: 'Media' },
    { id: 'rev-7', cycle: '7 dias', dueDate: 'Em 7 dias', status: 'pending', perceivedRetention: 'Media' },
    { id: 'rev-30', cycle: '30 dias', dueDate: 'Em 30 dias', status: 'pending', perceivedRetention: 'Media' }
  ];

  const handleToggleReview = (id: string) => {
    const updated = reviews.map(r => {
      if (r.id !== id) return r;
      const isPending = r.status === 'pending';
      return {
        ...r,
        status: (isPending ? 'completed' : 'pending') as ScheduledReview['status'],
        completedAt: isPending ? new Date().toLocaleDateString('pt-BR') : undefined
      };
    });

    onUpdateDay({
      ...day,
      scheduledReviews: updated
    });
  };

  const handleRetentionChange = (id: string, retention: 'Alta' | 'Media' | 'Baixa') => {
    const updated = reviews.map(r => {
      if (r.id !== id) return r;
      return { ...r, perceivedRetention: retention };
    });

    onUpdateDay({
      ...day,
      scheduledReviews: updated
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
        Mantenha a curva de esquecimento controlada completando as revisões espaçadas programadas.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
              <span className="text-xs font-extrabold text-orange-500 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Ciclo: {rev.cycle}
              </span>

              {rev.status === 'completed' ? (
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md">
                  Realizada
                </span>
              ) : (
                <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded-md">
                  Pendente
                </span>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                Data prevista: <span className="font-bold text-slate-900 dark:text-slate-100">{rev.dueDate}</span>
              </p>
              {rev.completedAt && (
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Realizada em: {rev.completedAt}
                </p>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                Retenção Percebida:
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleRetentionChange(rev.id, 'Alta')}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                    rev.perceivedRetention === 'Alta'
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Alta
                </button>
                <button
                  type="button"
                  onClick={() => handleRetentionChange(rev.id, 'Media')}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                    rev.perceivedRetention === 'Media'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Média
                </button>
                <button
                  type="button"
                  onClick={() => handleRetentionChange(rev.id, 'Baixa')}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                    rev.perceivedRetention === 'Baixa'
                      ? 'bg-red-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Baixa
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleToggleReview(rev.id)}
              className={`w-full py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                rev.status === 'completed'
                  ? 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200'
                  : 'bg-orange-500 hover:bg-orange-600 text-white shadow-xs'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {rev.status === 'completed' ? 'Marcar como Pendente' : 'Concluir Revisão'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
