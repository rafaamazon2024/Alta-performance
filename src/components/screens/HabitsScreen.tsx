import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckSquare,
  Plus,
  Flame,
  Award,
  TrendingUp,
  Calendar,
  CheckCircle2,
  Circle,
  X,
  RotateCcw,
  CheckCheck
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export const HabitsScreen: React.FC = () => {
  const { habits, toggleHabitToday, toggleHabitDay, resetAllHabitsChecks, checkAllHabitsChecks, addHabit } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Mental');

  const daysOfWeek = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  // Calculate consistency percentage
  const totalSlots = habits.length * 7;
  const totalCompletedSlots = habits.reduce((acc, h) => acc + h.completedDays.filter(Boolean).length, 0);
  const consistencyRate = Math.round((totalCompletedSlots / (totalSlots || 1)) * 100);

  // Daily evolution chart data
  const chartData = daysOfWeek.map((day, idx) => {
    const completedCount = habits.filter(h => h.completedDays[idx]).length;
    return {
      day,
      concluidos: completedCount,
      total: habits.length
    };
  });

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
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Constância</span>
              <span className="text-xl font-black text-orange-400">{consistencyRate}%</span>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Novo Hábito</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. EVOLUTION GRAPH & METRICS SUMMARY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Evolution Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-orange-500" /> Evolução de Hábitos Concluídos
              </h3>
              <p className="text-xs text-slate-500">Desempenho comparativo ao longo da semana atual</p>
            </div>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full">
              Semana Atual
            </span>
          </div>

          <div className="h-48 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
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
                  <span className="text-xs text-orange-800 font-bold block">Maior Sequência Geral</span>
                  <span className="text-[11px] text-orange-600">Trabalho Focado & Ritual</span>
                </div>
                <span className="text-xl font-black text-orange-600">25 dias 🔥</span>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-800 font-bold block">Média de Streaks</span>
                  <span className="text-[11px] text-slate-500">8 Hábitos Ativos</span>
                </div>
                <span className="text-xl font-black text-slate-900">11.2 dias</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-slate-900 text-slate-200 rounded-2xl text-xs">
            <span className="font-bold text-orange-400 block mb-1">💡 Regra dos 2 Dias:</span>
            Nunca falhe um hábito dois dias seguidos para evitar a perda do circuito neural.
          </div>
        </div>

      </div>

      {/* 3. HABITS MATRIX TABLE / CARDS WITH WEEKLY CALENDAR */}
      <section className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">Calendário Semanal de Hábitos</h3>
            <p className="text-xs text-slate-500">Clique em qualquer dia da semana para marcar ou desmarcar o hábito</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={checkAllHabitsChecks}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Marcar todos os dias para todos os hábitos"
            >
              <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Marcar Todos</span>
            </button>

            <button
              onClick={resetAllHabitsChecks}
              className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/60 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Desmarcar / Limpar todas as marcações da semana"
            >
              <RotateCcw className="w-3.5 h-3.5 text-red-500" />
              <span>Limpar</span>
            </button>
          </div>
        </div>

        {/* MOBILE VIEW: Touch-optimized habit cards */}
        <div className="space-y-3 md:hidden">
          {habits.map(habit => {
            const isTodayCompleted = habit.completedDays[6];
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
                    <span className="text-xs font-extrabold text-orange-600">🔥 {habit.streak}d</span>
                  </div>
                </div>

                {/* 7 Days Button Grid for Mobile */}
                <div className="grid grid-cols-7 gap-1.5 pt-1">
                  {daysOfWeek.map((day, dayIdx) => {
                    const isDone = habit.completedDays[dayIdx];
                    const isToday = dayIdx === 6;
                    return (
                      <div key={dayIdx} className="flex flex-col items-center gap-1">
                        <span className={`text-[10px] font-extrabold ${isToday ? 'text-orange-600' : 'text-slate-400'}`}>
                          {day}
                        </span>
                        <button
                          onClick={() => toggleHabitDay(habit.id, dayIdx)}
                          className={`w-full h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                            isDone
                              ? 'bg-slate-900 text-white shadow-xs'
                              : isToday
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

                {/* Today Quick Toggle Bar */}
                <button
                  onClick={() => toggleHabitDay(habit.id, 6)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isTodayCompleted
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                      : 'bg-slate-900 text-white shadow-sm hover:bg-slate-800'
                  }`}
                >
                  {isTodayCompleted ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Concluído Hoje (Domingo)</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 text-orange-400" />
                      <span>Marcar Concluído Hoje</span>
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
              {daysOfWeek.map((day, idx) => (
                <div key={idx} className={`col-span-1 text-center ${idx === 6 ? 'text-orange-600 font-black' : ''}`}>
                  {day}
                </div>
              ))}
              <div className="col-span-1 text-center">Streak</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-100">
              {habits.map(habit => (
                <div key={habit.id} className="grid grid-cols-12 gap-2 py-3 items-center text-xs">
                  {/* Habit Name & Category */}
                  <div className="col-span-4 pr-2">
                    <div className="font-bold text-slate-900">{habit.name}</div>
                    <div className="text-[10px] text-slate-400 font-medium">{habit.category}</div>
                  </div>

                  {/* 7 Days Checkboxes */}
                  {habit.completedDays.map((isDone, dayIdx) => {
                    const isToday = dayIdx === 6; // Sunday/Today
                    return (
                      <div key={dayIdx} className="col-span-1 flex justify-center">
                        <button
                          onClick={() => toggleHabitDay(habit.id, dayIdx)}
                          title={`Alternar status (${daysOfWeek[dayIdx]})`}
                          className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs transition-all cursor-pointer ${
                            isDone
                              ? 'bg-slate-900 text-white shadow-2xs hover:bg-slate-700'
                              : isToday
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
                    🔥 {habit.streak}
                  </div>
                </div>
              ))}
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
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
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
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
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
