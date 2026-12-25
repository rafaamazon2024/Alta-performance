import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BlockStatus, StudyDayItem } from '../../types';
import {
  BookOpen,
  HelpCircle,
  Target,
  PenTool,
  Sparkles,
  Layers,
  Calendar,
  CheckCircle2,
  Clock,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Check,
  AlertCircle,
  FileCheck,
  LayoutGrid,
  Kanban,
  Maximize2,
  RotateCcw
} from 'lucide-react';

import { StudySectionCard } from '../study/StudySectionCard';
import { ContentSection } from '../study/ContentSection';
import { ComprehensionSection } from '../study/ComprehensionSection';
import { PracticalApplicationSection } from '../study/PracticalApplicationSection';
import { CommunicationExerciseSection } from '../study/CommunicationExerciseSection';
import { ActiveRecallSection } from '../study/ActiveRecallSection';
import { FlashcardsSection } from '../study/FlashcardsSection';
import { ScheduledReviewsSection } from '../study/ScheduledReviewsSection';
import { EvidenceVaultSection } from '../study/EvidenceVaultSection';
import { StudyKanbanBoard } from '../study/StudyKanbanBoard';
import { StudyDayModal } from '../study/StudyDayModal';
import { FocusTimer } from '../study/FocusTimer';

export const StudyScreen: React.FC = () => {
  const {
    studyDays,
    selectedStudyDayNumber,
    currentStudyDayNumber,
    setSelectedStudyDayNumber,
    updateStudyDayField,
    updateStudyDayItem,
    resetAllStudyDaysToDay1, cycleNumber, cycleId, cycleArchives, storageError
  } = useApp();

  const [viewMode, setViewMode] = useState<'kanban' | 'grid'>('grid');
  const [showSavedToast, setShowSavedToast] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);
  const [isResetConfirmModalOpen, setIsResetConfirmModalOpen] = useState(false);
  const [isDayModalOpen, setIsDayModalOpen] = useState(false);
  const [modalDayNumber, setModalDayNumber] = useState<number | null>(null);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'sec-1': true,
    'sec-2': false,
    'sec-3': false,
    'sec-4': false,
    'sec-5': false,
    'sec-6': false,
    'sec-7': false,
    'sec-8': false
  });

  const toggleSection = (id: string) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedDay = studyDays.find(d => d.dayNumber === selectedStudyDayNumber) || studyDays[studyDays.length - 1];

  const handleUpdateSelectedDay = (updated: StudyDayItem) => {
    updateStudyDayItem(updated);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2000);
  };

  const handleClearDayAnswers = () => {
    const updated: StudyDayItem = {
      ...selectedDay,
      answers: {
        necessidadeConcreta: '',
        horarioAmbiente: '',
        dificuldadesLeitura: '',
        formaRegistro: '',
        formaExplicacao: '',
        ideiaPrincipal: '',
        motivoImportancia: '',
        acao24Horas: '',
        acaoSeteDias: '',
        evidenciaExecucao: '',
        decisaoEscolhida: '',
        ferramentasDisponiveis: '',
        comportamentoDiario: ''
      },
      comprehensionExercises: (selectedDay.comprehensionExercises || []).map(e => ({ ...e, userAnswer: '', status: 'nao_iniciado' })),
      practicalApplications: (selectedDay.practicalApplications || []).map(a => ({ ...a, action24h: '', registeredEvidence: '', status: 'pending' })),
      communicationExercise: selectedDay.communicationExercise ? { ...selectedDay.communicationExercise, initialAttempt: '', selfEvaluation: '', pointToCorrect: '', finalAttempt: '', status: 'pending' } : undefined,
      activeRecallExercises: (selectedDay.activeRecallExercises || []).map(r => ({ ...r, userAnswer: '', result: 'nao_respondido' }))
    };

    updateStudyDayItem(updated);
    setIsClearModalOpen(false);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2000);
  };

  const handleUpdateDayStatus = (dayNumber: number, newStatus: BlockStatus) => {
    const target = studyDays.find(d => d.dayNumber === dayNumber);
    if (!target) return;

    if(newStatus==='completed' && target.overallStatus!=='completed'){
      setSelectedStudyDayNumber(dayNumber);
      setModalDayNumber(dayNumber);setIsDayModalOpen(true);
      return;
    }
    // Status follows the recorded evidence; selecting a card does not overwrite progress.
    setSelectedStudyDayNumber(dayNumber);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2000);
  };

  const handleResetToDay1 = () => {
    setIsResetConfirmModalOpen(true);
  };

  const handleConfirmResetToDay1 = () => {
    if(!resetAllStudyDaysToDay1()) return;
    setIsResetConfirmModalOpen(false);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 2500);
  };

  const handleOpenModal = (dayNumber: number) => {
    setSelectedStudyDayNumber(dayNumber);
    setModalDayNumber(dayNumber);
    setIsDayModalOpen(true);
  };

  const canGoPrev = selectedStudyDayNumber > 1;
  const canGoNext = selectedStudyDayNumber < studyDays.length;

  // Stats for 8 Collapsible Sections
  // 1. Conteúdo Estudado
  const sec1Accessed = selectedDay.content?.accessed ?? false;
  const sec1Completed = sec1Accessed ? 1 : 0;
  const sec1Pending = sec1Accessed ? 0 : 1;
  const sec1Pct = sec1Accessed ? 100 : 0;
  const sec1Next = sec1Accessed ? "Conteúdo acessado. Realizar exercícios de compreensão." : `Realizar leitura das páginas ${selectedDay.pagesRange}`;

  // 2. Exercícios de Compreensão
  const compExs = selectedDay.comprehensionExercises || [];
  const sec2Total = compExs.length;
  const sec2Completed = compExs.filter(q => q.userAnswer && q.userAnswer.trim().length > 0).length;
  const sec2Pending = Math.max(0, sec2Total - sec2Completed);
  const sec2Pct = sec2Total > 0 ? Math.round((sec2Completed / sec2Total) * 100) : 0;
  const sec2Next = sec2Pending > 0 ? `Responder ${sec2Pending} pergunta(s) de compreensão` : "Compreensão concluída";

  // 3. Aplicação Prática
  const pracApps = selectedDay.practicalApplications || [];
  const sec3Total = pracApps.length;
  const sec3Completed = pracApps.filter(a => a.action24h && a.action24h.trim().length > 0 && a.registeredEvidence && a.registeredEvidence.trim().length > 0).length;
  const sec3Pending = Math.max(0, sec3Total - sec3Completed);
  const sec3Pct = sec3Total > 0 ? Math.round((sec3Completed / sec3Total) * 100) : 0;
  const sec3Next = sec3Pending > 0 ? "Definir ação de 24h e registrar evidência" : "Aplicação prática registrada";

  // 4. Comunicação
  const commEx = selectedDay.communicationExercise;
  const commFields = [commEx?.initialAttempt, commEx?.selfEvaluation, commEx?.pointToCorrect, commEx?.finalAttempt];
  const sec4Completed = commFields.filter(f => f && f.trim().length > 0).length;
  const sec4Pending = Math.max(0, 4 - sec4Completed);
  const sec4Pct = Math.round((sec4Completed / 4) * 100);
  const sec4Next = sec4Pending > 0 ? "Completar roteiro de 5 minutos e tentativa final" : "Comunicação concluída";

  // 5. Recuperação Ativa
  const recallExs = selectedDay.activeRecallExercises || [];
  const sec5Total = recallExs.length;
  const sec5Completed = recallExs.filter(r => r.userAnswer && r.userAnswer.trim().length > 0).length;
  const sec5Pending = Math.max(0, sec5Total - sec5Completed);
  const sec5Pct = sec5Total > 0 ? Math.round((sec5Completed / sec5Total) * 100) : 0;
  const sec5Next = sec5Pending > 0 ? `Responder ${sec5Pending} pergunta(s) sem olhar notas` : "Recuperação ativa realizada";

  // 6. Flashcards
  const flashs = selectedDay.dayFlashcards || [];
  const sec6Total = flashs.length;
  const sec6Completed = flashs.filter(f => f.rating && f.rating !== 'nao_revisado').length;
  const sec6Pending = Math.max(0, sec6Total - sec6Completed);
  const sec6Pct = sec6Total > 0 ? Math.round((sec6Completed / sec6Total) * 100) : 0;
  const sec6Next = sec6Pending > 0 ? `Virar e classificar ${sec6Pending} flashcard(s)` : "Flashcards revisados";

  // 7. Revisões Programadas
  const revs = selectedDay.scheduledReviews || [];
  const sec7Total = revs.length;
  const sec7Completed = revs.filter(r => r.status === 'completed').length;
  const sec7Pending = Math.max(0, sec7Total - sec7Completed);
  const sec7Pct = sec7Total > 0 ? Math.round((sec7Completed / sec7Total) * 100) : 0;
  const sec7Next = sec7Pending > 0 ? "Concluir próximo ciclo de revisão espaçada" : "Revisões em dia";

  // 8. Evidências
  const evidencesCount = pracApps.filter(a => a.registeredEvidence && a.registeredEvidence.trim().length > 0).length;
  const sec8Total = Math.max(1, pracApps.length);
  const sec8Completed = evidencesCount;
  const sec8Pending = Math.max(0, sec8Total - sec8Completed);
  const sec8Pct = Math.min(100, Math.round((sec8Completed / sec8Total) * 100));
  const sec8Next = sec8Completed > 0 ? "Evidência registrada" : "Registrar evidência de execução nas 24h";

  const renderStatusBadge = (status: BlockStatus) => {
    if (status === 'completed') {
      return (
        <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Concluído
        </span>
      );
    }
    if (status === 'revisao_necessaria') {
      return (
        <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
          <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Revisão necessária
        </span>
      );
    }
    if (status === 'in_progress') {
      return (
        <span className="bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Em andamento
        </span>
      );
    }
    return (
      <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-300 dark:border-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
        <AlertCircle className="w-3.5 h-3.5 text-slate-400" /> Pendente
      </span>
    );
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">

      {/* VIEW MODE TOGGLE BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-orange-500" /> Ciclo {cycleNumber} • {studyDays.length} dias preparados
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleResetToDay1}
            title="Arquivar o ciclo atual e iniciar outro"
            className="text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Novo ciclo
          </button>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setViewMode('kanban')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Kanban className="w-3.5 h-3.5" /> Quadro Kanban
            </button>

            <button
              onClick={() => setViewMode('grid')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Grade de Dias
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
        <details><summary className="cursor-pointer font-bold text-sm">Histórico de ciclos arquivados ({cycleArchives.length})</summary>
          <p className="mt-2 text-xs text-slate-500">Registros preservados neste navegador. Exporte uma cópia para guardar fora do dispositivo.</p>
          {cycleArchives.map(a=><div key={a.id} className="flex items-center justify-between gap-3 py-3 border-b border-slate-100 dark:border-slate-800"><div><p className="font-bold text-sm">{a.label}</p><p className="text-xs text-slate-500">{new Date(a.archivedAt).toLocaleDateString('pt-BR')}</p></div><button className="bg-slate-900 dark:bg-slate-700 text-white px-3 py-2 rounded-lg text-xs font-bold" onClick={()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(a,null,2)],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='alta-performance-historico-'+a.id.replace(/[^a-zA-Z0-9_-]/g,'-')+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Exportar histórico</button></div>)}
        </details>
        {storageError && <p role="alert" className="text-red-600 text-sm mt-2">{storageError}</p>}
      </div>
      <FocusTimer key={cycleId+":"+selectedStudyDayNumber+":reading"} storageId={cycleId+":"+selectedStudyDayNumber+":reading"}/>
      {/* RENDER KANBAN OR GRID VIEW */}
      {viewMode === 'kanban' ? (
        <StudyKanbanBoard
          studyDays={studyDays}
          selectedDayNumber={selectedStudyDayNumber}
          currentDayNumber={currentStudyDayNumber}
          onSelectDay={setSelectedStudyDayNumber}
          onUpdateDayStatus={handleUpdateDayStatus}
          onOpenModal={handleOpenModal}
        />
      ) : (
        /* 1. SELETOR DE HISTÓRICO DE DIAS DE ESTUDO (GRID) */
        <section className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-xs font-bold text-orange-500 uppercase tracking-wider block flex items-center gap-1.5">
                <Calendar className="w-4 h-4" /> Histórico Real de Dias de Estudo
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Selecione o Dia para Visualizar ou Registrar Exercícios
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => canGoPrev && setSelectedStudyDayNumber(selectedStudyDayNumber - 1)}
                disabled={!canGoPrev}
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  canGoPrev
                    ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Anterior
              </button>

              <button
                onClick={() => canGoNext && setSelectedStudyDayNumber(selectedStudyDayNumber + 1)}
                disabled={!canGoNext}
                className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                  canGoNext
                    ? 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-900 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                }`}
              >
                Próximo <ChevronRight className="w-4 h-4" />
              </button>

              {selectedStudyDayNumber !== currentStudyDayNumber && (
                <button
                  onClick={() => setSelectedStudyDayNumber(currentStudyDayNumber)}
                  className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-xs cursor-pointer flex items-center gap-1"
                >
                  Ir para Dia Atual (Dia {currentStudyDayNumber})
                </button>
              )}
            </div>
          </div>

          {/* ROW OF DAY CARDS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 max-h-96 overflow-y-auto pr-1">
            {studyDays.map(day => {
              const isSelected = day.dayNumber === selectedStudyDayNumber;
              const isCurrent = day.dayNumber === currentStudyDayNumber;
              const dayCompletedCount = [day.readingStatus, day.communicationStatus, day.reviewStatus].filter(s => s === 'completed').length;

              return (
                <button
                  key={day.id}
                  onClick={() => setSelectedStudyDayNumber(day.dayNumber)}
                  className={`p-3 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 text-white border-slate-900 dark:border-orange-500/80 shadow-md ring-2 ring-orange-500/50'
                      : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {isCurrent && (
                    <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full self-start mb-1 ${
                      isSelected ? 'bg-orange-500 text-white' : 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800'
                    }`}>
                      Dia Atual
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span className={`text-sm font-black ${isSelected ? 'text-white' : 'text-slate-900 dark:text-slate-100'}`}>
                        Dia {day.dayNumber}
                      </span>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                        isSelected ? 'bg-slate-800 text-slate-300' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {dayCompletedCount}/3
                      </span>
                    </div>
                    <p className={`text-[11px] font-medium mt-0.5 ${isSelected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                      Pág. {day.startPage} a {day.endPage}
                    </p>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-200/40 dark:border-slate-700/50 flex items-center justify-between">
                    {day.overallStatus === 'completed' && (
                      <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Concluído
                      </span>
                    )}
                    {day.overallStatus === 'revisao_necessaria' && (
                      <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Revisão
                      </span>
                    )}
                    {day.overallStatus === 'in_progress' && (
                      <span className="text-[10px] font-bold text-amber-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Em andamento
                      </span>
                    )}
                    {day.overallStatus === 'pending' && (
                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Pendente
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ACTION & PERSISTENCE BAR FOR SELECTED DAY */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Respostas Salvas no Histórico (Dia {selectedDay.dayNumber})
          </span>
          {showSavedToast && (
            <span className="bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Check className="w-3 h-3" /> Salvo com sucesso
            </span>
          )}
        </div>
        <button
          onClick={handleResetToDay1}
          className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 border border-slate-200 dark:border-slate-700 hover:border-red-200 dark:hover:border-red-800 bg-slate-50 dark:bg-slate-800/80 hover:bg-red-50 dark:hover:bg-red-950/40 px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 hover:text-red-600" /> Arquivar e recomeçar ciclo
        </button>
      </div>

      {/* HEADER CARD - CADERNO DO DIA SELECIONADO */}
      <div id="caderno-do-dia" className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 text-white p-6 rounded-3xl border border-slate-800 dark:border-slate-700/80 shadow-md relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <BookOpen className="w-4 h-4" /> Caderno de Exercícios & Aplicação • Dia {selectedDay.dayNumber}
              {selectedDay.isCurrentDay && (
                <span className="bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-full font-extrabold ml-2">
                  HOJE
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {selectedDay.title}
            </h2>
            <p className="text-slate-300 text-sm mt-1 font-medium">
              Páginas: <span className="text-white font-bold">{selectedDay.pagesRange}</span> | Livro: <span className="text-white font-bold">{selectedDay.bookTitle}</span> ({selectedDay.author})
            </p>
          </div>

          <div className="flex flex-col items-end gap-2 shrink-0">
            <div className="bg-slate-800/90 dark:bg-slate-800/95 border border-slate-700/80 p-3 px-4 rounded-2xl text-center sm:text-right w-full">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Status dos Blocos</span>
              <span className="text-xl font-black text-orange-400">
                {[selectedDay.readingStatus, selectedDay.communicationStatus, selectedDay.reviewStatus].filter(s => s === 'completed').length}/3 Concluídos
              </span>
            </div>

            <button
              onClick={() => handleOpenModal(selectedDay.dayNumber)}
              className="w-full text-xs font-bold px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-all shadow-sm cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Abrir em Pop-Up Modal
            </button>
          </div>
        </div>
      </div>

      {/* MAPPING OF THE 3 MAIN BLOCKS */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-orange-500" /> Avaliação Automática dos 3 Blocos do Dia
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Os status são calculados automaticamente conforme você resolve os exercícios abaixo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* BLOCO 1 */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Bloco 1
              </span>
              {renderStatusBadge(selectedDay.readingStatus)}
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Leitura, Compreensão & Aplicação</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Páginas {selectedDay.pagesRange}</p>
            </div>
            <button
              type="button"
              onClick={() => toggleSection('sec-2')}
              className="w-full py-2 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all cursor-pointer"
            >
              {selectedDay.readingStatus === 'completed' ? 'Revisar Exercícios' : 'Ir para Exercícios do Bloco 1'}
            </button>
          </div>

          {/* BLOCO 2 */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Bloco 2
              </span>
              {renderStatusBadge(selectedDay.communicationStatus)}
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Comunicação e Síntese</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Explicação verbal de 5 min</p>
            </div>
            <button
              type="button"
              onClick={() => toggleSection('sec-4')}
              className="w-full py-2 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all cursor-pointer"
            >
              {selectedDay.communicationStatus === 'completed' ? 'Revisar Comunicação' : 'Ir para Exercício do Bloco 2'}
            </button>
          </div>

          {/* BLOCO 3 */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Bloco 3
              </span>
              {renderStatusBadge(selectedDay.reviewStatus)}
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">Memorização & Revisão</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Recuperação Ativa & Flashcards</p>
            </div>
            <button
              type="button"
              onClick={() => toggleSection('sec-5')}
              className="w-full py-2 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white transition-all cursor-pointer"
            >
              {selectedDay.reviewStatus === 'completed' ? 'Revisar Memorização' : 'Ir para Exercícios do Bloco 3'}
            </button>
          </div>
        </div>
      </section>

      {/* 8 COLLAPSIBLE EXERCISE SECTIONS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            Estrutura de Exercícios do Dia {selectedDay.dayNumber}
          </h3>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            8 Seções Recolhíveis
          </span>
        </div>

        {/* 1. Conteúdo Estudado */}
        <StudySectionCard
          id="sec-1"
          title="1. Conteúdo Estudado"
          icon={<BookOpen className="w-5 h-5" />}
          completedCount={sec1Completed}
          pendingCount={sec1Pending}
          percentage={sec1Pct}
          nextAction={sec1Next}
          isOpen={!!openSections['sec-1']}
          onToggle={() => toggleSection('sec-1')}
          statusOverride={selectedDay.readingStatus}
        >
          <ContentSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 2. Exercícios de Compreensão */}
        <StudySectionCard
          id="sec-2"
          title="2. Exercícios de Compreensão"
          icon={<HelpCircle className="w-5 h-5" />}
          completedCount={sec2Completed}
          pendingCount={sec2Pending}
          percentage={sec2Pct}
          nextAction={sec2Next}
          isOpen={!!openSections['sec-2']}
          onToggle={() => toggleSection('sec-2')}
          statusOverride={selectedDay.readingStatus}
        >
          <ComprehensionSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 3. Aplicação Prática */}
        <StudySectionCard
          id="sec-3"
          title="3. Aplicação Prática"
          icon={<Target className="w-5 h-5" />}
          completedCount={sec3Completed}
          pendingCount={sec3Pending}
          percentage={sec3Pct}
          nextAction={sec3Next}
          isOpen={!!openSections['sec-3']}
          onToggle={() => toggleSection('sec-3')}
          statusOverride={selectedDay.readingStatus}
        >
          <PracticalApplicationSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 4. Comunicação */}
        <StudySectionCard
          id="sec-4"
          title="4. Comunicação"
          icon={<PenTool className="w-5 h-5" />}
          completedCount={sec4Completed}
          pendingCount={sec4Pending}
          percentage={sec4Pct}
          nextAction={sec4Next}
          isOpen={!!openSections['sec-4']}
          onToggle={() => toggleSection('sec-4')}
          statusOverride={selectedDay.communicationStatus}
        >
          <CommunicationExerciseSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 5. Recuperação Ativa */}
        <StudySectionCard
          id="sec-5"
          title="5. Recuperação Ativa"
          icon={<Sparkles className="w-5 h-5" />}
          completedCount={sec5Completed}
          pendingCount={sec5Pending}
          percentage={sec5Pct}
          nextAction={sec5Next}
          isOpen={!!openSections['sec-5']}
          onToggle={() => toggleSection('sec-5')}
          statusOverride={selectedDay.reviewStatus}
        >
          <ActiveRecallSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 6. Flashcards */}
        <StudySectionCard
          id="sec-6"
          title="6. Flashcards"
          icon={<Layers className="w-5 h-5" />}
          completedCount={sec6Completed}
          pendingCount={sec6Pending}
          percentage={sec6Pct}
          nextAction={sec6Next}
          isOpen={!!openSections['sec-6']}
          onToggle={() => toggleSection('sec-6')}
          statusOverride={selectedDay.reviewStatus}
        >
          <FlashcardsSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 7. Revisões Programadas */}
        <StudySectionCard
          id="sec-7"
          title="7. Revisões Programadas"
          icon={<Calendar className="w-5 h-5" />}
          completedCount={sec7Completed}
          pendingCount={sec7Pending}
          percentage={sec7Pct}
          nextAction={sec7Next}
          isOpen={!!openSections['sec-7']}
          onToggle={() => toggleSection('sec-7')}
          statusOverride={selectedDay.reviewStatus}
        >
          <ScheduledReviewsSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>

        {/* 8. Evidências */}
        <StudySectionCard
          id="sec-8"
          title="8. Evidências"
          icon={<FileCheck className="w-5 h-5" />}
          completedCount={sec8Completed}
          pendingCount={sec8Pending}
          percentage={sec8Pct}
          nextAction={sec8Next}
          isOpen={!!openSections['sec-8']}
          onToggle={() => toggleSection('sec-8')}
          statusOverride={selectedDay.reviewStatus}
        >
          <EvidenceVaultSection day={selectedDay} onUpdateDay={handleUpdateSelectedDay} />
        </StudySectionCard>
      </section>

      {/* CLEAR MODAL CONFIRMATION */}
      {isClearModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-500" /> Limpar Respostas do Dia {selectedDay.dayNumber}?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Isso irá resetar os exercícios respondidos deste dia. Esta ação não poderá ser desfeita.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsClearModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={handleClearDayAnswers}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 cursor-pointer"
              >
                Sim, Limpar Respostas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET ALL DAYS TO DAY 1 CONFIRMATION MODAL */}
      {isResetConfirmModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 max-w-md w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-slate-100">
                  Iniciar do Zero Hoje?
                </h3>
                <p className="text-xs font-bold text-orange-600 dark:text-orange-400">
                  O ciclo atual será arquivado antes de reiniciar.
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
              As respostas, avaliações e registros do ciclo atual serão preservados em um arquivo local. O novo ciclo começará no Dia 1, sem respostas ou progresso anterior.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setIsResetConfirmModalOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmResetToDay1}
                className="px-4 py-2.5 rounded-xl text-xs font-black text-white bg-amber-500 hover:bg-amber-600 shadow-md cursor-pointer transition-all flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Confirmar e Iniciar do Zero
              </button>
            </div>
          </div>
        </div>
      )}
      {/* STUDY DAY POP-UP MODAL */}
      {modalDayNumber && (
        <StudyDayModal
          day={studyDays.find(d => d.dayNumber === modalDayNumber) || selectedDay}
          isOpen={isDayModalOpen}
          onClose={() => setIsDayModalOpen(false)}
          onUpdateDay={handleUpdateSelectedDay}
          allDays={studyDays}
          onSelectDayNumber={num => {
            setSelectedStudyDayNumber(num);
            setModalDayNumber(num);
          }}
        />
      )}
    </div>
  );
};
