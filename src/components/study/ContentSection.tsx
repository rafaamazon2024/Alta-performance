import React from 'react';
import { BookOpen, CheckCircle2, AlertCircle } from 'lucide-react';
import { StudyDayItem } from '../../types';
import { Day1PedagogicalContent } from './Day1PedagogicalContent';
import { Day2PedagogicalContent } from './Day2PedagogicalContent';
import { Day3PedagogicalContent } from './Day3PedagogicalContent';
import { Day4PedagogicalContent } from './Day4PedagogicalContent';
import { Day5PedagogicalContent } from './Day5PedagogicalContent';
import { Day6PedagogicalContent } from './Day6PedagogicalContent';
import { Day7PedagogicalContent } from './Day7PedagogicalContent';

interface ContentSectionProps {
  day: StudyDayItem;
  onUpdateDay: (updated: StudyDayItem) => void;
}

export const ContentSection: React.FC<ContentSectionProps> = ({ day, onUpdateDay }) => {
  const content = day.content || { accessed: false };

  const toggleAccessed = () => {
    const updated: StudyDayItem = {
      ...day,
      content: {
        ...content,
        accessed: !content.accessed
      }
    };
    onUpdateDay(updated);
  };

  return (
    <div className="space-y-4">
      {day.dayNumber === 1 && <Day1PedagogicalContent />}
      {day.dayNumber === 2 && <Day2PedagogicalContent />}
      {day.dayNumber === 3 && <Day3PedagogicalContent />}
      {day.dayNumber === 4 && <Day4PedagogicalContent />}
      {day.dayNumber === 5 && <Day5PedagogicalContent />}
      {day.dayNumber === 6 && <Day6PedagogicalContent />}
      {day.dayNumber === 7 && <Day7PedagogicalContent />}

      <div className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-700/80 pb-2.5">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-orange-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {day.bookTitle} — {day.pagesRange}
            </h4>
          </div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Autor: {day.author}
          </span>
        </div>

        <div>
          <h5 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Módulo/Tema do Dia:
          </h5>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            {day.title}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-2">
            <span>Status de Acesso ao Conteúdo:</span>
            {content.accessed ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" /> Acessado & Lido
              </span>
            ) : (
              <span className="text-amber-600 dark:text-amber-400 font-bold flex items-center gap-1 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-md border border-amber-200 dark:border-amber-800">
                <AlertCircle className="w-3.5 h-3.5" /> Leitura Pendente
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={toggleAccessed}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              content.accessed
                ? 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200'
                : 'bg-orange-500 hover:bg-orange-600 text-white shadow-xs'
            }`}
          >
            {content.accessed ? 'Marcar Leitura como Pendente' : 'Marcar Leitura como Concluída'}
          </button>
        </div>
      </div>
    </div>
  );
};
