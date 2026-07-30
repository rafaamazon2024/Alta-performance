import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Settings, Bell, Moon, Database, Smartphone, Shield, Check } from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const { isSettingsOpen, setIsSettingsOpen } = useApp();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [dailyReminderTime, setDailyReminderTime] = useState('07:00');
  const [soundEffects, setSoundEffects] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  if (!isSettingsOpen) return null;

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      setIsSettingsOpen(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-200 shadow-2xl space-y-5 animate-fade-in max-h-[85vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900">
            <Settings className="w-4 h-4 text-orange-500" /> Configurações do App
          </div>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-1 rounded-full text-slate-400 hover:text-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* Lembretes e Notificações */}
          <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="font-bold text-slate-900 block text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-orange-500" /> Notificações & Ritual Diário
            </span>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 font-medium">Ativar Lembrete Matinal</span>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 ${notificationsEnabled ? 'bg-orange-500' : 'bg-slate-300'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notificationsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 font-medium">Horário do Ritual</span>
              <input
                type="time"
                value={dailyReminderTime}
                onChange={e => setDailyReminderTime(e.target.value)}
                className="p-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
              />
            </div>
          </div>

          {/* Preferências de Interface */}
          <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="font-bold text-slate-900 block text-sm flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-blue-600" /> Tema e Experiência
            </span>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 font-medium">Tema Visual</span>
              <span className="font-bold text-slate-900 bg-white border border-slate-200 px-3 py-1 rounded-lg">
                Claro Minimalista
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 font-medium">Sinais Sonoros e Feedback</span>
              <button
                onClick={() => setSoundEffects(!soundEffects)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 ${soundEffects ? 'bg-slate-900' : 'bg-slate-300'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${soundEffects ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* Dados e Supabase Prep */}
          <div className="space-y-2 p-4 bg-slate-50 rounded-2xl border border-slate-200">
            <span className="font-bold text-slate-900 block text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-600" /> Sincronização & Dados
            </span>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Os dados fictícios estão armazenados no contexto local. A estrutura de schemas está pronta para integração futura com banco de dados Supabase / Firestore.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400">Versão 1.0.0 (MVP)</span>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 flex items-center gap-1.5"
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Salvo!</span>
              </>
            ) : (
              <span>Salvar Preferências</span>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
