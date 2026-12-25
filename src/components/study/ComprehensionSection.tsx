import React from 'react';
import { HelpCircle, CheckCircle2, Clock, Check, Plus, Trash2 } from 'lucide-react';
import { StudyDayItem, ComprehensionExercise } from '../../types';

interface ComprehensionSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const ComprehensionSection: React.FC<ComprehensionSectionProps> = ({ day, onUpdateDay }) => {
  const exercises = day.comprehensionExercises || [];

  const handleAnswerChange = (id: string, answer: string) => {
    const updatedExercises = exercises.map(ex => {
      if (ex.id !== id) return ex;
      const isAnswered = answer.trim().length > 0;
      return {
        ...ex,
        userAnswer: answer,
        status: (isAnswered ? 'respondido' : 'nao_iniciado') as ComprehensionExercise['status'],
        answeredAt: isAnswered ? new Date().toLocaleString('pt-BR') : undefined
      };
    });

    onUpdateDay({
      ...day,
      comprehensionExercises: updatedExercises
    });
  };

  const handleAddQuestion = () => {
    const newEx: ComprehensionExercise = {
      id: `comp-${day.dayNumber}-${Date.now()}`,
      question: `Pergunta de Comprehension ${exercises.length + 1} (Páginas ${day.startPage}-${day.endPage})`,
      userAnswer: '',
      expectedCriteria: 'Critérios de avaliação: sintetizar a relação direta com os objetivos de alta performance.',
      status: 'nao_iniciado'
    };

    onUpdateDay({
      ...day,
      comprehensionExercises: [...exercises, newEx]
    });
  };

  const handleDeleteQuestion = (id: string) => {
    onUpdateDay({
      ...day,
      comprehensionExercises: exercises.filter(e => e.id !== id)
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Responda todas as perguntas de compreensão abaixo para liberar o bloco de leitura.
        </p>
        <button
          type="button"
          onClick={handleAddQuestion}
          className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 flex items-center gap-1 bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 px-3 py-1.5 rounded-xl cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Adicionar Pergunta
        </button>
      </div>

      <div className="space-y-3">
        {exercises.map((ex, index) => (
          <div
            key={ex.id}
            className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-700 pb-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-xs font-extrabold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  {ex.question}
                </h5>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {ex.status === 'respondido' || ex.status === 'revisado' ? (
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Check className="w-3 h-3" /> Respondido
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Não iniciado
                  </span>
                )}

                {exercises.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(ex.id)}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Answer Input */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sua Resposta:
              </label>
              <textarea
                rows={3}
                value={ex.userAnswer}
                onChange={(e) => handleAnswerChange(ex.id, e.target.value)}
                placeholder="Digite sua resposta com base na leitura..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Expected Criteria Box */}
            <div className="p-3 bg-slate-50 dark:bg-slate-900/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60 text-xs space-y-1">
              <span className="font-extrabold text-slate-700 dark:text-slate-300 block">
                Critérios de Avaliação & Resposta Esperada:
              </span>
              <p className="text-slate-600 dark:text-slate-400">
                {ex.userAnswer.trim() ? ex.expectedCriteria : "Responda primeiro, sem consultar. O critério ficará disponível após sua tentativa."}
              </p>
              {ex.answeredAt && (
                <p className="text-[10px] text-slate-400 dark:text-slate-500 pt-1">
                  Respondido em: {ex.answeredAt}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
