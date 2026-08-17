import React from 'react';
import { useRadio } from '../../context/RadioContext';
import { Play, Pause, Volume2, VolumeX, Radio, Maximize2, SkipForward, SkipBack, Loader2, Plus, Sparkles } from 'lucide-react';

export const FloatingRadioBar: React.FC = () => {
  const {
    currentStation,
    isPlaying,
    isLoading,
    volume,
    isMuted,
    isMinimized,
    setIsMinimized,
    setIsModalOpen,
    togglePlay,
    setVolume,
    toggleMute,
    nextStation,
    prevStation,
    audioError
  } = useRadio();

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          onClick={() => setIsMinimized(false)}
          className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl shadow-xl transition-all border cursor-pointer ${
            isPlaying
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white border-amber-400/50 animate-pulse-subtle'
              : 'bg-slate-900/95 dark:bg-slate-900/95 text-slate-200 border-slate-700/80 hover:border-amber-500'
          }`}
          title="Abrir Rádio de Foco"
        >
          <div className="relative flex items-center justify-center">
            <Radio className={`w-4 h-4 ${isPlaying ? 'text-amber-200 animate-bounce' : 'text-amber-500'}`} />
            {isPlaying && (
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            )}
          </div>
          <div className="text-left hidden sm:block max-w-[130px]">
            <span className="text-[10px] font-bold uppercase tracking-wider block text-amber-300 leading-tight">
              {isPlaying ? 'Tocando Rádio' : 'Rádio Foco'}
            </span>
            <span className="text-xs font-semibold truncate block text-white">
              {currentStation.name}
            </span>
          </div>
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3 ml-1">
              <span className="w-0.5 h-full bg-amber-200 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-0.5 h-full bg-amber-200 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-0.5 h-full bg-amber-200 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 w-full max-w-sm sm:max-w-md px-3 sm:px-0">
      <div className="bg-slate-900/95 backdrop-blur-md text-white rounded-2xl p-3.5 shadow-2xl border border-amber-500/40 space-y-2.5 transition-all">
        {/* Top Info & Controls Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shrink-0 shadow-sm relative">
              <Radio className="w-5 h-5" />
              {isPlaying && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-900" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-2 py-0.5 rounded-full border border-amber-500/30">
                  {currentStation.genre}
                </span>
                {currentStation.isCustom && (
                  <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded-full">
                    Sua Música
                  </span>
                )}
              </div>
              <h4 className="text-xs sm:text-sm font-bold text-white truncate leading-tight mt-0.5">
                {currentStation.name}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
              title="Ver todas as Rádios & Adicionar Músicas"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsMinimized(true)}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer text-xs font-bold"
              title="Minimizar Rádio"
            >
              —
            </button>
          </div>
        </div>

        {/* Audio Error Banner */}
        {audioError && (
          <div className="p-2 bg-red-950/80 border border-red-500/40 rounded-xl text-[11px] text-red-200">
            {audioError}
          </div>
        )}

        {/* Player Controls Bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              onClick={prevStation}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Estação Anterior"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              disabled={isLoading}
              className="w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold flex items-center justify-center transition-all shadow-md cursor-pointer disabled:opacity-50"
              title={isPlaying ? 'Pausar' : 'Tocar'}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5 fill-slate-950" />
              ) : (
                <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
              )}
            </button>

            <button
              onClick={nextStation}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Próxima Estação"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Equalizer Visualizer */}
          {isPlaying ? (
            <div className="flex items-end gap-1 h-5 px-2">
              <span className="w-1 h-full bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: '0.4s' }} />
              <span className="w-1 h-full bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: '0.7s' }} />
              <span className="w-1 h-full bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: '0.5s' }} />
              <span className="w-1 h-full bg-amber-400 rounded-full animate-pulse" style={{ animationDuration: '0.9s' }} />
            </div>
          ) : (
            <span className="text-[11px] text-slate-400 font-medium">Pausado</span>
          )}

          {/* Volume Control */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleMute}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              title={isMuted ? 'Desmutar' : 'Mutar'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-red-400" />
              ) : (
                <Volume2 className="w-4 h-4 text-slate-300" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 accent-amber-500 bg-slate-700 h-1.5 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Quick Add / Select Custom Songs Button */}
        <div className="pt-1 border-t border-slate-800/80 flex items-center justify-between text-xs">
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-[11px] font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Adicionar Minha Música / Estação
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-[11px] font-medium text-slate-400 hover:text-slate-200 cursor-pointer"
          >
            Ver todas as rádios &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};
