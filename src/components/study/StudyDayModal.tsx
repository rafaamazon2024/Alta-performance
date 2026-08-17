import React, { useState } from 'react';
import { StudyDayItem } from '../../types';
import {
  X,
  BookOpen,
  HelpCircle,
  Target,
  PenTool,
  Sparkles,
  Layers,
  Calendar,
  FileCheck,
  Bookmark,
  CheckCircle2,
  Clock,
  AlertCircle,
  Flame,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2
} from 'lucide-react';

import { StudySectionCard } from './StudySectionCard';
import { ContentSection } from './ContentSection';
import { ComprehensionSection } from './ComprehensionSection';
import { PracticalApplicationSection } from './PracticalApplicationSection';
import { CommunicationExerciseSection } from './CommunicationExerciseSection';
import { ActiveRecallSection } from './ActiveRecallSection';
import { FlashcardsSection } from './FlashcardsSection';
import { ScheduledReviewsSection } from './ScheduledReviewsSection';
import { EvidenceVaultSection } from './EvidenceVaultSection';

interface StudyDayModalProps {
  day: StudyDayItem;
  isOpen: boolean;
  onClose: () => void;
  onUpdateDay: (updated: StudyDayItem) => void;
  allDays: StudyDayItem[];
  onSelectDayNumber: (dayNum: number) => void;
}

