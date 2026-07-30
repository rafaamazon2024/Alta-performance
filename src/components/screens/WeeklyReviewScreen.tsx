import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CalendarCheck,
  Trophy,
  BookOpen,
  AlertTriangle,
  Compass,
  CheckCircle2,
  Plus,
  Save,
  Sparkles,
  TrendingUp,
  Target
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export const WeeklyReviewScreen: React.FC = () => {
  const { weeklyReview, updateWeeklyReviewField, saveWeeklyReview } = useApp();

  const [newVictoryInput, setNewVictoryInput] = useState('');
  const [newLearningInput, setNewLearningInput] = useState('');
  const [newAdjustmentInput, setNewAdjustmentInput] = useState('');

  // Radar Data for Recharts
  const radarData = [
    { subject: 'Foco', score: weeklyReview.radarMetrics.focus, fullMark: 100 },
    { subject: 'Disciplina', score: weeklyReview.radarMetrics.discipline, fullMark: 100 },
    { subject: 'Aprendizado', score: weeklyReview.radarMetrics.learning, fullMark: 100 },
    { subject: 'Produtividade', score: weeklyReview.radarMetrics.productivity, fullMark: 100 },
    { subject: 'Saúde', score: weeklyReview.radarMetrics.health, fullMark: 100 },
  ];

  const handleAddVictory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVictoryInput.trim()) return;
    updateWeeklyReviewField('victories', [...weeklyReview.victories, newVictoryInput.trim()]);
    setNewVictoryInput('');
  };

  const handleAddLearning = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLearningInput.trim()) return;
    updateWeeklyReviewField('learnings', [...weeklyReview.learnings, newLearningInput.trim()]);
    setNewLearningInput('');
  };

  const handleAddAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAdjustmentInput.trim()) return;
    updateWeeklyReviewField('adjustmentsNextWeek', [...weeklyReview.adjustmentsNextWeek, newAdjustmentInput.trim()]);
    setNewAdjustmentInput('');
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <CalendarCheck className="w-4 h-4" /> Balanço do Ciclo Semanal
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Revisão Semanal • Semana {weeklyReview.weekNumber}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              "Ajuste as velas com base nos fatos da semana para manter o rumo em direção à meta de 90 dias."
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              weeklyReview.status === 'concluida'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
            }`}>
              {weeklyReview.status === 'concluida' ? '✓ Revisão Concluída' : '🟡 Em Andamento'}
            </span>
            {weeklyReview.status !== 'concluida' && (
              <button
                onClick={saveWeeklyReview}
                className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-sm transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>Concluir Revisão</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. RADAR DE DESEMPENHO (5 Áreas: Foco, Disciplina, Aprendizado, Produtividade, Saúde) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
            <Sparkles className="w-4 h-4" /> Diagnóstico de Performance
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">
            Radar Pentagonal de Desempenho
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            Análise holística da execução semanal nos 5 pilares fundamentais para garantir progresso equilibrado e sustentável.
          </p>

          {/* Metric Sliders Adjustment */}
          <div className="space-y-2 max-w-md">
            {Object.entries(weeklyReview.radarMetrics).map(([key, val]) => {
              const labelMap: { [k: string]: string } = {
                focus: 'Foco',
                discipline: 'Disciplina',
                learning: 'Aprendizado',
                productivity: 'Produtividade',
                health: 'Saúde'
              };
              return (
                <div key={key} className="flex items-center justify-between text-xs font-bold text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="capitalize">{labelMap[key] || key}</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={val}
                      onChange={e => {
                        updateWeeklyReviewField('radarMetrics', {
                          ...weeklyReview.radarMetrics,
                          [key]: Number(e.target.value)
                        });
                      }}
                      className="w-24 accent-slate-900 cursor-pointer"
                    />
                    <span className="w-8 text-right font-extrabold text-orange-600">{val}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Radar Chart Component */}
        <div className="h-64 sm:h-72 w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#0f172a', fontSize: 12, fontWeight: 'bold' }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" />
              <Radar name="Performance" dataKey="score" stroke="#f97316" fill="#f97316" fillOpacity={0.4} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 3. VITÓRIAS & APRENDIZADOS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Victories Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-bold text-slate-900">Vitórias e Conquistas da Semana</h3>
          </div>

          <div className="space-y-2">
            {weeklyReview.victories.map((v, i) => (
              <div key={i} className="p-3 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl text-xs font-semibold text-emerald-950 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{v}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddVictory} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newVictoryInput}
              onChange={e => setNewVictoryInput(e.target.value)}
              placeholder="Registrar nova vitória..."
              className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button type="submit" className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Learnings Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-bold text-slate-900">Aprendizados Principais</h3>
          </div>

          <div className="space-y-2">
            {weeklyReview.learnings.map((l, i) => (
              <div key={i} className="p-3 bg-blue-50/70 border border-blue-200/80 rounded-2xl text-xs font-semibold text-blue-950 flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                <span>{l}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddLearning} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newLearningInput}
              onChange={e => setNewLearningInput(e.target.value)}
              placeholder="Registrar novo aprendizado..."
              className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button type="submit" className="px-3 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold">
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* 4. DESAFIOS, PADRÕES OBSERVADOS & PONTOS FRACOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Challenges */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h4 className="font-bold text-sm">Desafios Enfrentados</h4>
          </div>
          <div className="space-y-2">
            {weeklyReview.challenges.map((c, idx) => (
              <div key={idx} className="p-2.5 bg-red-50/60 border border-red-200/80 text-xs text-red-900 rounded-xl font-medium">
                {c}
              </div>
            ))}
          </div>
        </div>

        {/* Observed Patterns */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <h4 className="font-bold text-sm">Padrões Observados</h4>
          </div>
          <div className="space-y-2">
            {weeklyReview.observedPatterns.map((p, idx) => (
              <div key={idx} className="p-2.5 bg-purple-50/60 border border-purple-200/80 text-xs text-purple-900 rounded-xl font-medium">
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Weak Points */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-slate-900">
            <Target className="w-5 h-5 text-amber-500" />
            <h4 className="font-bold text-sm">Pontos Fracos a Corrigir</h4>
          </div>
          <div className="space-y-2">
            {weeklyReview.weakPoints.map((w, idx) => (
              <div key={idx} className="p-2.5 bg-amber-50/60 border border-amber-200/80 text-xs text-amber-900 rounded-xl font-medium">
                {w}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. AJUSTES PARA A PRÓXIMA SEMANA & PRÓXIMAS METAS */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md border border-slate-800 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">
          <Compass className="w-4 h-4" /> Plano de Ação para a Próxima Semana
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block">Ajustes Práticos de Rotina:</span>
            {weeklyReview.adjustmentsNextWeek.map((adj, i) => (
              <div key={i} className="p-3 bg-slate-800/90 border border-slate-700/80 text-xs text-slate-200 rounded-2xl font-medium">
                ⚡ {adj}
              </div>
            ))}
            <form onSubmit={handleAddAdjustment} className="flex gap-2 pt-1">
              <input
                type="text"
                value={newAdjustmentInput}
                onChange={e => setNewAdjustmentInput(e.target.value)}
                placeholder="Adicionar ajuste para semana que vem..."
                className="flex-1 text-xs p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button type="submit" className="px-3 py-2 bg-orange-500 text-white rounded-xl text-xs font-bold">
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-300 block">Metas da Próxima Semana:</span>
            {weeklyReview.nextGoals.map((g, i) => (
              <div key={i} className="p-3 bg-slate-800/90 border border-slate-700/80 text-xs text-slate-200 rounded-2xl font-medium">
                🎯 {g}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
