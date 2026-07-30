import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  Dumbbell,
  HeartPulse,
  Droplet,
  Moon,
  Smile,
  Zap,
  Scale,
  CheckCircle2,
  Circle,
  Plus,
  Flame,
  Utensils
} from 'lucide-react';

export const HealthScreen: React.FC = () => {
  const { healthMetrics, addWater, toggleWorkout, toggleCardio } = useApp();

  const waterPercentage = Math.min(100, Math.round((healthMetrics.waterIntakeMl / healthMetrics.targetWaterMl) * 100));

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <Activity className="w-4 h-4" /> Biologia e Energia Vital
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Saúde & Alta Performance
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              "Sua mente só atinge clareza máxima quando seu corpo opera em equilíbrio fisiológico."
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Energia Vital</span>
              <span className="text-xl font-black text-orange-400">{healthMetrics.energyLevel}/10 ⚡</span>
            </div>
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Humor Hoje</span>
              <span className="text-xl font-black text-emerald-400">{healthMetrics.mood}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. WORKOUT & CARDIO TODAY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Workout Card */}
        <div className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
          healthMetrics.workoutToday.completed
            ? 'bg-emerald-50/60 border-emerald-200 text-slate-900 shadow-2xs'
            : 'bg-white border-slate-200/80 shadow-sm'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-2xl bg-slate-900 text-orange-400">
                <Dumbbell className="w-6 h-6" />
              </div>
              <button
                onClick={toggleWorkout}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                {healthMetrics.workoutToday.completed ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 fill-emerald-100" />
                ) : (
                  <Circle className="w-7 h-7 text-slate-300" />
                )}
              </button>
            </div>

            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Treino de Força ({healthMetrics.workoutToday.durationMinutes} min)
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {healthMetrics.workoutToday.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Foco em estímulo tensional e hipertrofia com carga progressiva.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold">
            <span className={healthMetrics.workoutToday.completed ? 'text-emerald-700' : 'text-slate-500'}>
              {healthMetrics.workoutToday.completed ? '✓ Treino Concluído' : 'Pendente para hoje'}
            </span>
            <button
              onClick={toggleWorkout}
              className="text-slate-900 hover:text-orange-600 transition-colors"
            >
              {healthMetrics.workoutToday.completed ? 'Desfazer' : 'Marcar como Concluído'}
            </button>
          </div>
        </div>

        {/* Cardio Card */}
        <div className={`p-6 rounded-3xl border transition-all flex flex-col justify-between ${
          healthMetrics.cardioToday.completed
            ? 'bg-emerald-50/60 border-emerald-200 text-slate-900 shadow-2xs'
            : 'bg-white border-slate-200/80 shadow-sm'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="p-3 rounded-2xl bg-slate-900 text-blue-400">
                <HeartPulse className="w-6 h-6" />
              </div>
              <button
                onClick={toggleCardio}
                className="p-1 text-slate-400 hover:text-slate-700"
              >
                {healthMetrics.cardioToday.completed ? (
                  <CheckCircle2 className="w-7 h-7 text-emerald-600 fill-emerald-100" />
                ) : (
                  <Circle className="w-7 h-7 text-slate-300" />
                )}
              </button>
            </div>

            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Aeróbico ({healthMetrics.cardioToday.durationMinutes} min)
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {healthMetrics.cardioToday.title}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Zona de frequência cardíaca para otimização mitocondrial.
            </p>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold">
            <span className={healthMetrics.cardioToday.completed ? 'text-emerald-700' : 'text-slate-500'}>
              {healthMetrics.cardioToday.completed ? '✓ Cardio Concluído' : 'Pendente para hoje'}
            </span>
            <button
              onClick={toggleCardio}
              className="text-slate-900 hover:text-orange-600 transition-colors"
            >
              {healthMetrics.cardioToday.completed ? 'Desfazer' : 'Marcar como Concluído'}
            </button>
          </div>
        </div>

      </div>

      {/* 3. WATER INTAKE TRACKER (Interactive Glass Logger) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <Droplet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Hidratação do Dia</h3>
              <p className="text-xs text-slate-500">
                {healthMetrics.waterIntakeMl} mL / {healthMetrics.targetWaterMl} mL Meta
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => addWater(250)}
              className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold rounded-xl text-xs flex items-center gap-1 border border-blue-200"
            >
              <Plus className="w-4 h-4" /> +250 mL
            </button>
            <button
              onClick={() => addWater(500)}
              className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> +500 mL
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div
              className="bg-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${waterPercentage}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-bold text-slate-400">
            <span>0 L</span>
            <span className="text-blue-600">{waterPercentage}% Atingido</span>
            <span>3.0 L</span>
          </div>
        </div>
      </section>

      {/* 4. SLEEP, WEIGHT & NUTRITION GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sleep Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Moon className="w-5 h-5 text-indigo-600" />
            <h4 className="font-bold text-slate-900 text-sm">Sono & Repouso</h4>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {healthMetrics.sleepHours} Horas
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Qualidade: <span className="text-emerald-600 font-bold">{healthMetrics.sleepQuality}</span>
          </p>
          <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-xl text-[11px] text-indigo-900 font-medium">
            🌙 Estágios REM e sono profundo otimizados sem despertares.
          </div>
        </div>

        {/* Weight & Body Scale Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-slate-900" />
            <h4 className="font-bold text-slate-900 text-sm">Composição Corporal</h4>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {healthMetrics.weightKg} kg
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Meta: <span className="font-bold text-slate-800">{healthMetrics.targetWeightKg} kg</span> (-2.5 kg restante)
          </p>
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-700 font-medium">
            ⚖️ Percentual de gordura estimado em 14.2%.
          </div>
        </div>

        {/* Nutrition Summary Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <Utensils className="w-5 h-5 text-orange-500" />
            <h4 className="font-bold text-slate-900 text-sm">Alimentação Diária</h4>
          </div>
          <div className="text-2xl font-black text-slate-900">
            {healthMetrics.nutritionSummary.calories} kcal
          </div>
          <div className="grid grid-cols-3 gap-1 text-[11px] text-center pt-1">
            <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
              <span className="block font-bold text-slate-900">{healthMetrics.nutritionSummary.proteinGrams}g</span>
              <span className="text-slate-400">Proteína</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
              <span className="block font-bold text-slate-900">{healthMetrics.nutritionSummary.carbsGrams}g</span>
              <span className="text-slate-400">Carbo</span>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
              <span className="block font-bold text-slate-900">{healthMetrics.nutritionSummary.fatGrams}g</span>
              <span className="text-slate-400">Gordura</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
