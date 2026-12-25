import React, { useState, useRef } from 'react';
import { StudyDayItem, BlockStatus } from '../../types';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Search,
  BookOpen,
  ArrowRight,
  Flame,
  Layers,
  Sparkles,
  GripVertical,
  Maximize2
} from 'lucide-react';

interface StudyKanbanBoardProps {
  studyDays: StudyDayItem[];
  selectedDayNumber: number;
  currentDayNumber: number;
  onSelectDay: (dayNumber: number) => void;
  onUpdateDayStatus: (dayNumber: number, newStatus: BlockStatus) => void;
  onOpenModal?: (dayNumber: number) => void;
}

export const StudyKanbanBoard: React.FC<StudyKanbanBoardProps> = ({
  studyDays,
  selectedDayNumber,
  currentDayNumber,
  onSelectDay,
  onUpdateDayStatus,
  onOpenModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterWeek, setFilterWeek] = useState<'all' | 'w1' | 'w2' | 'w3' | 'w4' | 'w5'>('all');

  // Drag and drop states
  const [draggedDayNumber, setDraggedDayNumber] = useState<number | null>(null);
  const [dragOverCol, setDragOverCol] = useState<'pending' | 'in_progress' | 'completed' | null>(null);

  // Persistent ref for current dragged item to avoid timing issues in iframe drop events
  const activeDragRef = useRef<number | null>(null);

  // Categorize study days
  const filterBySearchAndWeek = (day: StudyDayItem) => {
    // Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchNumber = `dia ${day.dayNumber}`.includes(q) || `${day.dayNumber}` === q;
      const matchTitle = day.title.toLowerCase().includes(q);
      const matchPages = day.pagesRange.toLowerCase().includes(q);
      if (!matchNumber && !matchTitle && !matchPages) return false;
    }

    // Week filter (1-7, 8-14, 15-21, 22-28, 29-31)
    if (filterWeek === 'w1') return day.dayNumber >= 1 && day.dayNumber <= 7;
    if (filterWeek === 'w2') return day.dayNumber >= 8 && day.dayNumber <= 14;
    if (filterWeek === 'w3') return day.dayNumber >= 15 && day.dayNumber <= 21;
    if (filterWeek === 'w4') return day.dayNumber >= 22 && day.dayNumber <= 28;
    if (filterWeek === 'w5') return day.dayNumber >= 29 && day.dayNumber <= 31;

    return true;
  };

  const filteredDays = studyDays.filter(filterBySearchAndWeek);

  const todoDays = filteredDays.filter(d => d.overallStatus === 'pending');
  const inProgressDays = filteredDays.filter(
    d => d.overallStatus === 'in_progress' || d.overallStatus === 'revisao_necessaria'
  );
  const doneDays = filteredDays.filter(d => d.overallStatus === 'completed');

  const totalCompleted = studyDays.filter(d => d.overallStatus === 'completed').length;
  const progressPercent = Math.round((totalCompleted / Math.max(1, studyDays.length)) * 100);

  const handleStudyDay = (dayNumber: number) => {
    onSelectDay(dayNumber);
    if (onOpenModal) {
      onOpenModal(dayNumber);
    } else {
      const elem = document.getElementById('caderno-do-dia');
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleDropToColumn = (e: React.DragEvent, targetStatus: 'pending' | 'in_progress' | 'completed') => {
    e.preventDefault();
    const dataStr = e.dataTransfer.getData('text/plain');
    let dayNum = dataStr ? parseInt(dataStr, 10) : null;
    if (!dayNum || isNaN(dayNum)) {
      dayNum = activeDragRef.current || draggedDayNumber;
    }
    if (dayNum) {
      onUpdateDayStatus(dayNum, targetStatus);
    }
    activeDragRef.current = null;
    setDraggedDayNumber(null);
    setDragOverCol(null);
  };

  const renderKanbanCard = (day: StudyDayItem) => {
    const isSelected = day.dayNumber === selectedDayNumber;
    const isCurrent = day.dayNumber === currentDayNumber;
    const isBeingDragged = draggedDayNumber === day.dayNumber;

    const dayCompletedBlocks = [day.readingStatus, day.communicationStatus, day.reviewStatus].filter(
      s => s === 'completed'
    ).length;

    return (
      <div
        key={day.id}
        draggable
        onDragStart={e => {
          activeDragRef.current = day.dayNumber;
          setDraggedDayNumber(day.dayNumber);
          e.dataTransfer.setData('text/plain', String(day.dayNumber));
          e.dataTransfer.effectAllowed = 'move';
        }}
        onDragEnd={() => {
          // Delay state cleanup so onDrop has time to consume activeDragRef
          setTimeout(() => {
            activeDragRef.current = null;
            setDraggedDayNumber(null);
            setDragOverCol(null);
          }, 50);
        }}
        className={`group p-4 rounded-2xl border transition-all duration-200 relative flex flex-col justify-between space-y-3 cursor-grab active:cursor-grabbing select-none ${
          isBeingDragged
            ? 'opacity-40 scale-95 border-dashed border-orange-500 bg-orange-50 dark:bg-orange-950/20'
            : isSelected
            ? 'bg-slate-900 dark:bg-slate-800 text-white border-orange-500 shadow-lg ring-2 ring-orange-500/30'
            : 'bg-white dark:bg-slate-800/90 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md'
        }`}
      >
        {/* Top bar with drag handle, day badge & block count */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <GripVertical className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-orange-500 shrink-0" title="Arraste para mover de coluna" />
            
            <span
              className={`text-xs font-black px-2.5 py-1 rounded-xl flex items-center gap-1 ${
                isSelected
                  ? 'bg-orange-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
              }`}
            >
              Dia {day.dayNumber}
            </span>

            {isCurrent && (
              <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1">
                <Flame className="w-3 h-3 fill-slate-950" /> Hoje
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <span
              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-lg shrink-0 ${
                isSelected
                  ? 'bg-slate-800 text-slate-300 border border-slate-700'
                  : 'bg-slate-100 dark:bg-slate-700/80 text-slate-600 dark:text-slate-300'
              }`}
            >
              {dayCompletedBlocks}/3 blocos
            </span>
          </div>
        </div>

        {/* Title and pages */}
        <div className="space-y-1">
          <h4
            className={`text-sm font-bold leading-snug line-clamp-2 ${
              isSelected ? 'text-white' : 'text-slate-900 dark:text-slate-100'
            }`}
          >
            {day.title}
          </h4>
          <p
            className={`text-xs font-medium flex items-center gap-1 ${
              isSelected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-70" />
            {day.pagesRange}
          </p>
        </div>

        {/* Mini progress bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-700/60 rounded-full h-1.5 overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              dayCompletedBlocks === 3
                ? 'bg-emerald-500'
                : dayCompletedBlocks > 0
                ? 'bg-amber-500'
                : 'bg-slate-300 dark:bg-slate-600'
            }`}
            style={{ width: `${(dayCompletedBlocks / 3) * 100}%` }}
          />
        </div>

        {/* Next action preview */}
        {day.nextAction && (
          <p
            className={`text-[11px] line-clamp-2 leading-relaxed p-2 rounded-xl border ${
              isSelected
                ? 'bg-slate-800/80 border-slate-700 text-slate-300'
                : 'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            <strong className={isSelected ? 'text-orange-400' : 'text-orange-600 dark:text-orange-400'}>Próximo: </strong>
            {day.nextAction}
          </p>
        )}

        {/* Footer buttons & quick status move */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-1.5">
          {/* Status selector dropdown / quick move */}
          <select
            value={
              day.overallStatus === 'completed'
                ? 'completed'
                : day.overallStatus === 'in_progress' || day.overallStatus === 'revisao_necessaria'
                ? 'in_progress'
                : 'pending'
            }
            onChange={e => {
              const val = e.target.value as BlockStatus;
              onUpdateDayStatus(day.dayNumber, val);
            }}
            onClick={e => e.stopPropagation()}
            className={`text-[11px] font-bold rounded-lg px-2 py-1 outline-hidden cursor-pointer transition-all border ${
              isSelected
                ? 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            <option value="pending" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
              ⏳ A Fazer
            </option>
            <option value="in_progress" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
              ⚡ Fazendo
            </option>
            <option value="completed" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100">
              ✅ Feito
            </option>
          </select>

          <div className="flex items-center gap-1">
            {/* Direct Pop-Up button */}
            {onOpenModal && (
              <button
                onClick={e => {
                  e.stopPropagation();
                  onOpenModal(day.dayNumber);
                }}
                title="Abrir Pop-up do Dia"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 cursor-pointer transition-all border border-slate-200 dark:border-slate-600"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Estudar Dia button */}
            <button
              onClick={e => {
                e.stopPropagation();
                handleStudyDay(day.dayNumber);
              }}
              className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0 ${
                isSelected
                  ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 shadow-xs'
              }`}
            >
              Estudar <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-slate-50/70 dark:bg-slate-900/60 p-4 sm:p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 space-y-5">
      {/* KANBAN HEADER & CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-orange-100 dark:bg-orange-950/80 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Layers className="w-3.5 h-3.5" /> Quadro de estudos ({studyDays.length} dias)
            </span>
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-slate-100 mt-1">
            Organização Visual & Arraste dos Estudos
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
            Selecione um cartão ou clique em <strong className="text-orange-600 dark:text-orange-400">Estudar</strong> para abrir a página/pop-up completa do dia.
          </p>
        </div>

        {/* Global Progress Bar */}
        <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700/80 shrink-0 min-w-[220px]">
          <div className="flex items-center justify-between text-xs font-bold mb-1">
            <span className="text-slate-600 dark:text-slate-300 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Progresso Geral
            </span>
            <span className="text-orange-600 dark:text-orange-400 font-black">
              {totalCompleted} de {studyDays.length} ({progressPercent}%)
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar dia, título ou pág..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 placeholder-slate-400 outline-hidden focus:ring-2 focus:ring-orange-500/50"
          />
        </div>

        {/* Week Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilterWeek('all')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'all'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Todos ({studyDays.length} dias)
          </button>
          <button
            onClick={() => setFilterWeek('w1')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'w1'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Semana 1 (1-7)
          </button>
          <button
            onClick={() => setFilterWeek('w2')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'w2'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Semana 2 (8-14)
          </button>
          <button
            onClick={() => setFilterWeek('w3')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'w3'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Semana 3 (15-21)
          </button>
          <button
            onClick={() => setFilterWeek('w4')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'w4'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Semana 4 (22-28)
          </button>
          <button
            onClick={() => setFilterWeek('w5')}
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all cursor-pointer whitespace-nowrap ${
              filterWeek === 'w5'
                ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-white shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Semana 5 (29-31)
          </button>
        </div>
      </div>

      {/* 3 KANBAN COLUMNS WITH HTML5 DRAG AND DROP */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
        {/* COLUMN 1: A FAZER */}
        <div
          onDragOver={e => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (dragOverCol !== 'pending') setDragOverCol('pending');
          }}
          onDragEnter={e => {
            e.preventDefault();
            setDragOverCol('pending');
          }}
          onDragLeave={e => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setDragOverCol(null);
            }
          }}
          onDrop={e => {
            handleDropToColumn(e, 'pending');
          }}
          className={`p-4 rounded-2xl border transition-all duration-200 space-y-3 ${
            dragOverCol === 'pending'
              ? 'bg-slate-200/90 dark:bg-slate-800 border-2 border-dashed border-slate-400 dark:border-slate-500 shadow-xl scale-[1.01]'
              : 'bg-slate-100/80 dark:bg-slate-850/60 border-slate-200/90 dark:border-slate-800/90'
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-200/80 dark:border-slate-700/60">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-500" />
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                A Fazer
              </h3>
            </div>
            <span className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-black px-2.5 py-0.5 rounded-full">
              {todoDays.length}
            </span>
          </div>

          {dragOverCol === 'pending' && (
            <div className="p-3 text-center border-2 border-dashed border-slate-400 rounded-xl bg-slate-200/50 dark:bg-slate-700/50 text-xs font-bold text-slate-700 dark:text-slate-200 animate-pulse">
              ⬇️ Solte para Mover para "A Fazer"
            </div>
          )}

          <div className="space-y-3 min-h-[180px]">
            {todoDays.length === 0 && dragOverCol !== 'pending' ? (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2 opacity-60" />
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Nenhum dia pendente nesta visualização!
                </p>
              </div>
            ) : (
              todoDays.map(day => renderKanbanCard(day))
            )}
          </div>
        </div>

        {/* COLUMN 2: FAZENDO / EM ANDAMENTO */}
        <div
          onDragOver={e => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (dragOverCol !== 'in_progress') setDragOverCol('in_progress');
          }}
          onDragEnter={e => {
            e.preventDefault();
            setDragOverCol('in_progress');
          }}
          onDragLeave={e => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setDragOverCol(null);
            }
          }}
          onDrop={e => {
            handleDropToColumn(e, 'in_progress');
          }}
          className={`p-4 rounded-2xl border transition-all duration-200 space-y-3 ${
            dragOverCol === 'in_progress'
              ? 'bg-amber-100/90 dark:bg-amber-950/60 border-2 border-dashed border-amber-500 shadow-xl scale-[1.01]'
              : 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/40'
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-amber-200/80 dark:border-amber-900/60">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <h3 className="text-sm font-extrabold text-amber-900 dark:text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Fazendo
              </h3>
            </div>
            <span className="bg-amber-200 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 text-xs font-black px-2.5 py-0.5 rounded-full">
              {inProgressDays.length}
            </span>
          </div>

          {dragOverCol === 'in_progress' && (
            <div className="p-3 text-center border-2 border-dashed border-amber-500 rounded-xl bg-amber-200/50 dark:bg-amber-900/50 text-xs font-bold text-amber-900 dark:text-amber-200 animate-pulse">
              ⚡ Solte para Mover para "Fazendo"
            </div>
          )}

          <div className="space-y-3 min-h-[180px]">
            {inProgressDays.length === 0 && dragOverCol !== 'in_progress' ? (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-amber-200 dark:border-amber-900/40">
                <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2 opacity-60" />
                <p className="text-xs font-bold text-amber-800/70 dark:text-amber-300/70">
                  Nenhum dia em andamento. Arraste um cartão para cá!
                </p>
              </div>
            ) : (
              inProgressDays.map(day => renderKanbanCard(day))
            )}
          </div>
        </div>

        {/* COLUMN 3: FEITO / CONCLUÍDO */}
        <div
          onDragOver={e => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            if (dragOverCol !== 'completed') setDragOverCol('completed');
          }}
          onDragEnter={e => {
            e.preventDefault();
            setDragOverCol('completed');
          }}
          onDragLeave={e => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setDragOverCol(null);
            }
          }}
          onDrop={e => {
            handleDropToColumn(e, 'completed');
          }}
          className={`p-4 rounded-2xl border transition-all duration-200 space-y-3 ${
            dragOverCol === 'completed'
              ? 'bg-emerald-100/90 dark:bg-emerald-950/60 border-2 border-dashed border-emerald-500 shadow-xl scale-[1.01]'
              : 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200/80 dark:border-emerald-900/40'
          }`}
        >
          <div className="flex items-center justify-between pb-2 border-b border-emerald-200/80 dark:border-emerald-900/60">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Feito
              </h3>
            </div>
            <span className="bg-emerald-200 dark:bg-emerald-900/80 text-emerald-900 dark:text-emerald-200 text-xs font-black px-2.5 py-0.5 rounded-full">
              {doneDays.length}
            </span>
          </div>

          {dragOverCol === 'completed' && (
            <div className="p-3 text-center border-2 border-dashed border-emerald-500 rounded-xl bg-emerald-200/50 dark:bg-emerald-900/50 text-xs font-bold text-emerald-900 dark:text-emerald-200 animate-pulse">
              ✅ Solte para Mover para "Feito"
            </div>
          )}

          <div className="space-y-3 min-h-[180px]">
            {doneDays.length === 0 && dragOverCol !== 'completed' ? (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-emerald-200 dark:border-emerald-900/40">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-40" />
                <p className="text-xs font-bold text-emerald-800/70 dark:text-emerald-300/70">
                  Os dias concluídos aparecerão aqui automaticamente.
                </p>
              </div>
            ) : (
              doneDays.map(day => renderKanbanCard(day))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
