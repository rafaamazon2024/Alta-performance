import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Target,
  BookOpen,
  Mic,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Flame,
  ArrowRight,
  Compass,
  ListTodo,
  TrendingUp,
  Sparkles,
  Clock
} from 'lucide-react';

export const LegacyHomeScreen: React.FC = () => {
  const {
    user,
    goal90Days,
    dailyBlocks,
    toggleBlockCompleted,
    tasks,
    toggleTask,
    habits,
    toggleHabitToday,
    setActiveTab,
    studyData, studyDays, currentStudyDayNumber, setSelectedStudyDayNumber, cycleNumber
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Bom dia";
    if (hour < 18) return "Boa tarde";
    return "Boa noite";
  };

  const currentDay=studyDays.find(d=>d.dayNumber===currentStudyDayNumber)!;
  const completedDays=studyDays.filter(d=>d.overallStatus==='completed').length;
  const goTo=(tab: 'study'|'communication'|'review')=>{setSelectedStudyDayNumber(currentStudyDayNumber);setActiveTab(tab)};
  const completedBlocksCount = dailyBlocks.filter(b => b.completed).length;
  const cycleSteps = [
    { label: "Aprender", desc: "Leitura focada", icon: BookOpen, active: true },
    { label: "Explicar", desc: "Síntese em voz alta", icon: Mic, active: dailyBlocks[0]?.completed },
    { label: "Memorizar", desc: "Flashcards & quiz", icon: BrainCircuit, active: dailyBlocks[1]?.completed },
    { label: "Aplicar", desc: "Missão de campo", icon: Target, active: false },
    { label: "Revisar", desc: "Revisão espaçada", icon: TrendingUp, active: false },
  ];

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. GREETING & CYCLE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700/60 px-3 py-1 rounded-full text-xs font-medium text-orange-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ciclo {cycleNumber} • {completedDays}/{studyDays.length} dias preparados concluídos</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {getGreeting()}, {user.name.split(' ')[0]}!
          </h2>
          <p className="text-slate-300 text-sm mt-1 max-w-lg">
            "Sua capacidade de transformar conhecimento em comportamento define o ritmo dos seus resultados."
          </p>
        </div>

        {/* Active Study Day Badge */}
        <div
          onClick={() => goTo('study')}
          className="relative z-10 flex items-center gap-3.5 self-start sm:self-center bg-slate-800/90 hover:bg-slate-800 border border-slate-700/90 hover:border-orange-500/50 p-3.5 rounded-2xl cursor-pointer transition-all shadow-md group"
          title="Ir para o Caderno de Estudo do Dia"
        >
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex flex-col items-center justify-center text-white shrink-0 shadow-md">
            <span className="text-[10px] font-extrabold uppercase leading-none opacity-90">DIA</span>
            <span className="text-lg font-black leading-none mt-0.5">{currentDay.dayNumber}</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-extrabold text-orange-400 bg-orange-950/80 px-2 py-0.5 rounded-full border border-orange-500/30 uppercase tracking-wider">
                Dia Atual de Estudo
              </span>
            </div>
            <span className="text-xs font-bold text-white block truncate mt-0.5 group-hover:text-orange-300 transition-colors">
              {currentDay.pagesRange}
            </span>
            <span className="text-[11px] text-slate-300 font-medium flex items-center gap-1 truncate max-w-[200px] sm:max-w-[240px]">
              <BookOpen className="w-3 h-3 text-orange-400 shrink-0" />
              {currentDay.title}
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all shrink-0 ml-1 hidden sm:block" />
        </div>
      </div>

      {/* 3. CYCLE INDICATOR BAR (Aprender -> Explicar -> Memorizar -> Aplicar -> Revisar) */}
      <section className="bg-slate-900 dark:bg-slate-900 text-white p-5 rounded-3xl shadow-sm border border-slate-800">
        <h4 className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-3 flex items-center justify-between">
          <span>Metodologia do Ciclo Diário</span>
          <span className="text-[11px] font-medium text-slate-400">5 Etapas Sequenciais</span>
        </h4>
        <div className="grid grid-cols-5 gap-1.5 sm:gap-3 text-center">
          {cycleSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center p-2 rounded-2xl border transition-all ${
                  step.active
                    ? 'bg-slate-800 border-orange-500/50 text-white'
                    : 'bg-slate-900/50 border-slate-800 text-slate-500'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center mb-1 ${
                  step.active ? 'bg-orange-500/20 text-orange-400' : 'bg-slate-800 text-slate-600'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold leading-tight line-clamp-1">{step.label}</span>
                <span className="hidden sm:block text-[9px] text-slate-400 mt-0.5">{step.desc}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. THREE DAILY BLOCKS (Leitura & Aplicação, Comunicação, Memorização & Revisão) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Blocos de Trabalho do Dia</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">40 minutos dedicados por bloco para maximizar absorção</p>
          </div>
          <span className="text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
            {completedBlocksCount}/3 Concluídos
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyBlocks.map(block => {
            const isStudy = block.category === 'study';
            const isComm = block.category === 'communication';
            const Icon = isStudy ? BookOpen : isComm ? Mic : BrainCircuit;
            const tabTarget = isStudy ? 'study' : isComm ? 'communication' : 'review';

            return (
              <div
                key={block.id}
                className={`p-5 rounded-3xl border transition-all flex flex-col justify-between ${
                  block.completed
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-slate-800 dark:text-slate-200 shadow-2xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-2xl ${
                      block.completed
                        ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300'
                        : isStudy
                        ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                        : isComm
                        ? 'bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300'
                        : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <button
                      onClick={() => toggleBlockCompleted(block.id)}
                      className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {block.completed ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-6 h-6 text-slate-300 dark:text-slate-600 hover:text-slate-500" />
                      )}
                    </button>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {block.durationMinutes} Minutos
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    {block.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                    {block.subtitle}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className={`text-xs font-bold ${block.completed ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>
                    {block.completed ? 'Concluído Hoje' : 'Pendente'}
                  </span>
                  <button
                    onClick={() => goTo(tabTarget)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 dark:text-slate-100 hover:text-orange-600 dark:hover:text-orange-400 transition-colors group cursor-pointer"
                  >
                    <span>Acessar Bloco</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. MAIN 90-DAY GOAL CARD */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                Meta Principal do Ciclo (90 Dias)
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                "{goal90Days.title}"
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {goal90Days.daysRemaining} dias restantes
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Progresso Acumulado</span>
            <span className="text-orange-600 dark:text-orange-400 font-extrabold">{goal90Days.progressPercentage}% Concluído</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700/60">
            <div
              className="bg-gradient-to-r from-orange-500 to-amber-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${goal90Days.progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Key Results Checklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {goal90Days.keyResults.map(kr => (
            <div key={kr.id} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${kr.completed ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-600'}`} />
              <span className={kr.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'font-medium'}>{kr.description}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FIELD MISSION & PRIORITY TASKS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Field Mission Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl border border-slate-800 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3 py-1 rounded-full text-xs font-bold">
                <Compass className="w-3.5 h-3.5" /> Missão de Campo do Dia
              </span>
              <span className="text-xs font-medium text-slate-400">Ação Prática</span>
            </div>
            
            <h4 className="text-lg font-bold text-white mb-2">
              Prática Imediata do Livro Atual
            </h4>
            
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 bg-slate-800/80 p-4 rounded-2xl border border-slate-700/60">
              {currentDay.practicalApplications?.[0]?.principle || currentDay.nextAction}
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Ler {currentDay.pagesRange}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Circle className="w-4 h-4 text-orange-400 shrink-0" />
                <span>Explicar o bloco em voz alta gravando áudio</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Revisar os flashcards do dia</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => goTo('study')}
            className="mt-6 w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
          >
            <span>Ir para o Caderno de Estudo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Priority Tasks Card */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ListTodo className="w-5 h-5 text-slate-900 dark:text-slate-100" />
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">Tarefas Prioritárias</h4>
              </div>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {tasks.filter(t => t.category==='projeto' && t.completed).length}/{tasks.filter(t=>t.category==='projeto').length} Concluídas
              </span>
            </div>

            <div className="space-y-2 mb-4 max-h-56 overflow-y-auto pr-1">
              {tasks.filter(t=>t.category==='projeto').map(task => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    task.completed
                      ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-60'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <button className="mt-0.5 text-slate-400 dark:text-slate-500">
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                      )}
                    </button>
                    <div>
                      <span className={`text-xs font-medium block ${task.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-slate-200'}`}>
                        {task.title}
                      </span>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                        {task.category}
                      </span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    task.priority === 'alta' ? 'bg-orange-100 dark:bg-orange-950/80 text-orange-700 dark:text-orange-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Mantenha a lista limpa e focada.</span>
            <button
              onClick={() => setActiveTab('projects')}
              className="text-slate-900 dark:text-slate-100 font-bold hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
            >
              Ver Todas nos Projetos →
            </button>
          </div>
        </div>

      </div>

      {/* 6. HABITS QUICK WIDGET */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Hábitos Principais de Hoje</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Mantenha a constância diária para reforçar caminhos neurais</p>
          </div>
          <button
            onClick={() => setActiveTab('habits')}
            className="text-xs font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 cursor-pointer"
          >
            Ver Calendário Completo →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {habits.slice(0, 8).map(habit => (
            <button
              key={habit.id}
              onClick={() => toggleHabitToday(habit.id)}
              className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                habit.completedToday
                  ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-2xs'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
              }`}
            >
              <div className="overflow-hidden pr-2">
                <span className="text-xs font-bold block truncate">{habit.name}</span>
                <span className={`text-[10px] ${habit.completedToday ? 'text-orange-400 font-bold' : 'text-slate-400 dark:text-slate-500'}`}>
                  🔥 {habit.streak}d streak
                </span>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                habit.completedToday ? 'bg-orange-500 text-white' : 'bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 text-transparent'
              }`}>
                ✓
              </div>
            </button>
          ))}
        </div>
      </section>

    </div>
  );
};
