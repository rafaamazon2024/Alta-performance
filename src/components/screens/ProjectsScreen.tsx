import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Project } from '../../types';
import {
  FolderKanban,
  CheckCircle2,
  Circle,
  Clock,
  Target,
  Plus,
  ChevronRight,
  X,
  AlertCircle
} from 'lucide-react';

export const ProjectsScreen: React.FC = () => {
  const { projects, toggleProjectTask, addProject } = useApp();

  const [activeFilter, setActiveFilter] = useState<'ativo' | 'planejado' | 'concluido'>('ativo');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAddProjectModalOpen, setIsAddProjectModalOpen] = useState(false);

  // Form State
  const [titleInput, setTitleInput] = useState('');
  const [descInput, setDescInput] = useState('');
  const [deadlineInput, setDeadlineInput] = useState('');
  const [priorityInput, setPriorityInput] = useState<'alta' | 'media' | 'baixa'>('alta');

  const filteredProjects = projects.filter(p => p.status === activeFilter);

  const handleAddProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleInput.trim()) return;

    addProject({
      title: titleInput.trim(),
      description: descInput.trim() || 'Sem descrição cadastrada.',
      status: 'ativo',
      progressPercentage: 0,
      deadline: deadlineInput || 'Em 30 dias',
      priority: priorityInput,
      currentStage: 'Fase Inicial de Planejamento',
      nextAction: 'Definir primeiro entregável crítico',
      relatedGoal: 'Fechar 4 contratos de R$2.500',
      tasks: []
    });

    setTitleInput('');
    setDescInput('');
    setIsAddProjectModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-10">
      
      {/* 1. HEADER CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
              <FolderKanban className="w-4 h-4" /> Gestão Estratégica de Projetos
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Execução e Entregáveis
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              "Visão sem execução é alucinação. Transforme projetos em alavancas de resultado."
            </p>
          </div>

          <button
            onClick={() => setIsAddProjectModalOpen(true)}
            className="px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shadow-sm transition-colors self-start sm:self-center"
          >
            <Plus className="w-4 h-4" />
            <span>Novo Projeto</span>
          </button>
        </div>
      </div>

      {/* 2. TABS FILTER (Ativos, Planejados, Concluídos) */}
      <section className="bg-white p-4 rounded-3xl border border-slate-200/80 shadow-sm flex items-center gap-2">
        {(['ativo', 'planejado', 'concluido'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all capitalize ${
              activeFilter === tab
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab === 'ativo' ? 'Projetos Ativos' : tab === 'planejado' ? 'Planejados' : 'Concluídos'}
          </button>
        ))}
      </section>

      {/* 3. PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(proj => {
          const remainingTasks = proj.tasks.filter(t => !t.completed).length;

          return (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm hover:border-slate-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                    proj.priority === 'alta' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    Prioridade {proj.priority}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {proj.deadline}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{proj.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {proj.description}
                </p>

                {/* Current Stage Banner */}
                <div className="mt-4 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs space-y-1">
                  <span className="font-bold text-slate-700 block">Etapa Atual: {proj.currentStage}</span>
                  <span className="text-orange-600 font-medium block">⚡ Próxima Ação: {proj.nextAction}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                {/* Related Goal Badge */}
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-semibold">
                  <Target className="w-3.5 h-3.5 text-orange-500" />
                  <span>Meta Vinculada: {proj.relatedGoal}</span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-700">
                    <span>Progresso</span>
                    <span>{proj.progressPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-slate-900 h-full rounded-full transition-all duration-500"
                      style={{ width: `${proj.progressPercentage}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-slate-400 font-medium">{remainingTasks} tarefa(s) restante(s)</span>
                  <span className="text-slate-900 font-bold hover:text-orange-600 flex items-center gap-1">
                    Ver Detalhes <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. PROJECT DETAILS DRAWER/MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-2xl border border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto space-y-5 animate-fade-in">
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-orange-600 uppercase tracking-wider block">
                  Detalhes do Projeto
                </span>
                <h3 className="text-xl font-bold text-slate-900">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-200">
              {selectedProject.description}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Prazo Final</span>
                <span className="font-bold text-slate-900">{selectedProject.deadline}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block font-semibold">Etapa Atual</span>
                <span className="font-bold text-slate-900">{selectedProject.currentStage}</span>
              </div>
            </div>

            {/* Sub-tasks Checklist */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Checklist de Tarefas do Projeto</h4>
              {selectedProject.tasks.length > 0 ? (
                <div className="space-y-2">
                  {selectedProject.tasks.map(t => (
                    <div
                      key={t.id}
                      onClick={() => {
                        toggleProjectTask(selectedProject.id, t.id);
                        // Refresh state local reference
                        const updatedP = projects.find(p => p.id === selectedProject.id);
                        if (updatedP) setSelectedProject({ ...updatedP });
                      }}
                      className="p-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        {t.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-300" />
                        )}
                        <span className={t.completed ? 'line-through text-slate-400' : 'font-bold text-slate-800'}>
                          {t.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold bg-slate-100 px-2 py-0.5 rounded-full text-slate-600">
                        {t.priority}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">Nenhuma sub-tarefa cadastrada ainda.</p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
              >
                Fechar Detalhes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD PROJECT MODAL */}
      {isAddProjectModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md border border-slate-200 shadow-2xl space-y-4 animate-fade-in">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Cadastrar Novo Projeto</h3>
              <button
                onClick={() => setIsAddProjectModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddProjectSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Título do Projeto</label>
                <input
                  type="text"
                  required
                  value={titleInput}
                  onChange={e => setTitleInput(e.target.value)}
                  placeholder="Ex: Refatoração do Funil de Leads"
                  className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Descrição Breve</label>
                <textarea
                  rows={2}
                  value={descInput}
                  onChange={e => setDescInput(e.target.value)}
                  placeholder="Objetivos e escopo do projeto..."
                  className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Prazo Final</label>
                  <input
                    type="text"
                    value={deadlineInput}
                    onChange={e => setDeadlineInput(e.target.value)}
                    placeholder="Ex: 15 de Outubro"
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Prioridade</label>
                  <select
                    value={priorityInput}
                    onChange={e => setPriorityInput(e.target.value as any)}
                    className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                  >
                    <option value="alta">Alta</option>
                    <option value="media">Média</option>
                    <option value="baixa">Baixa</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddProjectModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800"
                >
                  Criar Projeto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
