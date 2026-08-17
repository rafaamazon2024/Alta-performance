import React from 'react';
import { ChevronDown, ChevronUp, CheckCircle2, Clock, AlertCircle, Sparkles } from 'lucide-react';
import { BlockStatus } from '../../types';

interface StudySectionCardProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  completedCount: number;
  pendingCount: number;
  percentage: number;
  nextAction: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  statusOverride?: BlockStatus;
}

export const StudySectionCard: React.FC<StudySectionCardProps> = ({
  title,
  icon,
  completedCount,
  pendingCount,
  percentage,
  nextAction,
  isOpen,
  onToggle,
  children,
  statusOverride
}) => {
  const isCompleted = percentage === 100 || statusOverride === 'completed';
  const isRevisao = statusOverride === 'revisao_necessaria';

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden transition-all">
      {/* Header Bar */}
      <div
        onClick={onToggle}
        className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors select-none"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-2xl bg-orange-50 dark:bg-orange-950/60 border border-orange-200/60 dark:border-orange-800/60 text-orange-600 dark:text-orange-400 shrink-0">
            {icon}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 truncate">
                {title}
              </h3>

              {isRevisao ? (
                <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                  <AlertCircle className="w-3 h-3 text-amber-600 dark:text-amber-400" /> Revisão necessária
                </span>
              ) : isCompleted ? (
                <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> Concluído (100%)
                </span>
              ) : percentage > 0 ? (
                <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                  <Clock className="w-3 h-3 text-amber-600 dark:text-amber-400" /> Em Andamento ({percentage}%)
                </span>
              ) : (
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                  <AlertCircle className="w-3 h-3 text-slate-400" /> Pendente (0%)
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-orange-500 shrink-0" />
              <span className="font-semibold text-slate-700 dark:text-slate-300">Próxima ação:</span> {nextAction}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* STATS BADGES */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold">
            <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-xl">
              {completedCount} concluído(s)
            </span>
            <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 px-2.5 py-1 rounded-xl">
              {pendingCount} pendente(s)
            </span>
            <span className="bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 px-2.5 py-1 rounded-xl">
              {percentage}%
            </span>
          </div>

          <button
            type="button"
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Progress Bar Line */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 h-1">
        <div
          className={`h-1 transition-all duration-300 ${
            isCompleted ? 'bg-emerald-500' : isRevisao ? 'bg-amber-500' : 'bg-orange-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Collapsible Content */}
      {isOpen && (
        <div className="p-4 sm:p-6 border-t border-slate-100 dark:border-slate-800 space-y-4 bg-slate-50/50 dark:bg-slate-900/50">
          {children}
        </div>
      )}
    </div>
  );
};
