import {
  initialStudyDay,
  initialDailyBlocks,
  initialCommunicationSession,
  initialFlashcards,
  initialQuizzes,
  initialHabits,
  initialProjects,
  initialHealthMetrics,
  initialWeeklyReview,
  initialGoal90Days,
  initialTasks
} from '../data/mockData';
import {
  StudyDayData,
  DailyBlock,
  CommunicationSession,
  Flashcard,
  ActiveRecallQuiz,
  Habit,
  Project,
  HealthMetrics,
  WeeklyReview,
  Goal90Days,
  Task
} from '../types';

export interface AppStateData {
  studyData?: StudyDayData;
  dailyBlocks?: DailyBlock[];
  communicationSession?: CommunicationSession;
  flashcards?: Flashcard[];
  quizzes?: ActiveRecallQuiz[];
  habits?: Habit[];
  projects?: Project[];
  healthMetrics?: HealthMetrics;
  weeklyReview?: WeeklyReview;
  goal90Days?: Goal90Days;
  tasks?: Task[];
}

/**
 * Obtém os dados atuais do aplicativo em execução ou salvos no localStorage,
 * utilizando os dados iniciais como padrão/fallback.
 */
export function getCurrentAppData(): AppStateData {
  let dataFromWindow: AppStateData | undefined;
  if (typeof window !== 'undefined' && (window as any).__ALTA_PERFORMANCE_STATE__) {
    dataFromWindow = (window as any).__ALTA_PERFORMANCE_STATE__;
  }

  let dataFromLocalStorage: AppStateData = {};
  if (typeof localStorage !== 'undefined') {
    try {
      const saved = localStorage.getItem('alta-performance-app-data-v2') || localStorage.getItem('alta-performance-app-data');
      if (saved) {
        dataFromLocalStorage = JSON.parse(saved);
      }
    } catch (e) {
      console.error('Erro ao ler dados do localStorage em appContextService:', e);
    }
  }

  return {
    studyData: dataFromWindow?.studyData || dataFromLocalStorage.studyData || initialStudyDay,
    dailyBlocks: dataFromWindow?.dailyBlocks || dataFromLocalStorage.dailyBlocks || initialDailyBlocks,
    communicationSession: dataFromWindow?.communicationSession || dataFromLocalStorage.communicationSession || initialCommunicationSession,
    flashcards: dataFromWindow?.flashcards || dataFromLocalStorage.flashcards || initialFlashcards,
    quizzes: dataFromWindow?.quizzes || dataFromLocalStorage.quizzes || initialQuizzes,
    habits: dataFromWindow?.habits || dataFromLocalStorage.habits || initialHabits,
    projects: dataFromWindow?.projects || dataFromLocalStorage.projects || initialProjects,
    healthMetrics: dataFromWindow?.healthMetrics || dataFromLocalStorage.healthMetrics || initialHealthMetrics,
    weeklyReview: dataFromWindow?.weeklyReview || dataFromLocalStorage.weeklyReview || initialWeeklyReview,
    goal90Days: dataFromWindow?.goal90Days || dataFromLocalStorage.goal90Days || initialGoal90Days,
    tasks: dataFromWindow?.tasks || dataFromLocalStorage.tasks || initialTasks,
  };
}

/**
 * Monta o contexto de dados reais do aplicativo em texto organizado.
 */
