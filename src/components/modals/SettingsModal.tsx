import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Settings, Bell, Moon, Sun, Monitor, Database, Smartphone, Shield, Check } from 'lucide-react';

export const SettingsModal: React.FC = () => {
  const { isSettingsOpen, setIsSettingsOpen, theme, setTheme } = useApp();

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
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 animate-fade-in max-h-[85vh] overflow-y-auto text-slate-900 dark:text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
            <Settings className="w-4 h-4 text-orange-500" /> Configurações do App
          </div>
          <button
            onClick={() => setIsSettingsOpen(false)}
            className="p-1 rounded-full text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* Lembretes e Notificações */}
          <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80">
            <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm flex items-center gap-2">
              <Bell className="w-4 h-4 text-orange-500" /> Notificações & Ritual Diário
            </span>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-300 font-medium">Ativar Lembrete Matinal</span>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 ${notificationsEnabled ? 'bg-orange-500' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notificationsEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-700 dark:text-slate-300 font-medium">Horário do Ritual</span>
              <input
                type="time"
                value={dailyReminderTime}
                onChange={e => setDailyReminderTime(e.target.value)}
                className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Preferências de Interface */}
          <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80">
            <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-blue-600 dark:text-blue-400" /> Tema e Experiência
            </span>

            <div className="space-y-1.5">
              <span className="text-slate-700 dark:text-slate-300 font-medium block">Tema Visual</span>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 dark:bg-slate-800/90 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    theme === 'light'
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Claro</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Escuro</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('system')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    theme === 'system'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5 text-blue-500" />
                  <span>Sistema</span>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <span className="text-slate-700 dark:text-slate-300 font-medium">Sinais Sonoros e Feedback</span>
              <button
                onClick={() => setSoundEffects(!soundEffects)}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 ${soundEffects ? 'bg-slate-900 dark:bg-orange-500' : 'bg-slate-300 dark:bg-slate-600'}`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${soundEffects ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* PWA e Modo Offline */}
          <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-orange-500" /> Modo Offline & PWA
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Ativo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              O aplicativo foi compilado com Service Worker e Web App Manifest. Todas as anotações, hábitos, exercícios dos 7 dias e fichas de memorização funcionam mesmo sem internet.
            </p>
          </div>

          {/* Dados, Armazenamento Local e Backup */}
          <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700/80">
            <span className="font-bold text-slate-900 dark:text-slate-100 block text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Armazenamento & Backup
            </span>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Seus dados de estudo e progresso estão salvos de forma segura no navegador. Você pode baixar uma cópia de segurança a qualquer momento.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  const dataToExport: Record<string, string | null> = {};
                  for (let i = 0; i < localStorage.length; i++) {
                    const key = localStorage.key(i);
                    if (key) {
                      dataToExport[key] = localStorage.getItem(key);
                    }
                  }
                  const blob = new Blob([JSON.stringify(dataToExport, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `alta-performance-backup-${new Date().toISOString().slice(0, 10)}.json`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                } catch (e) {
                  console.error('Erro ao exportar backup:', e);
                }
              }}
              className="w-full py-2 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
            >
              <Database className="w-3.5 h-3.5 text-emerald-500" />
              <span>Baixar Backup dos Meus Dados (.json)</span>
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">Versão 1.0.0 (MVP)</span>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 bg-slate-900 dark:bg-orange-500 text-white rounded-xl text-xs font-bold hover:bg-slate-800 dark:hover:bg-orange-600 flex items-center gap-1.5 transition-colors"
          >
            {isSaved ? (
              <>
                <Check className="w-4 h-4 text-emerald-400 dark:text-white" />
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
