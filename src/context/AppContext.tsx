import React, { createContext, useContext, useState } from 'react';
import {
  NavigationTab,
  UserProfile,
  Goal90Days,
  DailyBlock,
  Task,
  StudyDayData,
  CommunicationSession,
  Flashcard,
  Project,
  HealthMetrics,
  WeeklyReview,
  ActiveRecallQuiz
} from '../types';
import {
  initialProfile,
  initialGoal90Days,
  initialDailyBlocks,
  initialTasks,
  initialStudyDay,
  initialCommunicationSession,
  initialFlashcards,
  initialQuizzes,
  initialHabits,
  initialProjects,
  initialHealthMetrics,
  initialWeeklyReview
} from '../data/mockData';

interface AppContextType {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  user: UserProfile;
  goal90Days: Goal90Days;
  dailyBlocks: DailyBlock[];
  toggleBlockCompleted: (id: string) => void;
  tasks: Task[];
  toggleTask: (id: string) => void;
  addTask: (title: string, category: Task['category'], priority: Task['priority']) => void;
  studyData: StudyDayData;
  updateReflectionAnswer: (questionId: string, answer: string) => void;
  updateExerciseInput: (exerciseId: string, input: string) => void;
  addAppIdea: (idea: string) => void;
  communicationSession: CommunicationSession;
  updateCommunicationField: (field: keyof CommunicationSession, value: any) => void;
  updateSelfEval: (field: 'clarity' | 'objectivity' | 'confidence', val: number) => void;
  flashcards: Flashcard[];
  markFlashcardReviewed: (id: string, difficulty: 'facil' | 'medio' | 'dificil') => void;
  quizzes: ActiveRecallQuiz[];
  gradeQuiz: (id: string, userAnswer: string, grade: 'correto' | 'parcial' | 'incorreto') => void;
  habits: typeof initialHabits;
  toggleHabitToday: (id: string) => void;
  toggleHabitDay: (id: string, dayIndex: number) => void;
  resetAllHabitsChecks: () => void;
  checkAllHabitsChecks: () => void;
  addHabit: (name: string, category: string) => void;
  projects: Project[];
  toggleProjectTask: (projectId: string, taskId: string) => void;
  addProject: (newProj: Omit<Project, 'id'>) => void;
  healthMetrics: HealthMetrics;
  addWater: (amountMl: number) => void;
  toggleWorkout: () => void;
  toggleCardio: () => void;
  weeklyReview: WeeklyReview;
  updateWeeklyReviewField: (field: keyof WeeklyReview, val: any) => void;
  saveWeeklyReview: () => void;
  isProfileOpen: boolean;
  setIsProfileOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  isSidebarCollapsed: boolean;
  toggleSidebarCollapse: () => void;
  isAuthenticated: boolean;
  login: (email: string, password?: string, name?: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('today');
  const [user, setUser] = useState<UserProfile>(initialProfile);
  const [goal90Days, setGoal90Days] = useState<Goal90Days>(initialGoal90Days);
  const [dailyBlocks, setDailyBlocks] = useState<DailyBlock[]>(initialDailyBlocks);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [studyData, setStudyData] = useState<StudyDayData>(initialStudyDay);
  const [communicationSession, setCommunicationSession] = useState<CommunicationSession>(initialCommunicationSession);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialFlashcards);
  const [quizzes, setQuizzes] = useState<ActiveRecallQuiz[]>(initialQuizzes);
  const [habits, setHabits] = useState(initialHabits);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>(initialHealthMetrics);
  const [weeklyReview, setWeeklyReview] = useState<WeeklyReview>(initialWeeklyReview);
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const toggleSidebarCollapse = () => {
    setIsSidebarCollapsed(prev => !prev);
  };

