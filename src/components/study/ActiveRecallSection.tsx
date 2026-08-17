import React from 'react';
import { Sparkles, Check, X, Minus, Plus, Trash2 } from 'lucide-react';
import { StudyDayItem, ActiveRecallExercise } from '../../types';

interface ActiveRecallSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const ActiveRecallSection: React.FC<ActiveRecallSectionProps> = ({ day, onUpdateDay }) => {
  const exercises = day.activeRecallExercises || [];

  const handleUpdate = (id: string, updates: Partial<ActiveRecallExercise>) => {
    const updatedExercises = exercises.map(ex => {
      if (ex.id !== id) return ex;
      return { ...ex, ...updates };
    });

    onUpdateDay({
      ...day,
      activeRecallExercises: updatedExercises
    });
  };

  const handleAddRecall = () => {
    const newEx: ActiveRecallExercise = {
      id: `recall-${day.dayNumber}-${Date.now()}`,
      question: `Recuperação Ativa #${exercises.length + 1}: Qual foi a principal tese sem olhar os apontamentos?`,
      userAnswer: '',
      result: 'nao_respondido',
      difficulty: 'medio'
    };

    onUpdateDay({
      ...day,
      activeRecallExercises: [...exercises, newEx]
    });
  };

  const handleDeleteRecall = (id: string) => {
    onUpdateDay({
      ...day,
      activeRecallExercises: exercises.filter(e => e.id !== id)
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Responda de memória (sem consultar o resumo ou livro) para forçar o fortalecimento neural.
        </p>
        <button
          type="button"
          onClick={handleAddRecall}
          className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 flex items-center gap-1 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 px-3 py-1.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Adicionar Pergunta
        </button>
      </div>

      <div className="space-y-3">
        {exercises.map((ex, idx) => (
          <div
            key={ex.id}
            className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-700 pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500 shrink-0" />
                <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {ex.question}
                </h5>
              </div>

              {exercises.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDeleteRecall(ex.id)}
                  className="p-1 text-slate-400 hover:text-red-500 transition-colors shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sua Resposta de Memória:
              </label>
              <textarea
                rows={3}
                value={ex.userAnswer}
                onChange={(e) => handleUpdate(ex.id, { userAnswer: e.target.value })}
                placeholder="Escreva tudo o que lembra sem consultar as notas..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Auto-Avaliação de Resultado */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Resultado da Retenção:
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdate(ex.id, { result: 'acertou' })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    ex.result === 'acertou'
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Check className="w-3 h-3" /> Acertou Totalmente
                </button>

                <button
                  type="button"
                  onClick={() => handleUpdate(ex.id, { result: 'parcial' })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    ex.result === 'parcial'
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Minus className="w-3 h-3" /> Parcial
                </button>

                <button
                  type="button"
                  onClick={() => handleUpdate(ex.id, { result: 'errou' })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    ex.result === 'errou'
                      ? 'bg-red-500 text-white shadow-xs'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <X className="w-3 h-3" /> Errou / Esqueceu
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
