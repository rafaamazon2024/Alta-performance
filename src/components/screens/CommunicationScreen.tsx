import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Mic,
  Play,
  Pause,
  RotateCcw,
  Square,
  CheckCircle2,
  Sliders,
  Sparkles,
  Volume2,
  MessageSquare,
  Award,
  ArrowRight,
  RefreshCw,
  Trash2,
  AlertTriangle,
  Check
} from 'lucide-react';

export type RecordingStatus =
  | 'idle'
  | 'requesting_permission'
  | 'recording'
  | 'recorded'
  | 'error'
  | 'blocked'
  | 'unsupported';

export interface AttemptRecording {
  status: RecordingStatus;
  audioUrl: string | null;
  audioBlob: Blob | null;
  durationSeconds: number;
  errorMessage: string | null;
}

export const CommunicationScreen: React.FC = () => {
  const { communicationSession, updateCommunicationField, updateSelfEval, setActiveTab } = useApp();

  const [activeTabSub, setActiveTabSub] = useState<'roteiro' | 'tentativa1' | 'autoavaliacao' | 'tentativaFinal'>('roteiro');
  const [attemptTarget, setAttemptTarget] = useState<'tentativa1' | 'tentativaFinal'>('tentativa1');

  // Independent recording states for Tentativa 1 and Tentativa Final
  const [attempt1Rec, setAttempt1Rec] = useState<AttemptRecording>({
    status: 'idle',
    audioUrl: null,
    audioBlob: null,
    durationSeconds: 0,
    errorMessage: null,
  });

  const [attemptFinalRec, setAttemptFinalRec] = useState<AttemptRecording>({
    status: 'idle',
    audioUrl: null,
    audioBlob: null,
    durationSeconds: 0,
    errorMessage: null,
  });

  // Media references
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const timerIntervalRef = useRef<any>(null);
  const urlsRef = useRef<Set<string>>(new Set());

  // Cleanup stream tracks and timers
  const stopTracks = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopTracks();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      urlsRef.current.forEach(url => URL.revokeObjectURL(url));
      urlsRef.current.clear();
    };
  }, []);

  // Format seconds to MM:SS
  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Start Real Audio Recording
  const startRecording = async (target: 'tentativa1' | 'tentativaFinal') => {
    const isSupported = typeof window !== 'undefined' &&
      !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

    if (!isSupported) {
      const errorState: AttemptRecording = {
        status: 'unsupported',
        audioUrl: null,
        audioBlob: null,
        durationSeconds: 0,
        errorMessage: 'Seu navegador não suporta gravação de áudio em tempo real (MediaRecorder/getUserMedia).'
      };
      if (target === 'tentativa1') setAttempt1Rec(errorState);
      else setAttemptFinalRec(errorState);
      return;
    }

    stopTracks();
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

    setAttemptTarget(target);

    // Revoke previous URL if re-recording this target
    const currentRec = target === 'tentativa1' ? attempt1Rec : attemptFinalRec;
    if (currentRec.audioUrl) {
      URL.revokeObjectURL(currentRec.audioUrl);
      urlsRef.current.delete(currentRec.audioUrl);
    }

    const setRecState = (updater: (prev: AttemptRecording) => AttemptRecording) => {
      if (target === 'tentativa1') setAttempt1Rec(updater);
      else setAttemptFinalRec(updater);
    };

    setRecState(prev => ({
      ...prev,
      status: 'requesting_permission',
      errorMessage: null,
      durationSeconds: 0,
      audioUrl: null,
      audioBlob: null
    }));

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Remove any error message immediately upon success
      setRecState(prev => ({
        ...prev,
        errorMessage: null
      }));

      let mimeType = '';
      if (MediaRecorder.isTypeSupported('audio/webm')) mimeType = 'audio/webm';
      else if (MediaRecorder.isTypeSupported('audio/mp4')) mimeType = 'audio/mp4';
      else if (MediaRecorder.isTypeSupported('audio/ogg')) mimeType = 'audio/ogg';

      const options = mimeType ? { mimeType } : undefined;
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onerror = (event: any) => {
        console.error('MediaRecorder error:', event);
        stopTracks();
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
        setRecState(prev => ({
          ...prev,
          status: 'error',
          errorMessage: 'A gravação foi interrompida devido a um erro no gravador de áudio.'
        }));
      };

      mediaRecorder.onstop = () => {
        stopTracks();
        if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

        const blob = new Blob(audioChunksRef.current, { type: mimeType || 'audio/webm' });
        if (blob.size === 0) {
          setRecState(prev => ({
            ...prev,
            status: 'error',
            errorMessage: 'Nenhum áudio foi capturado. Verifique o microfone e tente novamente.'
          }));
          return;
        }

        const url = URL.createObjectURL(blob);
        urlsRef.current.add(url);

        setRecState(prev => {
          updateCommunicationField('recordedDurationSeconds', prev.durationSeconds);
          return {
            ...prev,
            status: 'recorded',
            audioUrl: url,
            audioBlob: blob,
            errorMessage: null
          };
        });
      };

      mediaRecorder.start(200);

      setRecState(prev => ({
        ...prev,
        status: 'recording',
        durationSeconds: 0,
        errorMessage: null
      }));

      timerIntervalRef.current = setInterval(() => {
        setRecState(prev => ({
          ...prev,
          durationSeconds: prev.durationSeconds + 1
        }));
      }, 1000);

    } catch (err: any) {
      stopTracks();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);

      const errName = err?.name || 'Error';
      const errMessage = err?.message || 'Unknown error';
      console.error(errName, errMessage, err);

      let errorMsg = `Erro ao acessar o microfone (${errName}): ${errMessage}`;
      let status: RecordingStatus = 'error';

      const inIframe = typeof window !== 'undefined' && window.self !== window.top;

      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        status = 'blocked';
        if (inIframe) {
          errorMsg = 'O ambiente de pré-visualização pode bloquear o microfone. Abra o aplicativo publicado em uma nova guia.';
        } else {
          errorMsg = 'Permissão de microfone negada. Libere o acesso ao microfone no seu navegador para gravar.';
        }
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        status = 'error';
        errorMsg = 'Nenhum dispositivo de microfone foi encontrado no sistema.';
      } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
        status = 'error';
        errorMsg = 'O microfone está em uso por outro aplicativo ou indisponível.';
      } else if (errName === 'SecurityError') {
        status = 'error';
        errorMsg = 'Acesso ao microfone bloqueado por política de segurança (contexto não seguro ou restrição do navegador).';
      }

      setRecState(prev => ({
        ...prev,
        status,
        errorMessage: errorMsg
      }));
    }
  };

  // Stop Active Recording
  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      stopTracks();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }
  };

  // Delete Recording & Revoke URL
  const deleteRecording = (target: 'tentativa1' | 'tentativaFinal') => {
    const currentRec = target === 'tentativa1' ? attempt1Rec : attemptFinalRec;
    if (currentRec.audioUrl) {
      URL.revokeObjectURL(currentRec.audioUrl);
      urlsRef.current.delete(currentRec.audioUrl);
    }

    const resetState: AttemptRecording = {
      status: 'idle',
      audioUrl: null,
      audioBlob: null,
      durationSeconds: 0,
      errorMessage: null,
    };

    if (target === 'tentativa1') setAttempt1Rec(resetState);
    else setAttemptFinalRec(resetState);
  };

  // Active recording object for top section
  const activeRec = attemptTarget === 'tentativa1' ? attempt1Rec : attemptFinalRec;
  const isRecordingActive = activeRec.status === 'recording';
  const isRequestingPermission = activeRec.status === 'requesting_permission';
  const isAnyRecordingActive = attempt1Rec.status === 'recording' || attemptFinalRec.status === 'recording' || attempt1Rec.status === 'requesting_permission' || attemptFinalRec.status === 'requesting_permission';

  // Helper renderer for attempt recording cards inside tabs
  const renderRecordingCard = (target: 'tentativa1' | 'tentativaFinal', title: string) => {
    const rec = target === 'tentativa1' ? attempt1Rec : attemptFinalRec;
    const isCurrentActive = attemptTarget === target && (rec.status === 'recording' || rec.status === 'requesting_permission');

    return (
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              <Mic className="w-4 h-4 text-orange-500" /> {title}
            </span>
            {rec.status === 'recorded' && (
              <span className="text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <Check className="w-3 h-3" /> Áudio Pronto
              </span>
            )}
            {rec.status === 'recording' && (
              <span className="text-[10px] font-bold bg-red-100 dark:bg-red-950/80 text-red-600 dark:text-red-400 px-2.5 py-0.5 rounded-full animate-pulse flex items-center gap-1">
                🔴 Gravando ({formatTime(rec.durationSeconds)})
              </span>
            )}
            {rec.status === 'requesting_permission' && (
              <span className="text-[10px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                Solicitando Microfone...
              </span>
            )}
            {rec.status === 'idle' && (
              <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Aguardando gravação
              </span>
            )}
          </div>

          {rec.status === 'recorded' && (
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
              Duração: {formatTime(rec.durationSeconds)}
            </span>
          )}
        </div>

        {/* Error / Blocked / Unsupported Alert */}
        {rec.errorMessage && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
            <div className="flex-1">
              <p className="font-semibold">{rec.errorMessage}</p>
              {rec.status === 'blocked' && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">
                  Ative o microfone na barra de endereços do seu navegador e tente novamente.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Audio Player when recorded */}
        {rec.status === 'recorded' && rec.audioUrl && (
          <div className="space-y-1 pt-1">
            <audio
              src={rec.audioUrl}
              controls
              controlsList="nodownload"
              className="w-full rounded-xl focus:outline-none h-10"
            />
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {rec.status === 'recording' ? (
            <button
              onClick={stopRecording}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 animate-pulse cursor-pointer shadow-sm"
            >
              <Square className="w-4 h-4 fill-current" />
              <span>Finalizar Gravação ({formatTime(rec.durationSeconds)})</span>
            </button>
          ) : rec.status === 'requesting_permission' ? (
            <button
              disabled
              className="px-4 py-2 bg-amber-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 opacity-80 cursor-not-allowed"
            >
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Aguardando autorização do microfone...</span>
            </button>
          ) : (
            <button
              onClick={() => startRecording(target)}
              disabled={isAnyRecordingActive && !isCurrentActive}
              className={`px-4 py-2 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer shadow-sm ${
                rec.status === 'recorded'
                  ? 'bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              } ${isAnyRecordingActive && !isCurrentActive ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Mic className="w-4 h-4" />
              <span>{rec.status === 'recorded' ? 'Gravar Novamente' : 'Gravar Tentativa'}</span>
            </button>
          )}

          {rec.status === 'recorded' && (
            <button
              onClick={() => deleteRecording(target)}
              disabled={isAnyRecordingActive}
              className="px-3 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-red-100 dark:hover:bg-red-950/60 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Excluir gravação"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Excluir</span>
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER & OBJETIVO DO DIA */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 text-white p-6 rounded-3xl border border-slate-800 dark:border-slate-700/80 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
          <Mic className="w-4 h-4" /> Laboratório de Prática de Comunicação
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
          Objetivo da Síntese Falada Hoje
        </h2>

        <p className="text-slate-300 text-xs sm:text-sm bg-slate-800/80 dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-700/80 leading-relaxed">
          "{communicationSession.objective}"
        </p>

        {/* METRICS SUMMARY BADGES */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Clareza</span>
            <span className="text-lg font-black text-orange-400">{communicationSession.selfEvaluation.clarity}%</span>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Objetividade</span>
            <span className="text-lg font-black text-blue-400">{communicationSession.selfEvaluation.objectivity}%</span>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Confiança</span>
            <span className="text-lg font-black text-emerald-400">{communicationSession.selfEvaluation.confidence}%</span>
          </div>
        </div>
      </div>

      {/* 2. GRAVADOR DE ÁUDIO REAL E CRONÔMETRO */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm text-center relative overflow-hidden">
        <div className="max-w-md mx-auto space-y-4">
          
          {/* Target Selector Tabs for Main Recording Card */}
          <div className="flex items-center justify-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80">
            <button
              onClick={() => setAttemptTarget('tentativa1')}
              disabled={isAnyRecordingActive}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                attemptTarget === 'tentativa1'
                  ? 'bg-slate-900 dark:bg-orange-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              } ${isAnyRecordingActive ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              🎙️ Tentativa 1 {attempt1Rec.status === 'recorded' && '✓'}
            </button>
            <button
              onClick={() => setAttemptTarget('tentativaFinal')}
              disabled={isAnyRecordingActive}
              className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                attemptTarget === 'tentativaFinal'
                  ? 'bg-slate-900 dark:bg-orange-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              } ${isAnyRecordingActive ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              🎯 Tentativa Final {attemptFinalRec.status === 'recorded' && '✓'}
            </button>
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
            {isRecordingActive
              ? `🔴 Gravando Áudio Real (${attemptTarget === 'tentativa1' ? 'Tentativa 1' : 'Tentativa Final'})...`
              : isRequestingPermission
              ? "Solicitando acesso ao microfone..."
              : activeRec.status === 'recorded'
              ? `✓ Áudio da ${attemptTarget === 'tentativa1' ? 'Tentativa 1' : 'Tentativa Final'} Gravado`
              : `Gravador de Áudio — ${attemptTarget === 'tentativa1' ? 'Tentativa 1' : 'Tentativa Final'}`}
          </span>

          {/* Digital Timer Display */}
          <div className="text-5xl font-black text-slate-900 dark:text-slate-100 tracking-tight font-mono my-2">
            {formatTime(activeRec.durationSeconds)}
          </div>

          {/* Animated Wave Visualizer */}
          <div className="h-12 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl flex items-center justify-center gap-1.5 px-4 overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  isRecordingActive
                    ? 'bg-orange-500 animate-pulse'
                    : activeRec.status === 'recorded'
                    ? 'bg-emerald-500'
                    : 'bg-slate-300 dark:bg-slate-600'
                }`}
                style={{
                  height: isRecordingActive ? `${Math.floor(Math.random() * 32) + 8}px` : '12px',
                  animationDelay: `${(i % 5) * 150}ms`
                }}
              />
            ))}
          </div>

          {/* Error / Warning Alert */}
          {activeRec.errorMessage && (
            <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-2xl text-xs text-red-700 dark:text-red-300 flex items-start gap-2 text-left">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
              <div>
                <p className="font-semibold">{activeRec.errorMessage}</p>
                {activeRec.status === 'blocked' && (
                  <p className="text-[11px] text-red-600 dark:text-red-400 mt-1">
                    Para usar o gravador, permita o acesso ao microfone no navegador.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Player Display in Studio Card */}
          {activeRec.status === 'recorded' && activeRec.audioUrl && (
            <div className="p-3 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 rounded-2xl space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-800 dark:text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Áudio Gravado com Sucesso
                </span>
                <span>{formatTime(activeRec.durationSeconds)}</span>
              </div>
              <audio
                src={activeRec.audioUrl}
                controls
                controlsList="nodownload"
                className="w-full h-10 rounded-xl focus:outline-none"
              />
            </div>
          )}

          {/* Record & Timer Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {isRecordingActive ? (
              <button
                onClick={stopRecording}
                className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-sm transition-all flex items-center gap-2.5 shadow-md animate-pulse cursor-pointer"
              >
                <Square className="w-5 h-5 fill-current" />
                <span>Finalizar Gravação</span>
              </button>
            ) : isRequestingPermission ? (
              <button
                disabled
                className="px-6 py-3.5 bg-amber-500 text-white rounded-2xl font-bold text-sm flex items-center gap-2.5 shadow-md cursor-not-allowed opacity-90"
              >
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Solicitando microfone...</span>
              </button>
            ) : (
              <button
                onClick={() => startRecording(attemptTarget)}
                className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold text-sm transition-all flex items-center gap-2.5 shadow-md cursor-pointer"
              >
                <Mic className="w-5 h-5" />
                <span>
                  {activeRec.status === 'recorded'
                    ? `Gravar Novamente (${attemptTarget === 'tentativa1' ? 'Tentativa 1' : 'Tentativa Final'})`
                    : `Gravar ${attemptTarget === 'tentativa1' ? 'Tentativa 1' : 'Tentativa Final'}`}
                </span>
              </button>
            )}

            {activeRec.status === 'recorded' && !isRecordingActive && (
              <button
                onClick={() => deleteRecording(attemptTarget)}
                className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 font-bold transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                title="Excluir este áudio"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Os áudios são gravados localmente durante a sua sessão atual.
          </p>
        </div>
      </section>

      {/* 3. ESTRUTURA DA FALA (5 PASSOS OBRIGATÓRIOS) */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" /> Estrutura Padrão da Fala (5 Passos)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Siga esta ordem sequencial para uma síntese persuasiva e memorável</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {communicationSession.speechStructure.map(st => (
            <div
              key={st.step}
              className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 flex flex-col justify-between"
            >
              <div>
                <span className="w-6 h-6 rounded-lg bg-slate-900 dark:bg-slate-800 text-orange-400 font-bold text-xs flex items-center justify-center mb-2 border dark:border-slate-700">
                  {st.step}
                </span>
                <h4 className="font-bold text-xs text-slate-900 dark:text-slate-100">{st.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-tight">{st.description}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-200 dark:border-slate-700/80 text-[10px] text-slate-500 dark:text-slate-400 font-medium italic">
                "{st.scriptNotes}"
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WORKFLOW TABS (Roteiro, Tentativa 1, Autoavaliação, Tentativa Final) */}
      <section className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        {/* Sub-tab Switchers */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-1 gap-2">
          <button
            onClick={() => setActiveTabSub('roteiro')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeTabSub === 'roteiro'
                ? 'bg-slate-900 dark:bg-orange-500 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            1. Roteiro e Anotações
          </button>
          <button
            onClick={() => setActiveTabSub('tentativa1')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTabSub === 'tentativa1'
                ? 'bg-slate-900 dark:bg-orange-500 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>2. Tentativa 1 & Feedback</span>
            {attempt1Rec.status === 'recorded' && <Check className="w-3.5 h-3.5 text-emerald-400" />}
          </button>
          <button
            onClick={() => setActiveTabSub('autoavaliacao')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeTabSub === 'autoavaliacao'
                ? 'bg-slate-900 dark:bg-orange-500 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            3. Autoavaliação com Métricas
          </button>
          <button
            onClick={() => setActiveTabSub('tentativaFinal')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTabSub === 'tentativaFinal'
                ? 'bg-slate-900 dark:bg-orange-500 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>4. Correção & Tentativa Final</span>
            {attemptFinalRec.status === 'recorded' && <Check className="w-3.5 h-3.5 text-emerald-400" />}
          </button>
        </div>

        {/* TAB 1: ROTEIRO */}
        {activeTabSub === 'roteiro' && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Roteiro Guiado para Explicação em Voz Alta</h4>
            <div className="space-y-3">
              {communicationSession.speechStructure.map((st, i) => (
                <div key={st.step} className="p-3 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-2xl space-y-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    Etapa {st.step}: {st.title}
                  </span>
                  <input
                    type="text"
                    value={st.scriptNotes}
                    onChange={e => {
                      const newStruct = [...communicationSession.speechStructure];
                      newStruct[i].scriptNotes = e.target.value;
                      updateCommunicationField('speechStructure', newStruct);
                    }}
                    className="w-full text-xs p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-orange-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TENTATIVA 1 */}
        {activeTabSub === 'tentativa1' && (
          <div className="space-y-4 animate-fade-in">
            {renderRecordingCard('tentativa1', 'Gravação do Áudio Real — Tentativa 1')}

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                Observações da Primeira Tentativa em Voz Alta
              </h4>
              <textarea
                value={communicationSession.attempt1Notes}
                onChange={e => updateCommunicationField('attempt1Notes', e.target.value)}
                rows={4}
                className="w-full text-xs p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-orange-500"
                placeholder="Descreva como se sentiu na primeira tentativa, onde travou e o que fluiu bem..."
              />
            </div>
          </div>
        )}

        {/* TAB 3: AUTOAVALIAÇÃO */}
        {activeTabSub === 'autoavaliacao' && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Sliders de Autoavaliação do Desempenho</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">Ajuste os valores percebidos para registrar o progresso de hoje</p>
            </div>

            {/* Clarity Slider */}
            <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/80">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>Clareza da Mensagem</span>
                <span className="text-orange-600 dark:text-orange-400 font-extrabold text-sm">{communicationSession.selfEvaluation.clarity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.clarity}
                onChange={e => updateSelfEval('clarity', Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Capacidade de se fazer entender sem rodeios.</span>
            </div>

            {/* Objectivity Slider */}
            <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/80">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>Objetividade e Cadência</span>
                <span className="text-blue-600 dark:text-blue-400 font-extrabold text-sm">{communicationSession.selfEvaluation.objectivity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.objectivity}
                onChange={e => updateSelfEval('objectivity', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Eliminação de vícios de linguagem e enrolação.</span>
            </div>

            {/* Confidence Slider */}
            <div className="space-y-2 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/80">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>Confiança e Postura</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold text-sm">{communicationSession.selfEvaluation.confidence}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.confidence}
                onChange={e => updateSelfEval('confidence', Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400 block">Tom de voz firme, segurança e autoridade.</span>
            </div>
          </div>
        )}

        {/* TAB 4: CORREÇÃO & TENTATIVA FINAL */}
        {activeTabSub === 'tentativaFinal' && (
          <div className="space-y-4 animate-fade-in">
            {renderRecordingCard('tentativaFinal', 'Gravação do Áudio Real — Tentativa Final')}

            <div className="p-4 bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/40 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-orange-800 dark:text-orange-300 block">Pontos de Correção Aplicados:</span>
              <textarea
                value={communicationSession.corrections}
                onChange={e => updateCommunicationField('corrections', e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 rounded-xl border border-orange-200 dark:border-orange-800/60 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">Anotações da Tentativa Final Aprimorada:</span>
              <textarea
                value={communicationSession.finalAttemptNotes}
                onChange={e => updateCommunicationField('finalAttemptNotes', e.target.value)}
                rows={3}
                className="w-full text-xs p-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-orange-500"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setActiveTab('review')}
                className="px-4 py-2.5 bg-slate-900 dark:bg-orange-500 hover:bg-slate-800 dark:hover:bg-orange-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <span>Avançar para Memorização & Revisão</span>
                <ArrowRight className="w-4 h-4 text-orange-400 dark:text-white" />
              </button>
            </div>
          </div>
        )}

      </section>

    </div>
  );
};