export function buildCurrentAppContext(): string {
  const data = getCurrentAppData();
  const lines: string[] = [];

  // --- 1. ESTUDO ---
  lines.push('=== 1. ESTUDO ===');
  const study = data.studyData;
  if (study) {
    const bookTitle = study.bookTitle ? `${study.bookTitle}${study.author ? ` (${study.author})` : ''}` : 'Não registrado';
    lines.push(`• livro atual: ${bookTitle}`);
    lines.push(`• dia: ${study.dayNumber !== undefined && study.dayNumber !== null ? `Dia ${study.dayNumber}` : 'Não registrado'}`);
    lines.push(`• páginas: ${study.pagesRange || 'Não registrado'}`);
    lines.push(`• tema: ${study.centralIdea || 'Não registrado'}`);

    const activeBlock = data.dailyBlocks?.find(b => !b.completed) || data.dailyBlocks?.[0];
    lines.push(`• bloco atual: ${activeBlock ? `${activeBlock.title} (${activeBlock.subtitle}) - ${activeBlock.completed ? 'Concluído' : 'Pendente'}` : 'Não registrado'}`);
    lines.push(`• progresso: ${study.progressPercentage !== undefined && study.progressPercentage !== null ? `${study.progressPercentage}%` : 'Não registrado'}`);

    // respostas preenchidas
    const filledReflections = study.reflectionQuestions?.filter(q => q.answer && q.answer.trim().length > 0) || [];
    const filledExercises = study.exercises?.filter(ex => ex.userInput && ex.userInput.trim().length > 0) || [];
    if (filledReflections.length > 0 || filledExercises.length > 0) {
      const answersText = [
        ...filledReflections.map(q => `Reflexão ("${q.question}"): ${q.answer}`),
        ...filledExercises.map(ex => `Exercício ("${ex.title}"): ${ex.userInput}`)
      ].join(' | ');
      lines.push(`• respostas preenchidas: ${answersText}`);
    } else {
      lines.push('• respostas preenchidas: Não registrado');
    }

    // exercícios pendentes
    const pendingExercises = study.exercises?.filter(ex => !ex.userInput || ex.userInput.trim().length === 0) || [];
    if (pendingExercises.length > 0) {
      lines.push(`• exercícios pendentes: ${pendingExercises.map(ex => ex.title).join(', ')}`);
    } else {
      lines.push('• exercícios pendentes: Nenhum exercício pendente');
    }

    // próxima revisão
    const pendingFlashcards = data.flashcards?.filter(f => f.status === 'pending') || [];
    if (pendingFlashcards.length > 0) {
      const nextDates = pendingFlashcards.map(f => `${f.concept} (Agendado para: ${f.nextReviewDate})`).join(', ');
      lines.push(`• próxima revisão: ${nextDates}`);
    } else {
      lines.push('• próxima revisão: Não registrado');
    }
  } else {
    lines.push('• dados de estudo: Não registrado');
  }

  lines.push('');

  // --- 2. COMUNICAÇÃO ---
  lines.push('=== 2. COMUNICAÇÃO ===');
  const comm = data.communicationSession;
  if (comm) {
    lines.push(`• tentativa 1: ${comm.attempt1Notes ? `Concluída (${comm.attempt1Notes})` : 'Não concluída'}`);
    lines.push(`• tentativa final: ${comm.finalAttemptNotes ? `Concluída (${comm.finalAttemptNotes})` : 'Não concluída'}`);
    
    if (comm.selfEvaluation) {
      lines.push(`• clareza: ${comm.selfEvaluation.clarity !== undefined && comm.selfEvaluation.clarity !== null ? `${comm.selfEvaluation.clarity}%` : 'Não registrado'}`);
      lines.push(`• objetividade: ${comm.selfEvaluation.objectivity !== undefined && comm.selfEvaluation.objectivity !== null ? `${comm.selfEvaluation.objectivity}%` : 'Não registrado'}`);
      lines.push(`• confiança: ${comm.selfEvaluation.confidence !== undefined && comm.selfEvaluation.confidence !== null ? `${comm.selfEvaluation.confidence}%` : 'Não registrado'}`);
    } else {
      lines.push('• clareza: Não registrado');
      lines.push('• objetividade: Não registrado');
      lines.push('• confiança: Não registrado');
    }

    lines.push(`• fidelidade ao conteúdo: ${comm.objective ? `Focado no objetivo: "${comm.objective}"` : 'Não registrado'}`);
    lines.push(`• pontos fortes: ${comm.finalAttemptNotes || comm.attempt1Notes || 'Não registrado'}`);
    lines.push(`• pontos a corrigir: ${comm.corrections || 'Não registrado'}`);
  } else {
    lines.push('• dados de comunicação: Não registrado');
  }

  lines.push('');

  // --- 3. MEMORIZAÇÃO ---
  lines.push('=== 3. MEMORIZAÇÃO ===');
  const flashcards = data.flashcards || [];
  if (flashcards.length > 0) {
    const reviewedCount = flashcards.filter(f => f.status === 'reviewed').length;
    const pendingCount = flashcards.filter(f => f.status === 'pending').length;
    lines.push(`• flashcards revisados: ${reviewedCount} de ${flashcards.length}`);
    lines.push(`• revisões pendentes: ${pendingCount} pendente(s)`);

    const totalQuizzes = data.quizzes?.length || 0;
    const gradedQuizzes = data.quizzes?.filter(q => q.selfGraded === 'correto').length || 0;
    const retentionRate = totalQuizzes > 0 ? `${Math.round((gradedQuizzes / totalQuizzes) * 100)}% de acertos` : 'Não registrado';
    lines.push(`• taxa de retenção: ${retentionRate}`);

    const difficultItems = flashcards.filter(f => f.difficulty === 'dificil').map(f => f.concept);
    lines.push(`• itens classificados como difíceis: ${difficultItems.length > 0 ? difficultItems.join(', ') : 'Nenhum item difícil registrado'}`);

    const nextScheduled = flashcards.find(f => f.status === 'pending')?.nextReviewDate;
    lines.push(`• próxima revisão agendada: ${nextScheduled || 'Não registrado'}`);
  } else {
    lines.push('• dados de memorização: Não registrado');
  }

  lines.push('');

  // --- 4. HÁBITOS ---
  lines.push('=== 4. HÁBITOS ===');
  const habits = (data.habits || []).slice(0, 15);
  if (habits.length > 0) {
    const todayCompleted = habits.filter(h => h.completedToday);
    const todayPending = habits.filter(h => !h.completedToday);

    lines.push(`• hábitos de hoje:`);
    lines.push(`  - concluídos: ${todayCompleted.length > 0 ? todayCompleted.map(h => h.name).join(', ') : 'Nenhum'}`);
    lines.push(`  - pendentes: ${todayPending.length > 0 ? todayPending.map(h => h.name).join(', ') : 'Nenhum'}`);

    const streaks = habits.map(h => `${h.name} (${h.streak}d)`).join('; ');
    lines.push(`• sequência atual: ${streaks}`);

    let totalCompletedDays7 = 0;
    let totalDays7Count = 0;
    habits.forEach(h => {
      if (Array.isArray(h.completedDays)) {
        const days7 = h.completedDays.slice(-7);
        totalCompletedDays7 += days7.filter(Boolean).length;
        totalDays7Count += days7.length;
      }
    });
    const weekPct = totalDays7Count > 0 ? Math.round((totalCompletedDays7 / totalDays7Count) * 100) : 0;
    lines.push(`• percentual da semana: ${weekPct}% de conclusão nos últimos 7 dias`);
  } else {
    lines.push('• hábitos: Não registrado');
  }

  lines.push('');

  // --- 5. PROJETOS ---
  lines.push('=== 5. PROJETOS ===');
  const activeProjects = (data.projects || []).filter(p => p.status === 'ativo').slice(0, 10);
  if (activeProjects.length > 0) {
    activeProjects.forEach((proj, idx) => {
      lines.push(`• projeto ativo ${idx + 1}: ${proj.title}`);
      lines.push(`  - etapa atual: ${proj.currentStage || 'Não registrado'}`);
      lines.push(`  - próxima ação: ${proj.nextAction || 'Não registrado'}`);
      lines.push(`  - prazo: ${proj.deadline || 'Não registrado'}`);
      lines.push(`  - prioridade: ${proj.priority || 'Não registrado'}`);
      lines.push(`  - progresso: ${proj.progressPercentage !== undefined && proj.progressPercentage !== null ? `${proj.progressPercentage}%` : 'Não registrado'}`);
      const pendingTasks = proj.tasks?.filter(t => !t.completed) || [];
      lines.push(`  - tarefas pendentes: ${pendingTasks.length > 0 ? pendingTasks.map(t => t.title).join(', ') : 'Nenhuma tarefa pendente'}`);
    });
  } else {
    lines.push('• projetos ativos: Não registrado');
  }

  lines.push('');

  // --- 6. SAÚDE ---
  lines.push('=== 6. SAÚDE ===');
  const health = data.healthMetrics;
  if (health) {
    lines.push(`• treino: ${health.workoutToday ? `${health.workoutToday.title} (${health.workoutToday.completed ? 'Concluído' : 'Pendente'})` : 'Não registrado'}`);
    lines.push(`• cardio: ${health.cardioToday ? `${health.cardioToday.title} (${health.cardioToday.completed ? 'Concluído' : 'Pendente'})` : 'Não registrado'}`);
    lines.push(`• água: ${health.waterIntakeMl !== undefined ? `${health.waterIntakeMl} ml (Meta: ${health.targetWaterMl} ml)` : 'Não registrado'}`);
    lines.push(`• peso: ${health.weightKg !== undefined ? `${health.weightKg} kg (Meta: ${health.targetWeightKg} kg)` : 'Não registrado'}`);
    lines.push(`• sono: ${health.sleepHours !== undefined ? `${health.sleepHours}h (${health.sleepQuality || ''})` : 'Não registrado'}`);
    lines.push(`• humor: ${health.mood || 'Não registrado'}`);
    lines.push(`• energia: ${health.energyLevel !== undefined ? `${health.energyLevel}/10` : 'Não registrado'}`);
  } else {
    lines.push('• saúde: Não registrado');
  }

  lines.push('');

  // --- 7. REVISÃO SEMANAL ---
  lines.push('=== 7. REVISÃO SEMANAL ===');
  const weekly = data.weeklyReview;
  if (weekly) {
    lines.push(`• vitórias: ${weekly.victories?.length ? weekly.victories.join('; ') : 'Não registrado'}`);
    lines.push(`• dificuldades: ${weekly.challenges?.length ? weekly.challenges.join('; ') : 'Não registrado'}`);
    lines.push(`• padrões positivos: ${weekly.observedPatterns?.length ? weekly.observedPatterns.join('; ') : 'Não registrado'}`);
    lines.push(`• padrões prejudiciais: ${weekly.weakPoints?.length ? weekly.weakPoints.join('; ') : 'Não registrado'}`);
    lines.push(`• ajustes: ${weekly.adjustmentsNextWeek?.length ? weekly.adjustmentsNextWeek.join('; ') : 'Não registrado'}`);
    lines.push(`• metas da próxima semana: ${weekly.nextGoals?.length ? weekly.nextGoals.join('; ') : 'Não registrado'}`);
  } else {
    lines.push('• revisão semanal: Não registrado');
  }

  return lines.join('\n');
}
