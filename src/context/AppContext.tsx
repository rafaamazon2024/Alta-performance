import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  NavigationTab,
  UserProfile,
  Goal90Days,
  DailyBlock,
  Task,
  StudyDayData,
  StudyDayItem,
  StudyFormFields,
  BlockStatus,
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
import {
  computeNextAction
} from '../services/studyHistoryService';
import { APP_DATA_V2_KEY, openStudyCycle, persistStudyCycle, restartStudyCycle, listStudyArchives, currentDayNumber, recalcStudyDay, type StudyCycle, type CycleArchive } from '../services/studyCycleService';

export type ThemeMode = 'light' | 'dark' | 'system';

export const HISTORY_STORAGE_KEY = 'alta_performance_habits_by_date';

// Format Date object to YYYY-MM-DD in local time
export function toDateKey(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

// Parse YYYY-MM-DD local string to Date object
export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Add or subtract days from a YYYY-MM-DD key
export function addDaysKey(key: string, days: number): string {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

// Compute 7 days of week containing refDateKey (Mon..Sun)
export function getWeekDateKeys(refDateKey: string): string[] {
  const refObj = parseDateKey(refDateKey);
  const dayOfWeekIndex = (refObj.getDay() + 6) % 7; // Mon=0 .. Sun=6
  const mondayObj = new Date(refObj);
  mondayObj.setDate(mondayObj.getDate() - dayOfWeekIndex);

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(mondayObj);
    d.setDate(d.getDate() + i);
    return toDateKey(d);
  });
}

// Calculate dynamic streak counting backwards from today
export function calculateHabitStreak(
  habitId: string,
  historyMap: Record<string, Record<string, boolean>>,
  todayKey: string
): number {
  let streak = 0;
  let cur = parseDateKey(todayKey);

  const curKey = toDateKey(cur);
  const isTodayDone = !!historyMap[curKey]?.[habitId];

  if (!isTodayDone) {
    cur.setDate(cur.getDate() - 1);
    const yesterdayKey = toDateKey(cur);
    if (!historyMap[yesterdayKey]?.[habitId]) {
      return 0;
    }
  }

  while (true) {
    const k = toDateKey(cur);
    if (historyMap[k]?.[habitId]) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

// Migration & unification function
export function migrateAndLoadHabitsByDate(
  todayKey: string,
  baseHabits: typeof initialHabits
): { habitsByDate: Record<string, Record<string, boolean>>; baseHabitList: typeof initialHabits } {
  let storedByDate: Record<string, Record<string, boolean>> = {};
  let appDataHabits: typeof initialHabits | undefined = undefined;

  if (typeof localStorage !== 'undefined') {
    try {
      const rawByDate = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (rawByDate) {
        storedByDate = JSON.parse(rawByDate);
      }
    } catch (e) {
      console.error('Erro ao ler alta_performance_habits_by_date:', e);
    }

    try {
      const rawAppData = localStorage.getItem(APP_DATA_V2_KEY) || localStorage.getItem('alta-performance-app-data');
      if (rawAppData) {
        const parsed = JSON.parse(rawAppData);
        if (Array.isArray(parsed.habits) && parsed.habits.length > 0) {
          appDataHabits = parsed.habits;
        }
      }
    } catch (e) {
      console.error('Erro ao ler alta-performance-app-data:', e);
    }
  }

  const baseHabitList = appDataHabits && appDataHabits.length > 0 ? appDataHabits : baseHabits;
  const merged: Record<string, Record<string, boolean>> = { ...storedByDate };
  const currentWeekKeys = getWeekDateKeys(todayKey);

  baseHabitList.forEach(h => {
    // 1. Merge today
    if (!merged[todayKey]) merged[todayKey] = {};
    const fromByDateToday = !!storedByDate[todayKey]?.[h.id];
    const fromAppDataToday = !!h.completedToday || (Array.isArray(h.completedDays) && !!h.completedDays[6]);
    merged[todayKey][h.id] = fromByDateToday || fromAppDataToday;

    // 2. Merge week days from completedDays if missing in storedByDate
    if (Array.isArray(h.completedDays)) {
      currentWeekKeys.forEach((weekKey, idx) => {
        if (!merged[weekKey]) merged[weekKey] = {};
        const fromByDateDay = !!storedByDate[weekKey]?.[h.id];
        const fromAppDataDay = !!h.completedDays[idx];
        merged[weekKey][h.id] = fromByDateDay || fromAppDataDay;
      });
    }

    // 3. Preserve past streak days so streak is not zeroed out
    const initialStreak = h.streak || 0;
    for (let s = 0; s < Math.max(14, initialStreak); s++) {
      const pastKey = addDaysKey(todayKey, -s);
      if (!merged[pastKey]) merged[pastKey] = {};
      if (merged[pastKey][h.id] === undefined) {
        if (s < initialStreak) {
          merged[pastKey][h.id] = true;
        } else {
          merged[pastKey][h.id] = false;
        }
      }
    }
  });

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(merged));
    } catch (e) {
      console.error('Erro ao salvar alta_performance_habits_by_date unificado:', e);
    }
  }

  return { habitsByDate: merged, baseHabitList };
}

