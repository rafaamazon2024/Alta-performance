export type NavigationTab = 
  | 'today' 
  | 'study' 
  | 'communication' 
  | 'review' 
  | 'habits' 
  | 'projects' 
  | 'health' 
  | 'weekly_review'
  | 'profile'
  | 'settings';

export interface UserProfile {
  name: string;
  role: string;
  avatarUrl: string;
  currentStreak: number;
  bestStreak: number;
  totalHoursStudied: number;
  overallPerformance: number;
}

export interface Goal90Days {
  title: string;
  targetDate: string;
  daysRemaining: number;
  progressPercentage: number;
  keyResults: {
    id: string;
    description: string;
    completed: boolean;
  }[];
}

export interface DailyBlock {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  completed: boolean;
  iconName: string;
  category: 'study' | 'communication' | 'review';
}

export interface Habit {
  id: string;
  name: string;
  category: string;
  streak: number;
  bestStreak: number;
  completedDays: boolean[]; // 7 days (Mon-Sun)
  completedToday: boolean;
  targetDaysPerWeek: number;
}

export interface Task {
  id: string;
  title: string;
  category: 'hoje' | 'estudo' | 'comunicacao' | 'projeto' | 'missao';
  completed: boolean;
  priority: 'alta' | 'media' | 'baixa';
  dueDate?: string;
}

export interface DeepStudySection {
  id: string;
  pageRange: string;
  title: string;
  content: string;
  keyTakeaway: string;
}

export interface StudyDayData {
  dayNumber: number;
  bookTitle: string;
  author: string;
  pagesRange: string;
  progressPercentage: number;
  centralIdea: string;
  blockMap: string[];
  deepStudySections: DeepStudySection[];
  savedQuotes: string[];
  reflectionQuestions: {
    id: string;
    question: string;
    answer: string;
  }[];
  exercises: {
    id: string;
    title: string;
    instruction: string;
    userInput: string;
  }[];
  fieldMission: string;
  extractedTasks: Task[];
  connectedBooks: {
    title: string;
    relation: string;
  }[];
  appIdeas: string[];
}

export interface CommunicationSession {
  id: string;
  date: string;
  objective: string;
  speechStructure: {
    step: number;
    title: string;
    description: string;
    scriptNotes: string;
  }[];
  attempt1Notes: string;
  selfEvaluation: {
    clarity: number; // e.g. 82
    objectivity: number; // e.g. 76
    confidence: number; // e.g. 79
  };
  corrections: string;
  finalAttemptNotes: string;
  recordedDurationSeconds: number;
  status: 'pending' | 'in_progress' | 'completed';
}

export interface Flashcard {
  id: string;
  concept: string;
  definition: string;
  bookSource: string;
  interval: '24h' | '7d' | '30d';
  lastReviewedDate?: string;
  nextReviewDate: string;
  difficulty: 'facil' | 'medio' | 'dificil';
  status: 'pending' | 'reviewed';
}

export interface ActiveRecallQuiz {
  id: string;
  question: string;
  idealAnswer: string;
  userAnswer?: string;
  selfGraded?: 'correto' | 'parcial' | 'incorreto';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'ativo' | 'planejado' | 'concluido';
  progressPercentage: number;
  deadline: string;
  priority: 'alta' | 'media' | 'baixa';
  currentStage: string;
  nextAction: string;
  relatedGoal: string;
  tasks: Task[];
}

export interface HealthMetrics {
  workoutToday: {
    title: string;
    type: string;
    durationMinutes: number;
    completed: boolean;
  };
  cardioToday: {
    title: string;
    durationMinutes: number;
    completed: boolean;
  };
  weightKg: number;
  targetWeightKg: number;
  waterIntakeMl: number;
  targetWaterMl: number;
  sleepHours: number;
  sleepQuality: string;
  mood: 'Excelente' | 'Bom' | 'Neutro' | 'Cansado';
  energyLevel: number; // 1-10
  nutritionSummary: {
    calories: number;
    proteinGrams: number;
    carbsGrams: number;
    fatGrams: number;
  };
}

export interface WeeklyReview {
  weekNumber: number;
  year: number;
  victories: string[];
  learnings: string[];
  challenges: string[];
  observedPatterns: string[];
  weakPoints: string[];
  adjustmentsNextWeek: string[];
  nextGoals: string[];
  radarMetrics: {
    focus: number; // 0-100
    discipline: number;
    learning: number;
    productivity: number;
    health: number;
  };
  status: 'em_andamento' | 'concluida';
}
