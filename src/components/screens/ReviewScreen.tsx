import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BrainCircuit,
  RotateCw,
  CheckCircle2,
  Clock,
  Zap,
  HelpCircle,
  AlertTriangle,
  ArrowRight,
  Eye,
  Award,
  Layers
} from 'lucide-react';

export const ReviewScreen: React.FC = () => {
  const { flashcards, markFlashcardReviewed, quizzes, gradeQuiz, setActiveTab } = useApp();

  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeCycleFilter, setActiveCycleFilter] = useState<'todos' | '24h' | '7d' | '30d'>('todos');
  const [quizUserAnswers, setQuizUserAnswers] = useState<{ [id: string]: string }>({});

  const filteredFlashcards = flashcards.filter(fc => {
    if (activeCycleFilter === 'todos') return true;
    return fc.interval === activeCycleFilter;
  });

  const currentCard = filteredFlashcards[activeCardIndex] || filteredFlashcards[0];

  const handleDifficultyGrade = (difficulty: 'facil' | 'medio' | 'dificil') => {
    if (!currentCard) return;
    markFlashcardReviewed(currentCard.id, difficulty);
    setIsFlipped(false);
    if (activeCardIndex < filteredFlashcards.length - 1) {
      setActiveCardIndex(prev => prev + 1);
    } else {
      setActiveCardIndex(0);
    }
  };

  const pendingCount = flashcards.filter(f => f.status === 'pending').length;
  const reviewedCount = flashcards.filter(f => f.status === 'reviewed').length;
  const retentionRate = Math.round((reviewedCount / (flashcards.length || 1)) * 100);

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <BrainCircuit className="w-4 h-4" /> Sistema de Revisão Espaçada e Retenção
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Memorização Ativa
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              "A curva do esquecimento de Ebbinghaus só é vencida com testes sem consulta programados."
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Retenção Estimada</span>
              <span className="text-xl font-black text-emerald-400">{retentionRate}%</span>
            </div>
            <div className="bg-slate-800/90 border border-slate-700 p-3 rounded-2xl text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Pendentes Hoje</span>
              <span className="text-xl font-black text-orange-400">{pendingCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. REVISION CYCLES SELECTOR (24h, 7d, 30d) */}
      <section className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-2 hidden sm:inline">
            Ciclo:
          </span>
          {(['todos', '24h', '7d', '30d'] as const).map(cycle => (
            <button
              key={cycle}
              onClick={() => {
                setActiveCycleFilter(cycle);
                setActiveCardIndex(0);
                setIsFlipped(false);
              }}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                activeCycleFilter === cycle
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cycle === 'todos' ? 'Todos os Ciclos' : `Ciclo ${cycle}`}
            </button>
          ))}
        </div>

        <span className="text-xs font-semibold text-slate-500 pr-2">
          {filteredFlashcards.length} Flashcard(s)
        </span>
      </section>

      {/* 3. INTERACTIVE FLASHCARD FLIP COMPONENT */}
      <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm text-center">
        <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-4">
          <span className="flex items-center gap-1">
            <Layers className="w-4 h-4 text-orange-500" />
            Card {filteredFlashcards.length > 0 ? activeCardIndex + 1 : 0} de {filteredFlashcards.length}
          </span>
          {currentCard && (
            <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-[11px]">
              Ciclo {currentCard.interval} • Status: {currentCard.status === 'reviewed' ? '✓ Revisado' : '🔴 Pendente'}
            </span>
          )}
        </div>

        {currentCard ? (
          <div className="max-w-xl mx-auto space-y-6">
            
            {/* The Flip Box */}
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className="min-h-64 p-8 rounded-3xl border-2 border-slate-900/90 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-xl cursor-pointer flex flex-col items-center justify-between transition-all transform hover:scale-[1.01] relative overflow-hidden"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400">
                {isFlipped ? "RESPOSTA / CONCEITO DEFINIDO" : "PERGUNTA / CONCEITO-CHAVE"}
              </span>

              <div className="my-auto py-4">
                {!isFlipped ? (
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {currentCard.concept}
                  </h3>
                ) : (
                  <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed max-w-lg">
                    {currentCard.definition}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                <Eye className="w-4 h-4 text-orange-400" />
                <span>{isFlipped ? "Clique para esconder" : "Clique no card para virar e ver a resposta"}</span>
              </div>
            </div>

            {/* Grading Controls (Visible after flip or directly) */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Classifique a facilidade desta recuperação na memória:
              </span>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                <button
                  onClick={() => handleDifficultyGrade('dificil')}
                  className="py-3 px-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-bold text-xs transition-colors"
                >
                  🔴 Difícil
                  <span className="block text-[9px] font-normal text-red-500 mt-0.5">Revisar em 24h</span>
                </button>
                <button
                  onClick={() => handleDifficultyGrade('medio')}
                  className="py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200 font-bold text-xs transition-colors"
                >
                  🟡 Médio
                  <span className="block text-[9px] font-normal text-amber-600 mt-0.5">Revisar em 3 dias</span>
                </button>
                <button
                  onClick={() => handleDifficultyGrade('facil')}
                  className="py-3 px-4 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs transition-colors"
                >
                  🟢 Fácil
                  <span className="block text-[9px] font-normal text-emerald-600 mt-0.5">Revisar em 7 dias</span>
                </button>
              </div>
            </div>

            {/* Source info */}
            <p className="text-[11px] text-slate-400 font-medium italic">
              Fonte do conceito: {currentCard.bookSource}
            </p>
          </div>
        ) : (
          <div className="py-12 text-slate-500">
            Nenhum flashcard encontrado para o filtro selecionado.
          </div>
        )}
      </section>

      {/* 4. RECUPERAÇÃO ATIVA & QUIZ SEM CONSULTA */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-purple-600" /> Teste de Recuperação Ativa Sem Consulta
          </h3>
          <p className="text-xs text-slate-500">Responda de memória e compare com o gabarito ideal do livro</p>
        </div>

        <div className="space-y-4">
          {quizzes.map(q => (
            <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 block">
                Pergunta: {q.question}
              </span>

              <textarea
                value={quizUserAnswers[q.id] || q.userAnswer || ''}
                onChange={e => setQuizUserAnswers({ ...quizUserAnswers, [q.id]: e.target.value })}
                rows={2}
                className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                placeholder="Escreva sua resposta de memória sem consultar notas..."
              />

              {q.selfGraded ? (
                <div className="p-3 bg-slate-100 rounded-xl text-xs space-y-1">
                  <span className="font-bold text-slate-800 block">✓ Gabarito Ideal: {q.idealAnswer}</span>
                  <span className="text-[11px] font-semibold text-orange-600 block">
                    Sua Classificação: {q.selfGraded.toUpperCase()}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2 pt-2">
                  <span className="text-[11px] text-slate-500 italic font-medium">
                    Gabarito: "{q.idealAnswer}"
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => gradeQuiz(q.id, quizUserAnswers[q.id] || '', 'correto')}
                      className="px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700"
                    >
                      Acertei
                    </button>
                    <button
                      onClick={() => gradeQuiz(q.id, quizUserAnswers[q.id] || '', 'incorreto')}
                      className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700"
                    >
                      Errei
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. PONTOS FRACOS E PRÓXIMA AÇÃO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Pontos Fracos Observados na Retenção
          </h3>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="p-3 bg-amber-50 rounded-xl border border-amber-200 font-medium">
              ⚠️ Dificuldade leve na retenção dos 6 passos exatos da declaração de metas.
            </li>
            <li className="p-3 bg-amber-50 rounded-xl border border-amber-200 font-medium">
              ⚠️ Necessidade de reforço no gatilho de autoridade durante pitchs curtos.
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md border border-slate-800 flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400 block mb-1">
              Próxima Ação Recomendada
            </span>
            <h4 className="text-lg font-bold text-white mb-2">
              Completar o Bloco de Hábitos e Acompanhamento
            </h4>
            <p className="text-xs text-slate-300">
              Mantenha o registro da constância diária para fechar o ciclo de hoje com 100% de execução.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('habits')}
            className="mt-6 w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>Ir para Calendário de Hábitos</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
