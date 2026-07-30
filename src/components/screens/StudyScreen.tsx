import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Quote,
  HelpCircle,
  PenTool,
  Compass,
  Lightbulb,
  Link,
  Plus,
  CheckCircle2,
  Bookmark,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const StudyScreen: React.FC = () => {
  const {
    studyData,
    updateReflectionAnswer,
    updateExerciseInput,
    addAppIdea,
    setActiveTab,
    toggleTask,
    tasks
  } = useApp();

  const [expandedSectionId, setExpandedSectionId] = useState<string | null>("ds1");
  const [newIdeaInput, setNewIdeaInput] = useState("");

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdeaInput.trim()) return;
    addAppIdea(newIdeaInput);
    setNewIdeaInput("");
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD - CADERNO DO DIA */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <BookOpen className="w-4 h-4" /> Caderno de Aplicação Prática
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Dia {studyData.dayNumber} • {studyData.pagesRange}
            </h2>
            <p className="text-slate-300 text-sm mt-1 font-medium">
              Livro: <span className="text-white font-bold">{studyData.bookTitle}</span> ({studyData.author})
            </p>
          </div>

          <div className="bg-slate-800/90 border border-slate-700/80 p-4 rounded-2xl shrink-0 text-center sm:text-right">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Progresso do Livro</span>
            <span className="text-2xl font-black text-orange-400">{studyData.progressPercentage}%</span>
            <div className="w-28 bg-slate-700 h-2 rounded-full overflow-hidden mt-1 mx-auto sm:ml-auto">
              <div className="bg-orange-500 h-full rounded-full" style={{ width: `${studyData.progressPercentage}%` }} />
            </div>
          </div>
        </div>

        {/* Central Idea Banner */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-800/80 border border-orange-500/30 flex items-start gap-3">
          <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400 shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block">Ideia Central do Bloco</span>
            <p className="text-sm font-semibold text-white italic mt-0.5">
              "{studyData.centralIdea}"
            </p>
          </div>
        </div>
      </div>

      {/* 2. MAPA DO BLOCO (Block Map Pills) */}
      <section className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-sm">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
          <Bookmark className="w-4 h-4 text-orange-500" /> Mapa Conceitual do Bloco
        </h3>
        <div className="flex flex-wrap gap-2">
          {studyData.blockMap.map((topic, i) => (
            <span
              key={i}
              className="bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              {topic}
            </span>
          ))}
        </div>
      </section>

      {/* 3. ESTUDO PROFUNDO DIVIDIDO POR PÁGINAS (Sections expansíveis) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Estudo Profundo por Seção</h3>
          <p className="text-xs text-slate-500">Expanda para analisar a interpretação e a aplicação prática de cada página</p>
        </div>

        <div className="space-y-3">
          {studyData.deepStudySections.map(section => {
            const isExpanded = expandedSectionId === section.id;
            return (
              <div
                key={section.id}
                className={`border rounded-2xl overflow-hidden transition-all ${
                  isExpanded ? 'border-slate-900 shadow-xs bg-slate-50/50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setExpandedSectionId(isExpanded ? null : section.id)}
                  className="w-full p-4 flex items-center justify-between text-left transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold bg-slate-900 text-white px-2.5 py-1 rounded-lg">
                      {section.pageRange}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900">{section.title}</h4>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 pt-0 text-xs sm:text-sm text-slate-700 space-y-3 border-t border-slate-200/60 mt-1">
                    <p className="leading-relaxed text-slate-600 bg-white p-3 rounded-xl border border-slate-100">
                      {section.content}
                    </p>
                    <div className="p-3 bg-orange-50 text-orange-900 border border-orange-200/80 rounded-xl font-medium">
                      <span className="font-bold text-orange-700 block mb-0.5">💡 Ponto de Decisão:</span>
                      {section.keyTakeaway}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FRASES PARA GUARDAR (Quotes) */}
      <section className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Quote className="w-5 h-5 text-orange-500" /> Frases para Guardar e Ruminar
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {studyData.savedQuotes.map((quote, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 relative flex flex-col justify-between"
            >
              <Quote className="w-6 h-6 text-slate-300 mb-2" />
              <p className="text-xs font-semibold text-slate-800 italic leading-relaxed">
                "{quote}"
              </p>
              <div className="mt-3 pt-2 border-t border-slate-200/60 text-[10px] text-orange-600 font-bold uppercase tracking-wider">
                Citação #{idx + 1}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PERGUNTAS DE REFLEXÃO & EXERCÍCIOS PREENCHÍVEIS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Reflection Questions Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600" /> Perguntas de Reflexão
            </h3>
            <p className="text-xs text-slate-500">Responda para converter leitura passiva em autoconhecimento</p>
          </div>

          <div className="space-y-4">
            {studyData.reflectionQuestions.map(rq => (
              <div key={rq.id} className="space-y-1.5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <label className="text-xs font-bold text-slate-800 block">
                  {rq.question}
                </label>
                <textarea
                  value={rq.answer}
                  onChange={e => updateReflectionAnswer(rq.id, e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                  placeholder="Escreva sua reflexão sincera..."
                />
              </div>
            ))}
          </div>
        </div>

        {/* Exercises Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <PenTool className="w-5 h-5 text-orange-500" /> Exercícios Preenchíveis
            </h3>
            <p className="text-xs text-slate-500">Prática guiada de reescrita e planejamento mental</p>
          </div>

          <div className="space-y-4">
            {studyData.exercises.map(ex => (
              <div key={ex.id} className="space-y-1.5 p-3 rounded-2xl bg-orange-50/50 border border-orange-200/80">
                <span className="text-xs font-bold text-slate-900 block">{ex.title}</span>
                <p className="text-[11px] text-slate-600 mb-1">{ex.instruction}</p>
                <textarea
                  value={ex.userInput}
                  onChange={e => updateExerciseInput(ex.id, e.target.value)}
                  rows={3}
                  className="w-full text-xs p-2.5 rounded-xl border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                  placeholder="Preencha com sua resposta técnica..."
                />
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 6. MISSÃO DE CAMPO & TAREFAS EXTRAÍDAS */}
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-3xl shadow-md border border-slate-800">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-2">
          <Compass className="w-4 h-4" /> Missão de Campo & Tarefas Práticas Extraídas
        </div>

        <p className="text-sm font-semibold text-slate-200 mb-4 bg-slate-800/90 p-4 rounded-2xl border border-slate-700">
          "{studyData.fieldMission}"
        </p>

        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Tarefas Extraídas Desta Leitura:
          </span>
          {studyData.extractedTasks.map(task => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 cursor-pointer hover:bg-slate-800"
            >
              <div className="flex items-center gap-2.5 text-xs text-slate-200">
                <CheckCircle2 className={`w-4 h-4 ${task.completed ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span className={task.completed ? 'line-through text-slate-500' : 'font-medium'}>
                  {task.title}
                </span>
              </div>
              <span className="text-[10px] font-bold text-orange-400 bg-orange-500/20 px-2 py-0.5 rounded-full">
                {task.priority}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-700 flex justify-end">
          <button
            onClick={() => setActiveTab('communication')}
            className="text-xs font-bold text-orange-400 hover:text-orange-300 flex items-center gap-1"
          >
            Avançar para Prática de Comunicação <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 7. CONEXÃO COM OUTROS LIVROS & IDEIAS PARA O APLICATIVO */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Connected Books */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Link className="w-5 h-5 text-purple-600" /> Conexão com Outras Leituras
          </h3>
          <div className="space-y-3">
            {studyData.connectedBooks.map((cb, i) => (
              <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-slate-900 block">{cb.title}</span>
                <p className="text-xs text-slate-600 mt-1">{cb.relation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* App Ideas & Input */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" /> Ideias do Estudo para o Aplicativo
          </h3>

          <div className="space-y-2 max-h-40 overflow-y-auto">
            {studyData.appIdeas.map((idea, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs font-medium text-slate-800 flex items-start gap-2">
                <span className="text-amber-600 font-bold">•</span>
                <span>{idea}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddIdea} className="flex gap-2 pt-2">
            <input
              type="text"
              value={newIdeaInput}
              onChange={e => setNewIdeaInput(e.target.value)}
              placeholder="Adicionar nova ideia extraída do estudo..."
              className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