export const StudyDayModal: React.FC<StudyDayModalProps> = ({
  day,
  isOpen,
  onClose,
  onUpdateDay,
  allDays,
  onSelectDayNumber
}) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'sec-1': true,
    'sec-2': true,
    'sec-3': true,
    'sec-4': false,
    'sec-5': false,
    'sec-6': false,
    'sec-7': false,
    'sec-8': false
  });

  const [isFullScreen, setIsFullScreen] = useState(false);

  if (!isOpen || !day) return null;

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (let i = 1; i <= 8; i++) {
      next[`sec-${i}`] = open;
    }
    setOpenSections(next);
  };

  const canPrev = day.dayNumber > 1;
  const canNext = day.dayNumber < allDays.length;

  const renderStatusBadge = (status: string) => {
    if (status === 'completed') {
      return (
        <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
        </span>
      );
    }
    if (status === 'in_progress' || status === 'revisao_necessaria') {
      return (
        <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> Em Andamento
        </span>
      );
    }
    return (
      <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
        <AlertCircle className="w-3.5 h-3.5" /> Pendente
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div
        className={`bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col w-full transition-all duration-300 overflow-hidden ${
          isFullScreen ? 'h-full max-w-none rounded-none' : 'max-w-5xl max-h-[92vh]'
        }`}
      >
        {/* MODAL HEADER */}
        <div className="bg-slate-900 text-white p-4 sm:p-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <span className="bg-orange-500 text-white font-black text-xs px-2.5 py-0.5 rounded-lg flex items-center gap-1">
                Dia {day.dayNumber}
              </span>
              <span>• {day.bookTitle} ({day.author})</span>
              {day.isCurrentDay && (
                <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-md flex items-center gap-1">
                  <Flame className="w-3 h-3 fill-slate-950" /> HOJE
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white line-clamp-1">
              {day.title}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-0.5 font-medium">
              Páginas de Leitura: <span className="text-white font-bold">{day.pagesRange}</span>
            </p>
          </div>

          {/* CONTROLS */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Prev/Next Day buttons */}
            <div className="flex items-center gap-1 bg-slate-800/90 p-1 rounded-xl border border-slate-700 mr-2">
              <button
                onClick={() => canPrev && onSelectDayNumber(day.dayNumber - 1)}
                disabled={!canPrev}
                title="Dia Anterior"
                className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  canPrev
                    ? 'hover:bg-slate-700 text-white cursor-pointer'
                    : 'text-slate-600 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-bold text-slate-300 px-1">
                {day.dayNumber}/31
              </span>
              <button
                onClick={() => canNext && onSelectDayNumber(day.dayNumber + 1)}
                disabled={!canNext}
                title="Próximo Dia"
                className={`p-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${
                  canNext
                    ? 'hover:bg-slate-700 text-white cursor-pointer'
                    : 'text-slate-600 cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Toggle Full Screen */}
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer border border-slate-700"
              title={isFullScreen ? 'Minimizar Pop-up' : 'Expandir Pop-up'}
            >
              {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-all cursor-pointer shadow-md flex items-center gap-1 text-xs"
            >
              <X className="w-4 h-4" /> Fechar Pop-up
            </button>
          </div>
        </div>

        {/* MODAL BODY (SCROLLABLE) */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Quick Stats & Toggle All */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase text-slate-400 block">Status Geral</span>
                {renderStatusBadge(day.overallStatus)}
              </div>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
              <div>
                <span className="text-[11px] font-extrabold uppercase text-slate-400 block">Blocos Concluídos</span>
                <span className="text-sm font-black text-slate-900 dark:text-slate-100">
                  {[day.readingStatus, day.communicationStatus, day.reviewStatus].filter(s => s === 'completed').length}/3
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleAll(true)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Expandir Todas Seções
              </button>
              <button
                onClick={() => toggleAll(false)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Recolher Todas
              </button>
            </div>
          </div>

          {/* 8 SECTIONS */}
          <div className="space-y-4">
            {/* 1. Conteúdo Estudado */}
            <StudySectionCard
              id="pop-sec-1"
              title="1. Conteúdo Estudado"
              icon={<BookOpen className="w-5 h-5" />}
              completedCount={day.readingStatus === 'completed' ? 1 : 0}
              pendingCount={day.readingStatus === 'completed' ? 0 : 1}
              percentage={day.readingStatus === 'completed' ? 100 : 0}
              nextAction={day.nextAction || 'Ler e registrar resumo.'}
              isOpen={!!openSections['sec-1']}
              onToggle={() => toggleSection('sec-1')}
              statusOverride={day.readingStatus}
            >
              <ContentSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 2. Exercícios de Compreensão */}
            <StudySectionCard
              id="pop-sec-2"
              title="2. Exercícios de Compreensão"
              icon={<HelpCircle className="w-5 h-5" />}
              completedCount={day.readingStatus === 'completed' ? 1 : 0}
              pendingCount={day.readingStatus === 'completed' ? 0 : 1}
              percentage={day.readingStatus === 'completed' ? 100 : 0}
              nextAction="Responder perguntas reflexivas do texto."
              isOpen={!!openSections['sec-2']}
              onToggle={() => toggleSection('sec-2')}
              statusOverride={day.readingStatus}
            >
              <ComprehensionSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 3. Aplicação Prática */}
            <StudySectionCard
              id="pop-sec-3"
              title="3. Aplicação Prática"
              icon={<Target className="w-5 h-5" />}
              completedCount={day.practicalApplication ? 1 : 0}
              pendingCount={day.practicalApplication ? 0 : 1}
              percentage={day.practicalApplication ? 100 : 0}
              nextAction="Registrar plano de ação prática."
              isOpen={!!openSections['sec-3']}
              onToggle={() => toggleSection('sec-3')}
              statusOverride={day.readingStatus}
            >
              <PracticalApplicationSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 4. Comunicação */}
            <StudySectionCard
              id="pop-sec-4"
              title="4. Comunicação"
              icon={<PenTool className="w-5 h-5" />}
              completedCount={day.communicationStatus === 'completed' ? 1 : 0}
              pendingCount={day.communicationStatus === 'completed' ? 0 : 1}
              percentage={day.communicationStatus === 'completed' ? 100 : 0}
              nextAction="Gravar ou redigir explicação de 5 minutos."
              isOpen={!!openSections['sec-4']}
              onToggle={() => toggleSection('sec-4')}
              statusOverride={day.communicationStatus}
            >
              <CommunicationExerciseSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 5. Recuperação Ativa */}
            <StudySectionCard
              id="pop-sec-5"
              title="5. Recuperação Ativa"
              icon={<Sparkles className="w-5 h-5" />}
              completedCount={day.reviewStatus === 'completed' ? 1 : 0}
              pendingCount={day.reviewStatus === 'completed' ? 0 : 1}
              percentage={day.reviewStatus === 'completed' ? 100 : 0}
              nextAction="Fazer teste sem consultar o livro."
              isOpen={!!openSections['sec-5']}
              onToggle={() => toggleSection('sec-5')}
              statusOverride={day.reviewStatus}
            >
              <ActiveRecallSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 6. Flashcards */}
            <StudySectionCard
              id="pop-sec-6"
              title="6. Flashcards"
              icon={<Layers className="w-5 h-5" />}
              completedCount={day.reviewStatus === 'completed' ? 1 : 0}
              pendingCount={day.reviewStatus === 'completed' ? 0 : 1}
              percentage={day.reviewStatus === 'completed' ? 100 : 0}
              nextAction="Praticar cartões de memorização."
              isOpen={!!openSections['sec-6']}
              onToggle={() => toggleSection('sec-6')}
              statusOverride={day.reviewStatus}
            >
              <FlashcardsSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 7. Revisões Programadas */}
            <StudySectionCard
              id="pop-sec-7"
              title="7. Revisões Programadas"
              icon={<Calendar className="w-5 h-5" />}
              completedCount={day.reviewStatus === 'completed' ? 1 : 0}
              pendingCount={day.reviewStatus === 'completed' ? 0 : 1}
              percentage={day.reviewStatus === 'completed' ? 100 : 0}
              nextAction="Verificar ciclo de revisões (24h, 7d, 30d)."
              isOpen={!!openSections['sec-7']}
              onToggle={() => toggleSection('sec-7')}
              statusOverride={day.reviewStatus}
            >
              <ScheduledReviewsSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>

            {/* 8. Evidências */}
            <StudySectionCard
              id="pop-sec-8"
              title="8. Evidências"
              icon={<FileCheck className="w-5 h-5" />}
              completedCount={day.reviewStatus === 'completed' ? 1 : 0}
              pendingCount={day.reviewStatus === 'completed' ? 0 : 1}
              percentage={day.reviewStatus === 'completed' ? 100 : 0}
              nextAction="Anexar foto ou texto comprovando a prática."
              isOpen={!!openSections['sec-8']}
              onToggle={() => toggleSection('sec-8')}
              statusOverride={day.reviewStatus}
            >
              <EvidenceVaultSection day={day} onUpdateDay={onUpdateDay} />
            </StudySectionCard>
          </div>
        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Respostas do Dia {day.dayNumber} são salvas automaticamente.
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-bold cursor-pointer transition-all shadow-md"
          >
            Concluir / Sair do Pop-up
          </button>
        </div>
      </div>
    </div>
  );
};
