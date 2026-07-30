import React, { useState, useEffect } from 'react';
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
  RefreshCw
} from 'lucide-react';

export const CommunicationScreen: React.FC = () => {
  const { communicationSession, updateCommunicationField, updateSelfEval, setActiveTab } = useApp();

  const [isRecording, setIsRecording] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [activeTabSub, setActiveTabSub] = useState<'roteiro' | 'tentativa1' | 'autoavaliacao' | 'tentativaFinal'>('roteiro');

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setIsTimerRunning(true);
    } else {
      setIsRecording(false);
      setIsTimerRunning(false);
      updateCommunicationField('recordedDurationSeconds', timerSeconds);
    }
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setIsRecording(false);
    setTimerSeconds(0);
  };

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER & OBJETIVO DO DIA */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
          <Mic className="w-4 h-4" /> Laboratório de Prática de Comunicação
        </div>

        <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
          Objetivo da Síntese Falada Hoje
        </h2>

        <p className="text-slate-300 text-xs sm:text-sm bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 leading-relaxed">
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

      {/* 2. SIMULADOR VISUAL DE GRAVAÇÃO E CRONÔMETRO */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm text-center relative overflow-hidden">
        <div className="max-w-md mx-auto space-y-4">
          
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            {isRecording ? "🔴 Gravando Áudio da Explicação..." : "Ensaio e Cronômetro em Tempo Real"}
          </span>

          {/* Digital Timer Display */}
          <div className="text-5xl font-black text-slate-900 tracking-tight font-mono my-2">
            {formatTime(timerSeconds)}
          </div>

          {/* Simulated Audio Wave Visualizer */}
          <div className="h-12 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center gap-1.5 px-4 overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  isRecording
                    ? 'bg-orange-500 animate-pulse'
                    : 'bg-slate-300'
                }`}
                style={{
                  height: isRecording ? `${Math.floor(Math.random() * 32) + 8}px` : '12px',
                  animationDelay: `${(i % 5) * 150}ms`
                }}
              />
            ))}
          </div>

          {/* Record & Timer Controls */}
          <div className="flex items-center justify-center gap-4 pt-2">
            {/* Play/Pause */}
            <button
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
              title={isTimerRunning ? "Pausar Cronômetro" : "Iniciar Cronômetro"}
            >
              {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>

            {/* RECORD BUTTON */}
            <button
              onClick={toggleRecording}
              className={`px-6 py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center gap-2.5 shadow-md ${
                isRecording
                  ? 'bg-red-600 text-white animate-pulse'
                  : 'bg-orange-500 hover:bg-orange-600 text-white'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>{isRecording ? "Finalizar Gravação" : "Simular Gravação"}</span>
            </button>

            {/* Reset Timer */}
            <button
              onClick={resetTimer}
              className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
              title="Reiniciar Cronômetro"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {communicationSession.recordedDurationSeconds > 0 && (
            <p className="text-xs font-semibold text-emerald-600 bg-emerald-50 py-1.5 px-3 rounded-xl inline-block">
              ✓ Único áudio gravado: {formatTime(communicationSession.recordedDurationSeconds)}
            </p>
          )}
        </div>
      </section>

      {/* 3. ESTRUTURA DA FALA (5 PASSOS OBRIGATÓRIOS) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" /> Estrutura Padrão da Fala (5 Passos)
          </h3>
          <p className="text-xs text-slate-500">Siga esta ordem sequencial para uma síntese persuasiva e memorável</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {communicationSession.speechStructure.map(st => (
            <div
              key={st.step}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <span className="w-6 h-6 rounded-lg bg-slate-900 text-orange-400 font-bold text-xs flex items-center justify-center mb-2">
                  {st.step}
                </span>
                <h4 className="font-bold text-xs text-slate-900">{st.title}</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-tight">{st.description}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-200 text-[10px] text-slate-500 font-medium italic">
                "{st.scriptNotes}"
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. WORKFLOW TABS (Roteiro, Tentativa 1, Autoavaliação, Tentativa Final) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        {/* Sub-tab Switchers */}
        <div className="flex border-b border-slate-200 overflow-x-auto pb-1 gap-2">
          <button
            onClick={() => setActiveTabSub('roteiro')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              activeTabSub === 'roteiro'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            1. Roteiro e Anotações
          </button>
          <button
            onClick={() => setActiveTabSub('tentativa1')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              activeTabSub === 'tentativa1'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            2. Tentativa 1 & Feedback
          </button>
          <button
            onClick={() => setActiveTabSub('autoavaliacao')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              activeTabSub === 'autoavaliacao'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            3. Autoavaliação com Métricas
          </button>
          <button
            onClick={() => setActiveTabSub('tentativaFinal')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              activeTabSub === 'tentativaFinal'
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            4. Correção & Tentativa Final
          </button>
        </div>

        {/* TAB 1: ROTEIRO */}
        {activeTabSub === 'roteiro' && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="text-sm font-bold text-slate-900">Roteiro Guiado para Explicação em Voz Alta</h4>
            <div className="space-y-3">
              {communicationSession.speechStructure.map((st, i) => (
                <div key={st.step} className="p-3 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
                  <span className="text-xs font-bold text-slate-900 block">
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
                    className="w-full text-xs p-2 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TENTATIVA 1 */}
        {activeTabSub === 'tentativa1' && (
          <div className="space-y-4 animate-fade-in">
            <h4 className="text-sm font-bold text-slate-900">Observações da Primeira Tentativa em Voz Alta</h4>
            <textarea
              value={communicationSession.attempt1Notes}
              onChange={e => updateCommunicationField('attempt1Notes', e.target.value)}
              rows={4}
              className="w-full text-xs p-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              placeholder="Descreva como se sentiu na primeira tentativa, onde travou e o que fluiu bem..."
            />
          </div>
        )}

        {/* TAB 3: AUTOAVALIAÇÃO */}
        {activeTabSub === 'autoavaliacao' && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h4 className="text-sm font-bold text-slate-900">Sliders de Autoavaliação do Desempenho</h4>
              <p className="text-xs text-slate-500">Ajuste os valores percebidos para registrar o progresso de hoje</p>
            </div>

            {/* Clarity Slider */}
            <div className="space-y-2 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                <span>Clareza da Mensagem</span>
                <span className="text-orange-600 font-extrabold text-sm">{communicationSession.selfEvaluation.clarity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.clarity}
                onChange={e => updateSelfEval('clarity', Number(e.target.value))}
                className="w-full accent-orange-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Capacidade de se fazer entender sem rodeios.</span>
            </div>

            {/* Objectivity Slider */}
            <div className="space-y-2 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                <span>Objetividade e Cadência</span>
                <span className="text-blue-600 font-extrabold text-sm">{communicationSession.selfEvaluation.objectivity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.objectivity}
                onChange={e => updateSelfEval('objectivity', Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Eliminação de vícios de linguagem e enrolação.</span>
            </div>

            {/* Confidence Slider */}
            <div className="space-y-2 p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                <span>Confiança e Postura</span>
                <span className="text-emerald-600 font-extrabold text-sm">{communicationSession.selfEvaluation.confidence}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={communicationSession.selfEvaluation.confidence}
                onChange={e => updateSelfEval('confidence', Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Tom de voz firme, segurança e autoridade.</span>
            </div>
          </div>
        )}

        {/* TAB 4: CORREÇÃO & TENTATIVA FINAL */}
        {activeTabSub === 'tentativaFinal' && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-orange-800 block">Pontos de Correção Aplicados:</span>
              <textarea
                value={communicationSession.corrections}
                onChange={e => updateCommunicationField('corrections', e.target.value)}
                rows={2}
                className="w-full text-xs p-2.5 rounded-xl border border-orange-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-900 block">Anotações da Tentativa Final Aprimorada:</span>
              <textarea
                value={communicationSession.finalAttemptNotes}
                onChange={e => updateCommunicationField('finalAttemptNotes', e.target.value)}
                rows={3}
                className="w-full text-xs p-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setActiveTab('review')}
                className="px-4 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 flex items-center gap-2"
              >
                <span>Avançar para Memorização & Revisão</span>
                <ArrowRight className="w-4 h-4 text-orange-400" />
              </button>
            </div>
          </div>
        )}

      </section>

    </div>
  );
};