interface AppContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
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
  studyDays: StudyDayItem[];
  selectedStudyDayNumber: number;
  currentStudyDayNumber: number;
  setSelectedStudyDayNumber: (dayNumber: number) => void;
  updateStudyDayField: (dayNumber: number, field: keyof StudyFormFields, value: string) => void;
  updateStudyDayBlockStatus: (dayNumber: number, block: 'reading' | 'communication' | 'review', status: BlockStatus) => void;
  updateStudyDayItem: (updatedDay: StudyDayItem) => void;
  resetAllStudyDaysToDay1: () => boolean;
  cycleNumber: number;
  cycleId: string;
  cycleArchives: CycleArchive[];
  storageError: string;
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
  habitsByDate: Record<string, Record<string, boolean>>;
  toggleHabitToday: (id: string) => void;
  toggleHabitDay: (id: string, dayIndex: number) => void;
  toggleHabitForDateKey: (id: string, dateKey: string) => void;
  resetAllHabitsChecks: () => void;
  checkAllHabitsChecks: () => void;
  checkAllForSelectedDate: (dateKey: string) => void;
  clearAllForSelectedDate: (dateKey: string) => void;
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

const THEME_STORAGE_KEY = 'alta-performance-theme';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
  const [boot] = useState(() => { try { return {cycle:openStudyCycle(localStorage), error:''}; } catch(e) { return {cycle:null, error:e instanceof Error?e.message:String(e)}; } });
  if (!boot.cycle) return <main className='max-w-xl mx-auto p-8'><h1 className='text-2xl font-bold'>Histórico protegido</h1><p>Não foi possível preparar o novo ciclo. Nenhum registro antigo foi apagado. Libere espaço no navegador ou exporte seus registros antes de tentar novamente.</p><p>{boot.error}</p><button onClick={()=>location.reload()} className='mt-4 p-3 rounded bg-orange-500 text-white'>Tentar novamente</button></main>;
  return <AppProviderReady initialCycle={boot.cycle}>{children}</AppProviderReady>;
};
const AppProviderReady: React.FC<{ children: React.ReactNode; initialCycle: StudyCycle }> = ({ children, initialCycle }) => {
  const [storageError,setStorageError] = useState('');
  const [cycleArchives,setCycleArchives] = useState(()=>listStudyArchives(localStorage));
  const [storedApp] = useState(()=>{try{return JSON.parse(localStorage.getItem(APP_DATA_V2_KEY)||localStorage.getItem('alta-performance-app-data')||'{}')}catch{return {}}});
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved;
      }
    } catch (e) {
      console.error('Error reading theme from localStorage:', e);
    }
    return 'system';
  });

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      let isDark = false;
      if (theme === 'dark') {
        isDark = true;
      } else if (theme === 'light') {
        isDark = false;
      } else {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }

      if (isDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = () => {
      if (theme === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [theme]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (e) {
      console.error('Error saving theme to localStorage:', e);
    }
  };

  const [activeTab, setActiveTab] = useState<NavigationTab>('today');
  const [profile, setUser] = useState<UserProfile>(storedApp.user || initialProfile);
  const [goal90Days, setGoal90Days] = useState<Goal90Days>(storedApp.goal90Days || initialGoal90Days);
  const [tasks, setTasks] = useState<Task[]>(storedApp.tasks || initialTasks);

  const [cycle,setCycle] = useState<StudyCycle>(initialCycle);
  const studyDays=cycle.days;
  const currentStudyDayNumber=currentDayNumber(studyDays);
  const [selectedStudyDayNumber,setSelectedStudyDayNumber]=useState(currentStudyDayNumber);
  const setStudyDays=(update:(prev:StudyDayItem[])=>StudyDayItem[])=>setCycle(prev=>{
    const days=update(prev.days);
    const current=currentDayNumber(days);
    return {...prev,days:days.map(d=>({...d,isCurrentDay:d.dayNumber===current}))};
  });
  useEffect(()=>{try{persistStudyCycle(localStorage,cycle);setStorageError('')}catch{setStorageError('Não foi possível salvar o ciclo. Exporte um backup antes de fechar esta página.');}},[cycle]);
  useEffect(()=>{setSelectedStudyDayNumber(currentStudyDayNumber)},[currentStudyDayNumber]);
  const user:UserProfile={...profile,currentStreak:0,bestStreak:0,totalHoursStudied:0,overallPerformance:Math.round(studyDays.filter(d=>d.overallStatus==='completed').length/studyDays.length*100)};
  const completedDates=new Set(studyDays.filter(d=>d.overallStatus==='completed'&&d.date).map(d=>d.date!));
  let streakDate=new Date(); if(!completedDates.has(toDateKey(streakDate)))streakDate.setDate(streakDate.getDate()-1); while(completedDates.has(toDateKey(streakDate))){user.currentStreak++;streakDate.setDate(streakDate.getDate()-1);} user.bestStreak=user.currentStreak;
  const currentDay=studyDays.find(d=>d.dayNumber===currentStudyDayNumber)!;
  const dailyBlocks:DailyBlock[]=initialDailyBlocks.map(b=>({...b,subtitle: b.category==='study'?currentDay.pagesRange+' • '+currentDay.title:b.category==='communication'?'Explicação de 5 minutos • '+currentDay.title:'Recuperação ativa e flashcards • Dia '+currentStudyDayNumber,completed:(b.category==='study'?currentDay.readingStatus:b.category==='communication'?currentDay.communicationStatus:currentDay.reviewStatus)==='completed'}));

  const updateStudyDayField = (dayNumber: number, field: keyof StudyFormFields, value: string) => {
    setStudyDays(prevDays =>
      prevDays.map(d => {
        if (d.dayNumber !== dayNumber) return d;
        const newAnswers = { ...d.answers, [field]: value };
        const updated = {
          ...d,
          answers: newAnswers,
          practicalApplication: newAnswers.acao24Horas || d.practicalApplication,
          difficulties: newAnswers.dificuldadesLeitura || d.difficulties
        };
        return recalcStudyDay(updated);
      })
    );
  };

  const updateStudyDayItem = (updatedDay: StudyDayItem) => {
    setStudyDays(prevDays =>
      prevDays.map(d => {
        if (d.dayNumber !== updatedDay.dayNumber) return d;
        return recalcStudyDay(updatedDay);
      })
    );
  };

  const resetAllStudyDaysToDay1=()=>{
    try { const next=restartStudyCycle(localStorage,cycle);setCycle(next);setSelectedStudyDayNumber(1);setCycleArchives(listStudyArchives(localStorage));setStorageError('');return true; }
    catch(e){setStorageError('Reinício cancelado: não foi possível arquivar o ciclo. Seus dados foram preservados.');return false;}
  };
  const updateStudyDayBlockStatus=(_dayNumber:number,_block:'reading'|'communication'|'review',_status:BlockStatus)=>{
    // Completion is computed from evidence rather than a manual status toggle.
  };

  const selectedDayItem = studyDays.find(d => d.dayNumber === selectedStudyDayNumber) || studyDays[studyDays.length - 1];
  const completedBlocksCount = [
    selectedDayItem.readingStatus,
    selectedDayItem.communicationStatus,
    selectedDayItem.reviewStatus
  ].filter(s => s === 'completed').length;
  const progressPercentage = Math.round((completedBlocksCount / 3) * 100);

  const studyData: StudyDayData = {
    dayNumber: selectedDayItem.dayNumber,
    bookTitle: selectedDayItem.bookTitle,
    author: selectedDayItem.author,
    pagesRange: selectedDayItem.pagesRange,
    progressPercentage,
    centralIdea: selectedDayItem.title,
    blockMap: initialStudyDay.blockMap,
    deepStudySections: selectedDayItem.deepStudySections || initialStudyDay.deepStudySections,
    savedQuotes: [],
    reflectionQuestions: selectedDayItem.reflectionQuestions || [],
    exercises: selectedDayItem.exercises || [],
    fieldMission: selectedDayItem.practicalApplications?.[0]?.principle || selectedDayItem.nextAction,
    extractedTasks: [],
    connectedBooks: [],
    appIdeas: selectedDayItem.appIdeas || []
  };

  const [communicationSession, setCommunicationSession] = useState<CommunicationSession>(initialCommunicationSession);
  const [flashcards, setFlashcards] = useState<Flashcard[]>(initialFlashcards);
  const [quizzes, setQuizzes] = useState<ActiveRecallQuiz[]>(initialQuizzes);
  const todayKey = toDateKey(new Date());

  const [baseHabitList, setBaseHabitList] = useState<typeof initialHabits>(() => {
    const { baseHabitList } = migrateAndLoadHabitsByDate(todayKey, initialHabits);
    return baseHabitList;
  });

  const [habitsByDate, setHabitsByDate] = useState<Record<string, Record<string, boolean>>>(() => {
    const { habitsByDate } = migrateAndLoadHabitsByDate(todayKey, initialHabits);
    return habitsByDate;
  });

  useEffect(() => {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(habitsByDate));
      } catch (e) {
        console.error('Erro ao salvar alta_performance_habits_by_date no localStorage:', e);
      }
    }
  }, [habitsByDate]);

  const currentWeekKeys = getWeekDateKeys(todayKey);

  const habits = baseHabitList.map(h => {
    const completedToday = !!habitsByDate[todayKey]?.[h.id];
    const streak = calculateHabitStreak(h.id, habitsByDate, todayKey);
    const completedDays = currentWeekKeys.map(wk => !!habitsByDate[wk]?.[h.id]);
    return {
      ...h,
      completedToday,
      completedDays,
      streak,
      bestStreak: Math.max(h.bestStreak || 0, streak)
    };
  });

  const [projects, setProjects] = useState<Project[]>(storedApp.projects || initialProjects);
  const [healthMetrics, setHealthMetrics] = useState<HealthMetrics>(storedApp.healthMetrics || initialHealthMetrics);
  const [weeklyReview, setWeeklyReview] = useState<WeeklyReview>(storedApp.weeklyReview || initialWeeklyReview);

  useEffect(() => {
    const currentState = {
      user,
      goal90Days,
      dailyBlocks,
      tasks,
      studyData,
      studyDays,
      selectedStudyDayNumber,
      currentStudyDayNumber,
      communicationSession,
      flashcards,
      quizzes,
      habits,
      projects,
      healthMetrics,
      weeklyReview
    };

    if (typeof window !== 'undefined') {
      (window as any).__ALTA_PERFORMANCE_STATE__ = currentState;
      try {
        localStorage.setItem(APP_DATA_V2_KEY, JSON.stringify(currentState));
      } catch (e) {
        console.error('Erro ao salvar alta-performance-app-data no localStorage:', e);
      }
    }
  }, [
    profile,
    goal90Days,
    dailyBlocks,
    tasks,
    studyData,
    studyDays,
    selectedStudyDayNumber,
    currentStudyDayNumber,
    communicationSession,
    flashcards,
    quizzes,
    habits,
    projects,
    healthMetrics,
    weeklyReview
  ]);
  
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
    const block=dailyBlocks.find(b=>b.id===id); if(block){setSelectedStudyDayNumber(currentStudyDayNumber);setActiveTab(block.category==='study'?'study':block.category==='communication'?'communication':'review');}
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
    setStudyDays(prevDays =>
      prevDays.map(d => {
        if (d.dayNumber !== selectedStudyDayNumber) return d;
        const currentQs = d.reflectionQuestions || initialStudyDay.reflectionQuestions;
        return {
          ...d,
          reflectionQuestions: currentQs.map(q => q.id === questionId ? { ...q, answer } : q)
        };
      })
    );
  };

  const updateExerciseInput = (exerciseId: string, input: string) => {
    setStudyDays(prevDays =>
      prevDays.map(d => {
        if (d.dayNumber !== selectedStudyDayNumber) return d;
        const currentExs = d.exercises || initialStudyDay.exercises;
        return {
          ...d,
          exercises: currentExs.map(ex => ex.id === exerciseId ? { ...ex, userInput: input } : ex)
        };
      })
    );
  };

  const addAppIdea = (idea: string) => {
    if (!idea.trim()) return;
    setStudyDays(prevDays =>
      prevDays.map(d => {
        if (d.dayNumber !== selectedStudyDayNumber) return d;
        const currentIdeas = d.appIdeas || initialStudyDay.appIdeas;
        return {
          ...d,
          appIdeas: [...currentIdeas, idea.trim()]
        };
      })
    );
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

  const toggleHabitForDateKey = (id: string, dateKey: string) => {
    setHabitsByDate(prev => {
      const currentDay = prev[dateKey] || {};
      const newStatus = !currentDay[id];
      const updatedDay = { ...currentDay, [id]: newStatus };
      return { ...prev, [dateKey]: updatedDay };
    });
  };

  const toggleHabitToday = (id: string) => {
    toggleHabitForDateKey(id, todayKey);
  };

  const toggleHabitDay = (id: string, dayIndex: number) => {
    const wk = currentWeekKeys[dayIndex];
    if (wk) {
      toggleHabitForDateKey(id, wk);
    }
  };

  const checkAllForSelectedDate = (dateKey: string) => {
    setHabitsByDate(prev => {
      const updatedDay: Record<string, boolean> = {};
      baseHabitList.forEach(h => {
        updatedDay[h.id] = true;
      });
      return { ...prev, [dateKey]: updatedDay };
    });
  };

  const clearAllForSelectedDate = (dateKey: string) => {
    setHabitsByDate(prev => {
      const updatedDay: Record<string, boolean> = {};
      baseHabitList.forEach(h => {
        updatedDay[h.id] = false;
      });
      return { ...prev, [dateKey]: updatedDay };
    });
  };

  const resetAllHabitsChecks = () => {
    clearAllForSelectedDate(todayKey);
  };

  const checkAllHabitsChecks = () => {
    checkAllForSelectedDate(todayKey);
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
    setBaseHabitList(prev => [...prev, newH]);
    setHabitsByDate(prev => {
      const currentDay = prev[todayKey] || {};
      return {
        ...prev,
        [todayKey]: {
          ...currentDay,
          [newH.id]: true
        }
      };
    });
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
        theme,
        setTheme,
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
        studyDays,
        selectedStudyDayNumber,
        currentStudyDayNumber,
        setSelectedStudyDayNumber,
        updateStudyDayField,
        updateStudyDayBlockStatus,
        updateStudyDayItem,
        resetAllStudyDaysToDay1,
        cycleNumber: cycle.number,
        cycleId: cycle.id,
        cycleArchives,
        storageError,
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
        habitsByDate,
        toggleHabitToday,
        toggleHabitDay,
        toggleHabitForDateKey,
        resetAllHabitsChecks,
        checkAllHabitsChecks,
        checkAllForSelectedDate,
        clearAllForSelectedDate,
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
