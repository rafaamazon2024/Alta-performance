import React, { useState } from 'react';
import { usePwaInstall } from '../../hooks/usePwaInstall';
import { WifiOff, Download, CheckCircle2, Sparkles, X, Smartphone, Info } from 'lucide-react';

export const PwaStatusBanner: React.FC = () => {
  const { isOnline, isInstallable, isInstalled, promptInstall } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);

  const handleInstallClick = async () => {
    if (isInstallable) {
      const accepted = await promptInstall();
      if (accepted) {
        setInstallSuccess(true);
      }
    } else {
      setShowIosGuide(true);
    }
  };

  return (
    <>
      {/* Offline Alert Banner */}
      {!isOnline && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-between shadow-md transition-all animate-fade-in z-40 sticky top-0">
          <div className="flex items-center gap-2 max-w-5xl mx-auto w-full">
            <WifiOff className="w-4 h-4 text-slate-950 shrink-0" />
            <span className="truncate sm:overflow-visible">
              <strong>Modo Offline Ativo:</strong> Seus estudos, hábitos, respostas e anotações estão salvos e 100% disponíveis no dispositivo.
            </span>
          </div>
        </div>
      )}

      {/* Install PWA Prompt Banner (If installable and not dismissed and not yet installed) */}
      {!isInstalled && isInstallable && !dismissed && (
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 text-white border-b border-orange-500/30 px-3 sm:px-6 py-2.5 shadow-lg flex items-center justify-between gap-3 text-xs z-30">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-white block sm:inline mr-1.5">
                Instalar Alta Performance no Dispositivo
              </span>
              <span className="text-slate-300 text-[11px] hidden md:inline">
                Acesse como aplicativo direto da tela inicial, com inicialização instantânea e suporte offline.
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleInstallClick}
              className="px-3 py-1.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              {installSuccess ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  <span>Instalado!</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Instalar App</span>
                </>
              )}
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="p-1 text-slate-400 hover:text-white rounded-md transition-colors"
              title="Fechar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* iOS Installation Instructions Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4 text-slate-900 dark:text-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Smartphone className="w-4 h-4 text-orange-500" />
                Como instalar no iPhone / iPad / Safari
              </div>
              <button onClick={() => setShowIosGuide(false)} className="p-1 text-slate-400 hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <p>Para usar o app offline no seu iPhone ou Safari:</p>
              <ol className="list-decimal list-inside space-y-2 pl-1 font-medium text-slate-700 dark:text-slate-200">
                <li>Toque no botão <strong>Compartilhar</strong> (ícone do quadrado com a seta para cima na barra do Safari).</li>
                <li>Role a lista para baixo e selecione <strong>"Adicionar à Tela de Início"</strong>.</li>
                <li>Confirme o nome e toque em <strong>"Adicionar"</strong> no canto superior direito.</li>
              </ol>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                O aplicativo ficará disponível diretamente na tela de início do seu aparelho e funcionará mesmo sem conexão com a internet.
              </p>
            </div>

            <button
              onClick={() => setShowIosGuide(false)}
              className="w-full py-2 bg-slate-900 dark:bg-orange-500 text-white rounded-xl font-bold text-xs hover:bg-slate-800 dark:hover:bg-orange-600 transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
