import React from 'react';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';
import { StudyDayItem, CommunicationExercise } from '../../types';

interface CommunicationExerciseSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const CommunicationExerciseSection: React.FC<CommunicationExerciseSectionProps> = ({ day, onUpdateDay }) => {
  const comm = day.communicationExercise || {
    script: `Apresentar o conceito das páginas ${day.startPage}-${day.endPage} em 5 minutos`,
    expectedDuration: '5 minutos',
    initialAttempt: '',
    selfEvaluation: '',
    pointToCorrect: '',
    finalAttempt: '',
    status: 'pending'
  };

  const updateCommField = (field: keyof CommunicationExercise, value: string) => {
    const updatedComm = {
      ...comm,
      [field]: value
    };

    const isComplete = !!(
      updatedComm.initialAttempt?.trim() &&
      updatedComm.selfEvaluation?.trim() &&
      updatedComm.pointToCorrect?.trim() &&
      updatedComm.finalAttempt?.trim()
    );

    updatedComm.status = isComplete
      ? 'completed'
      : (updatedComm.initialAttempt?.trim() ? 'in_progress' : 'pending');

    onUpdateDay({
      ...day,
      communicationExercise: updatedComm
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-800/90 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-700 pb-2.5">
          <div>
            <h5 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              Roteiro de Explicabilidade em 5 Minutos
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Duração prevista: {comm.expectedDuration || '5 minutos'} | Roteiro: {comm.script}
            </p>
          </div>

          <div>
            {comm.status === 'completed' ? (
              <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Exercício de Comunicação Concluído
              </span>
            ) : (
              <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5 rounded-md flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Etapas Pendentes
              </span>
            )}
          </div>
        </div>

        {/* Step 1: Tentativa Inicial */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            1. Tentativa Inicial (Rascunho/Gravação da Explicação de 5 Minutos):
          </label>
          <textarea
            rows={3}
            value={comm.initialAttempt || ''}
            onChange={(e) => updateCommField('initialAttempt', e.target.value)}
            placeholder="Escreva como você explicaria o conceito lido para um colega ou leigo..."
            className="w-full text-xs p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>

        {/* Step 2: Autoavaliação & Pontos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              2. Autoavaliação da Explicação:
            </label>
            <textarea
              rows={2}
              value={comm.selfEvaluation || ''}
              onChange={(e) => updateCommField('selfEvaluation', e.target.value)}
              placeholder="Faltou clareza? Ficou conciso e fluido?..."
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              3. Ponto Forte Identificado:
            </label>
            <input
              type="text"
              value={comm.strongPoint || ''}
              onChange={(e) => updateCommField('strongPoint', e.target.value)}
              placeholder="Uso de boa analogia, tom firme..."
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              4. Ponto a Corrigir/Aprimorar:
            </label>
            <input
              type="text"
              value={comm.pointToCorrect || ''}
              onChange={(e) => updateCommField('pointToCorrect', e.target.value)}
              placeholder="Eliminar vícios de linguagem, ser mais direto..."
              className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>
        </div>

        {/* Step 3: Tentativa Final Refinada */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" /> 5. Tentativa Final Refinada (Explicação Final):
          </label>
          <textarea
            rows={3}
            value={comm.finalAttempt || ''}
            onChange={(e) => updateCommField('finalAttempt', e.target.value)}
            placeholder="Apresentação final corrigida e objetiva com os ajustes incorporados..."
            className="w-full text-xs p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500 outline-none"
          />
        </div>
      </div>
    </div>
  );
};