  const login = (email: string, _password?: string, name?: string) => {
    setIsAuthenticated(true);
    if (name || email) {
      setUser(prev => ({
        ...prev,
        name: name || (email.split('@')[0] ? email.split('@')[0] : prev.name)
      }));
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsProfileOpen(false);
    setIsSettingsOpen(false);
  };

  const toggleBlockCompleted = (id: string) => {
    setDailyBlocks(prev => prev.map(b => b.id === id ? { ...b, completed: !b.completed } : b));
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addTask = (title: string, category: Task['category'], priority: Task['priority']) => {
    const newTask: Task = {
      id: `task_${Date.now()}`,
      title,
      category,
      completed: false,
      priority
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateReflectionAnswer = (questionId: string, answer: string) => {
    setStudyData(prev => ({
      ...prev,
      reflectionQuestions: prev.reflectionQuestions.map(q => q.id === questionId ? { ...q, answer } : q)
    }));
  };

  const updateExerciseInput = (exerciseId: string, input: string) => {
    setStudyData(prev => ({
      ...prev,
      exercises: prev.exercises.map(ex => ex.id === exerciseId ? { ...ex, userInput: input } : ex)
    }));
  };

  const addAppIdea = (idea: string) => {
    if (!idea.trim()) return;
    setStudyData(prev => ({
      ...prev,
      appIdeas: [...prev.appIdeas, idea.trim()]
    }));
  };

  const updateCommunicationField = (field: keyof CommunicationSession, value: any) => {
    setCommunicationSession(prev => ({ ...prev, [field]: value }));
  };

  const updateSelfEval = (field: 'clarity' | 'objectivity' | 'confidence', val: number) => {
    setCommunicationSession(prev => ({
      ...prev,
      selfEvaluation: {
        ...prev.selfEvaluation,
        [field]: val
      }
    }));
  };

  const markFlashcardReviewed = (id: string, difficulty: 'facil' | 'medio' | 'dificil') => {
    setFlashcards(prev => prev.map(fc => fc.id === id ? {
      ...fc,
      status: 'reviewed',
      difficulty,
      lastReviewedDate: 'Hoje'
    } : fc));
  };

  const gradeQuiz = (id: string, userAnswer: string, grade: 'correto' | 'parcial' | 'incorreto') => {
    setQuizzes(prev => prev.map(q => q.id === id ? {
      ...q,
      userAnswer,
      selfGraded: grade
    } : q));
  };

  const toggleHabitDay = (id: string, dayIndex: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        const newCompletedDays = [...h.completedDays];
        newCompletedDays[dayIndex] = !newCompletedDays[dayIndex];
        const nextCompletedToday = dayIndex === 6 ? newCompletedDays[6] : (newCompletedDays[6] ?? h.completedToday);
        
        let currentStreak = 0;
        for (let i = newCompletedDays.length - 1; i >= 0; i--) {
          if (newCompletedDays[i]) currentStreak++;
          else break;
        }

        return {
          ...h,
          completedToday: nextCompletedToday,
          completedDays: newCompletedDays,
          streak: currentStreak,
          bestStreak: Math.max(h.bestStreak, currentStreak)
        };
      }
      return h;
    }));
  };

  const resetAllHabitsChecks = () => {
    setHabits(prev => prev.map(h => ({
      ...h,
      completedToday: false,
      completedDays: [false, false, false, false, false, false, false],
      streak: 0
    })));
  };

  const checkAllHabitsChecks = () => {
    setHabits(prev => prev.map(h => ({
      ...h,
      completedToday: true,
      completedDays: [true, true, true, true, true, true, true],
      streak: 7,
      bestStreak: Math.max(h.bestStreak, 7)
    })));
  };

  const toggleHabitToday = (id: string) => {
    toggleHabitDay(id, 6);
  };

  const addHabit = (name: string, category: string) => {
    const newH = {
      id: `h_${Date.now()}`,
      name,
      category,
      streak: 1,
      bestStreak: 1,
      completedDays: [false, false, false, false, false, false, true],
      completedToday: true,
      targetDaysPerWeek: 7
    };
    setHabits(prev => [...prev, newH]);
  };

  const toggleProjectTask = (projectId: string, taskId: string) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        const updatedTasks = p.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
        const completedCount = updatedTasks.filter(t => t.completed).length;
        const progressPercentage = updatedTasks.length > 0 ? Math.round((completedCount / updatedTasks.length) * 100) : p.progressPercentage;
        return {
          ...p,
          tasks: updatedTasks,
          progressPercentage
        };
      }
      return p;
    }));
  };

  const addProject = (newProj: Omit<Project, 'id'>) => {
    const proj: Project = {
      ...newProj,
      id: `p_${Date.now()}`
    };
    setProjects(prev => [proj, ...prev]);
  };

  const addWater = (amountMl: number) => {
    setHealthMetrics(prev => ({
      ...prev,
      waterIntakeMl: Math.min(5000, prev.waterIntakeMl + amountMl)
    }));
  };

  const toggleWorkout = () => {
    setHealthMetrics(prev => ({
      ...prev,
      workoutToday: {
        ...prev.workoutToday,
        completed: !prev.workoutToday.completed
      }
    }));
  };

  const toggleCardio = () => {
    setHealthMetrics(prev => ({
      ...prev,
      cardioToday: {
        ...prev.cardioToday,
        completed: !prev.cardioToday.completed
      }
    }));
  };

  const updateWeeklyReviewField = (field: keyof WeeklyReview, val: any) => {
    setWeeklyReview(prev => ({ ...prev, [field]: val }));
  };

  const saveWeeklyReview = () => {
    setWeeklyReview(prev => ({ ...prev, status: 'concluida' }));
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        user,
        goal90Days,
        dailyBlocks,
        toggleBlockCompleted,
        tasks,
        toggleTask,
        addTask,
        studyData,
        updateReflectionAnswer,
        updateExerciseInput,
        addAppIdea,
        communicationSession,
        updateCommunicationField,
        updateSelfEval,
        flashcards,
        markFlashcardReviewed,
        quizzes,
        gradeQuiz,
        habits,
        toggleHabitToday,
        toggleHabitDay,
        resetAllHabitsChecks,
        checkAllHabitsChecks,
        addHabit,
        projects,
        toggleProjectTask,
        addProject,
        healthMetrics,
        addWater,
        toggleWorkout,
        toggleCardio,
        weeklyReview,
        updateWeeklyReviewField,
        saveWeeklyReview,
        isProfileOpen,
        setIsProfileOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        isSidebarCollapsed,
        toggleSidebarCollapse,
        isAuthenticated,
        login,
        logout
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
