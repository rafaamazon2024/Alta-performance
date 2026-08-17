import { initialHabits } from '../data/mockData';
import {
  HISTORY_STORAGE_KEY,
  calculateHabitStreak,
  toDateKey,
  addDaysKey
} from '../context/AppContext';

function formatDDMM(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}`;
  }
  return dateKey;
}

/**
 * Lê os dados reais de hábitos salvos por data (mesma fonte do AppContext, Hoje e Matriz)
 * e gera um contexto organizado e legível em texto para o Assistente IA.
 */
export function buildHabitContext(): string {
  const todayKey = toDateKey(new Date());

  let historyMap: Record<string, Record<string, boolean>> = {};
  let habitsList = initialHabits;

  if (typeof localStorage !== 'undefined') {
    try {
      const rawByDate = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (rawByDate) {
        historyMap = JSON.parse(rawByDate);
      }
    } catch (e) {
      console.error('Erro ao ler alta_performance_habits_by_date:', e);
    }

    try {
      const rawAppData = localStorage.getItem('alta-performance-app-data');
      if (rawAppData) {
        const parsed = JSON.parse(rawAppData);
        if (Array.isArray(parsed.habits) && parsed.habits.length > 0) {
          habitsList = parsed.habits;
        }
      }
    } catch (e) {
      console.error('Erro ao ler alta-performance-app-data:', e);
    }
  }

  if (typeof window !== 'undefined' && (window as any).__ALTA_PERFORMANCE_STATE__?.habits) {
    habitsList = (window as any).__ALTA_PERFORMANCE_STATE__.habits;
  }

  if (!habitsList || habitsList.length === 0) {
    return `HÁBITOS\nData atual: ${todayKey}\n\nNenhum hábito registrado.`;
  }

  // 1. Hábitos de hoje
  const todayRecords = historyMap[todayKey] || {};
  const completedToday: string[] = [];
  const pendingToday: string[] = [];

  habitsList.forEach(h => {
    const isCompleted = !!todayRecords[h.id];
    if (isCompleted) {
      completedToday.push(h.name);
    } else {
      pendingToday.push(h.name);
    }
  });

  const totalPlanned = habitsList.length;
  const totalCompleted = completedToday.length;
  const pctToday = totalPlanned > 0 ? Math.round((totalCompleted / totalPlanned) * 100) : 0;

  // 2. Histórico dos últimos 7 dias (do dia de hoje - 6 até hoje)
  const last7DaysKeys: string[] = [];
  for (let i = 6; i >= 0; i--) {
    last7DaysKeys.push(addDaysKey(todayKey, -i));
  }

  const history7DaysLines: string[] = [];
  last7DaysKeys.forEach(key => {
    const ddmm = formatDDMM(key);
    const dayRecords = historyMap[key];
    if (!dayRecords) {
      history7DaysLines.push(`- ${ddmm}: Não registrado`);
    } else {
      const done = habitsList.filter(h => !!dayRecords[h.id]).length;
      history7DaysLines.push(`- ${ddmm}: ${done} de ${totalPlanned}`);
    }
  });

  // 3. Streaks reais de cada hábito
  const streakLines: string[] = [];
  habitsList.forEach(h => {
    const streak = calculateHabitStreak(h.id, historyMap, todayKey);
    streakLines.push(`- ${h.name}: ${streak} ${streak === 1 ? 'dia' : 'dias'}`);
  });

  // 4. Dias sem registro nos últimos 7 dias por hábito
  const unrecordedLines: string[] = [];
  habitsList.forEach(h => {
    const unrecordedDates: string[] = [];
    last7DaysKeys.forEach(key => {
      const isDone = !!historyMap[key]?.[h.id];
      if (!isDone) {
        unrecordedDates.push(formatDDMM(key));
      }
    });

    if (unrecordedDates.length > 0) {
      unrecordedLines.push(`- ${h.name}: sem registro nos dias ${unrecordedDates.join(', ')}`);
    }
  });

  const lines: string[] = [];
  lines.push('HÁBITOS');
  lines.push(`Data atual: ${todayKey}`);
  lines.push('');

  lines.push('Concluídos hoje:');
  if (completedToday.length > 0) {
    completedToday.forEach(name => lines.push(`- ${name}`));
  } else {
    lines.push('- Nenhum');
  }
  lines.push('');

  lines.push('Pendentes hoje:');
  if (pendingToday.length > 0) {
    pendingToday.forEach(name => lines.push(`- ${name}`));
  } else {
    lines.push('- Nenhum');
  }
  lines.push('');

  lines.push('Progresso de hoje:');
  lines.push(`${totalCompleted} de ${totalPlanned} hábitos concluídos (${pctToday}%)`);
  lines.push('');

  lines.push('Últimos 7 dias:');
  history7DaysLines.forEach(l => lines.push(l));
  lines.push('');

  lines.push('Streaks:');
  streakLines.forEach(l => lines.push(l));
  lines.push('');

  lines.push('Dias sem registro nos últimos 7 dias:');
  if (unrecordedLines.length > 0) {
    unrecordedLines.forEach(l => lines.push(l));
  } else {
    lines.push('- Todos os hábitos foram concluídos nos últimos 7 dias.');
  }

  return lines.join('\n');
}
