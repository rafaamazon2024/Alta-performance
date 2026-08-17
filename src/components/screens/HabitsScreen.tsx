import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckSquare,
  Plus,
  Flame,
  TrendingUp,
  Calendar,
  X,
  RotateCcw,
  CheckCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCw
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const HISTORY_STORAGE_KEY = 'alta_performance_habits_by_date';

// Format Date object to YYYY-MM-DD in local time
function toDateKey(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// Parse YYYY-MM-DD local string to Date object
function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Add or subtract days from a YYYY-MM-DD key
function addDaysKey(key: string, days: number): string {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

// Format header date in pt-BR (day of week, full date)
function formatHeaderDate(dateKey: string) {
  const dateObj = parseDateKey(dateKey);
  const weekday = dateObj.toLocaleDateString('pt-BR', { weekday: 'long' });
  const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  const fullDate = dateObj.toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  return {
    dayOfWeek: capitalizedWeekday,
    fullDate
  };
}

// Calculate dynamic streak counting backwards from today
function calculateStreak(
  habitId: string,
  historyMap: Record<string, Record<string, boolean>>,
  todayKey: string
): number {
  let streak = 0;
  let cur = parseDateKey(todayKey);

  const curKey = toDateKey(cur);
  const isTodayDone = !!historyMap[curKey]?.[habitId];

  if (!isTodayDone) {
    cur.setDate(cur.getDate() - 1);
    const yesterdayKey = toDateKey(cur);
    if (!historyMap[yesterdayKey]?.[habitId]) {
      return 0;
    }
  }

  while (true) {
    const k = toDateKey(cur);
    if (historyMap[k]?.[habitId]) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export const HabitsScreen: React.FC = () => {
  const {
    habits: baseHabits,
    habitsByDate,
    toggleHabitForDateKey,
    checkAllForSelectedDate: contextCheckAll,
    clearAllForSelectedDate: contextClearAll,
    addHabit
  } = useApp();

  // 1. Get current local date key
  const todayKey = toDateKey(new Date());

  // 2. Selected date state (defaults to today)
  const [selectedDate, setSelectedDate] = useState<string>(todayKey);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Mental');

  // History map from unified context state
  const historyMap = habitsByDate;

  // Selected date records
  const selectedDayRecords = historyMap[selectedDate] || {};

  // Toggle habit status for selected date
  const toggleHabitForSelectedDate = (habitId: string) => {
    toggleHabitForDateKey(habitId, selectedDate);
  };

  // Mark all habits completed for selected date
  const checkAllForSelectedDate = () => {
    contextCheckAll(selectedDate);
  };

  // Clear all habits for selected date
  const clearAllForSelectedDate = () => {
    contextClearAll(selectedDate);
  };

  // Compute 7 days of week containing selectedDate
  const refObj = parseDateKey(selectedDate);
  const dayOfWeekIndex = (refObj.getDay() + 6) % 7; // Mon=0 .. Sun=6
  const mondayObj = new Date(refObj);
  mondayObj.setDate(mondayObj.getDate() - dayOfWeekIndex);

  const dayNamesShort = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mondayObj);
    d.setDate(d.getDate() + i);
    const k = toDateKey(d);
    return {
      dayName: dayNamesShort[i],
      dateKey: k,
      dayNumber: d.getDate(),
      monthNumber: d.getMonth() + 1,
      isSelected: k === selectedDate,
      isToday: k === todayKey
    };
  });

  // Calculate weekly consistency rate
  const totalWeeklySlots = baseHabits.length * 7;
  let totalWeeklyCompleted = 0;
  weekDays.forEach(wd => {
    const dayMap = historyMap[wd.dateKey] || {};
    baseHabits.forEach(h => {
      if (dayMap[h.id]) totalWeeklyCompleted++;
    });
  });
  const consistencyRate = totalWeeklySlots > 0 ? Math.round((totalWeeklyCompleted / totalWeeklySlots) * 100) : 0;

  // Chart data for current week
  const chartData = weekDays.map(wd => {
    const dayMap = historyMap[wd.dateKey] || {};
    const concluidos = baseHabits.filter(h => !!dayMap[h.id]).length;
    return {
      day: `${wd.dayName} (${wd.dayNumber}/${wd.monthNumber})`,
      concluidos,
      total: baseHabits.length
    };
  });

  // Header date display formatting
  const { dayOfWeek, fullDate } = formatHeaderDate(selectedDate);
  const isSelectedToday = selectedDate === todayKey;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    addHabit(newHabitName.trim(), newHabitCategory);
    setNewHabitName('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <CheckSquare className="w-4 h-4" /> Gestão de Hábitos e Disciplina
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Matriz de Constância
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              "Você não ascende ao nível dos seus objetivos; você cai ao nível dos seus sistemas."
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Constância Semanal</span>
              <span className="text-xl font-black text-orange-400">{consistencyRate}%</span>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Hábito</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. DATE NAVIGATION CONTROL BAR */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-orange-50 border border-orange-200 rounded-2xl text-orange-600 shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {dayOfWeek}
              </h3>
              {isSelectedToday ? (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  Hoje
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                  Histórico
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium capitalize">
              {fullDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          <button
            onClick={() => setSelectedDate(addDaysKey(selectedDate, -1))}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Dia Anterior"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Dia Anterior</span>
          </button>

          {!isSelectedToday && (
            <button
              onClick={() => setSelectedDate(todayKey)}
              className="px-3.5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
              title="Voltar para hoje"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Voltar para hoje</span>
            </button>
          )}

          <button
            onClick={() => setSelectedDate(addDaysKey(selectedDate, 1))}
            className="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Dia Seguinte"
          >
            <span>Dia Seguinte</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3. EVOLUTION GRAPH & STREAKS SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Evolution Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" /> Evolução da Semana Selecionada
              </h3>
              <p className="text-xs text-slate-500">Desempenho diário com base nos registros da data</p>
            </div>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
              {weekDays[0].dayNumber}/{weekDays[0].monthNumber} a {weekDays[6].dayNumber}/{weekDays[6].monthNumber}
            </span>
          </div>

          <div className="h-48 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis hide domain={[0, 'dataMax + 2']} />
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="concluidos" fill="#f97316" radius={[8, 8, 0, 0]} name="Concluídos" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Streaks Summary Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-orange-500" /> Indicadores de Sequência
            </h3>

            <div className="space-y-3">
              <div className="p-3 bg-orange-50 border border-orange-200/80 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-orange-800 font-bold block">Hábitos Ativos</span>
                  <span className="text-[11px] text-orange-600">Total Cadastrado</span>
                </div>
                <span className="text-xl font-black text-orange-600">{baseHabits.length} hábitos</span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-800 font-bold block">Concluídos na Data</span>
                  <span className="text-[11px] text-slate-500">{dayOfWeek}</span>
                </div>
                <span className="text-xl font-black text-slate-900">
                  {baseHabits.filter(h => !!selectedDayRecords[h.id]).length} / {baseHabits.length}
                </span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900 text-slate-200 rounded-2xl text-xs">
            <span className="font-bold text-orange-400 block mb-1">💡 Regra dos 2 Dias:</span>
            Nunca falhe um hábito dois dias seguidos para evitar a perda do circuito neural.
          </div>
        </div>

      </div>

      {/* 4. HABITS MATRIX TABLE / CARDS WITH WEEKLY CALENDAR */}
      <section className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Matriz de Hábitos por Data</h3>
            <p className="text-xs text-slate-500">
              Registros salvos individualmente para {dayOfWeek} ({fullDate})
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={checkAllForSelectedDate}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Marcar todos os hábitos para esta data"
            >
              <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Marcar Todos</span>
            </button>

            <button
              onClick={clearAllForSelectedDate}
              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/60 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Limpar marcadores desta data"
            >
              <RotateCcw className="w-3.5 h-3.5 text-red-500" />
              <span>Limpar</span>
            </button>
          </div>
        </div>

        {/* MOBILE VIEW: Touch-optimized habit cards */}
        <div className="space-y-3 md:hidden">
          {baseHabits.map(habit => {
            const isCompletedForSelectedDate = !!selectedDayRecords[habit.id];
            const currentStreak = calculateStreak(habit.id, historyMap, todayKey);

            return (
              <div key={habit.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200/60 inline-block mb-1">
                      {habit.category}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm leading-snug">{habit.name}</h4>
                  </div>
                  
                  <div className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-xl border border-slate-200 shadow-2xs shrink-0">
                    <span className="text-xs font-extrabold text-orange-600">🔥 {currentStreak}d</span>
                  </div>
                </div>

                {/* 7 Days Button Grid for Mobile */}
                <div className="grid grid-cols-7 gap-1.5 pt-1">
                  {weekDays.map(wd => {
                    const isDone = !!historyMap[wd.dateKey]?.[habit.id];
                    return (
                      <div key={wd.dateKey} className="flex flex-col items-center gap-1">
                        <span className={`text-[10px] font-extrabold ${wd.isSelected ? 'text-orange-600' : 'text-slate-400'}`}>
                          {wd.dayName}
                        </span>
                        <button
                          onClick={() => toggleHabitForDateKey(habit.id, wd.dateKey)}
                          className={`w-full h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                            isDone
                              ? 'bg-slate-900 text-white shadow-xs'
                              : wd.isSelected
                              ? 'bg-orange-100 border-2 border-dashed border-orange-400 text-orange-600 hover:bg-orange-200'
                              : 'bg-white border border-slate-200 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          {isDone ? '✓' : '+'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Selected Date Quick Toggle Bar */}
                <button
                  onClick={() => toggleHabitForSelectedDate(habit.id)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isCompletedForSelectedDate
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                      : 'bg-slate-900 text-white shadow-sm hover:bg-slate-800'
                  }`}
                >
                  {isCompletedForSelectedDate ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Concluído em {dayOfWeek}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-orange-400" />
                      <span>Marcar Concluído ({dayOfWeek})</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* DESKTOP VIEW: Full 7-Day Matrix Table */}
        <div className="hidden md:block overflow-x-auto">
          <div className="min-w-[650px]">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 pb-3 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <div className="col-span-4">Hábito</div>
              {weekDays.map(wd => (
                <button
                  key={wd.dateKey}
                  onClick={() => setSelectedDate(wd.dateKey)}
                  className={`col-span-1 text-center py-1 rounded-lg transition-colors cursor-pointer ${
                    wd.isSelected ? 'bg-orange-100 text-orange-700 font-black' : 'hover:bg-slate-100 text-slate-500'
                  }`}
                  title={`Selecionar ${wd.dayName} (${wd.dayNumber}/${wd.monthNumber})`}
                >
                  <div>{wd.dayName}</div>
                  <div className="text-[10px] opacity-80">{wd.dayNumber}/{wd.monthNumber}</div>
                </button>
              ))}
              <div className="col-span-1 text-center">Streak</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-100">
              {baseHabits.map(habit => {
                const currentStreak = calculateStreak(habit.id, historyMap, todayKey);

                return (
                  <div key={habit.id} className="grid grid-cols-12 gap-2 py-3 items-center text-xs">
                    {/* Habit Name & Category */}
                    <div className="col-span-4 pr-2">
                      <div className="font-bold text-slate-900">{habit.name}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{habit.category}</div>
                    </div>

                    {/* 7 Days Checkboxes */}
                    {weekDays.map(wd => {
                      const isDone = !!historyMap[wd.dateKey]?.[habit.id];
                      return (
                        <div key={wd.dateKey} className="col-span-1 flex justify-center">
                          <button
                            onClick={() => toggleHabitForDateKey(habit.id, wd.dateKey)}
                            title={`Alternar status (${wd.dayName} ${wd.dayNumber}/${wd.monthNumber})`}
                            className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                              isDone
                                ? 'bg-slate-900 text-white shadow-2xs hover:bg-slate-700'
                                : wd.isSelected
                                ? 'bg-orange-100 border-2 border-dashed border-orange-400 text-orange-600 hover:bg-orange-200'
                                : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-800'
                            }`}
                          >
                            {isDone ? '✓' : '+'}
                          </button>
                        </div>
                      );
                    })}

                    {/* Streak Badge */}
                    <div className="col-span-1 text-center font-extrabold text-orange-600">
                      🔥 {currentStreak}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ADD HABIT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-200 shadow-2xl space-y-4 animate-fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Adicionar Novo Hábito</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Nome do Hábito</label>
                <input
                  type="text"
                  required
                  value={newHabitName}
                  onChange={e => setNewHabitName(e.target.value)}
                  placeholder="Ex: Banho Frio 3 min"
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Categoria</label>
                <select
                  value={newHabitCategory}
                  onChange={e => setNewHabitCategory(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                >
                  <option value="Mental">Mental</option>
                  <option value="Estudo">Estudo</option>
                  <option value="Saúde">Saúde</option>
                  <option value="Produtividade">Produtividade</option>
                  <option value="Carreira">Carreira</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                >
                  Salvar Hábito
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

