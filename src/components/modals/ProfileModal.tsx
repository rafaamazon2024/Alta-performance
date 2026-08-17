import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Flame, Award, Clock, BookOpen, Target, Sparkles, User, ShieldCheck, LogOut } from 'lucide-react';

export const ProfileModal: React.FC = () => {
  const { user, isProfileOpen, setIsProfileOpen, goal90Days, logout } = useApp();

  if (!isProfileOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-lg border border-slate-200 shadow-2xl space-y-5 animate-fade-in max-h-[85vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <User className="w-4 h-4" /> Perfil de Performance
          </div>
          <button
            onClick={() => setIsProfileOpen(false)}
            className="p-1 rounded-full text-slate-400 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Card Header */}
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white">
          <img
            src={user.avatarUrl}
            alt={user.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-orange-500"
          />
          <div>
            <h3 className="text-lg font-bold text-white">{user.name}</h3>
            <p className="text-xs text-orange-400 font-semibold">{user.role}</p>
            <div className="flex items-center gap-1.5 mt-2 text-[11px] font-bold bg-slate-800 border border-slate-700 px-2.5 py-0.5 rounded-full inline-flex text-slate-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Atleta da Mente • Nível 4
            </div>
          </div>
        </div>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
            <span className="text-base font-black text-slate-900 block">{user.currentStreak} dias</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Streak Atual</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <Clock className="w-5 h-5 text-blue-600 mx-auto mb-1" />
            <span className="text-base font-black text-slate-900 block">{user.totalHoursStudied}h</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Horas de Estudo</span>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <Award className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
            <span className="text-base font-black text-slate-900 block">{user.bestStreak} dias</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">Recorde Streak</span>
          </div>
        </div>

        {/* Current Active Goal */}
        <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-orange-700 block">
            Meta Ativa de 90 Dias
          </span>
          <h4 className="text-sm font-bold text-slate-900">"{goal90Days.title}"</h4>
          <p className="text-xs text-slate-600 font-medium">
            Prazo final: {goal90Days.targetDate} ({goal90Days.progressPercentage}% concluído)
          </p>
        </div>

        {/* Badges / Conquistas */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Conquistas Desbloqueadas:
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-slate-800 flex items-center gap-2">
              <span>🔥 {user.currentStreak} Dias Consecutivos</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-slate-800 flex items-center gap-2">
              <span>🎙️ 10 Sínteses em Voz Alta</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-slate-800 flex items-center gap-2">
              <span>🧠 Retenção Acima de 80%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 font-semibold text-slate-800 flex items-center gap-2">
              <span>🤝 1º Contrato Fechado</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/80 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span>Sair / Fechar App</span>
          </button>

          <button
            onClick={() => setIsProfileOpen(false)}
            className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
          >
            Fechar Perfil
          </button>
        </div>
      </div>
    </div>
  );
};
