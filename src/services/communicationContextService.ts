import { initialCommunicationSession, initialStudyDay } from '../data/mockData';
import { CommunicationSession, StudyDayData } from '../types';

/**
 * Lê os dados reais do bloco de Comunicação salvos no aplicativo
 * e gera um contexto organizado em texto para o Assistente IA.
 */
export function buildCommunicationContext(): string {
  let comm: CommunicationSession = initialCommunicationSession;
  let studyData: StudyDayData = initialStudyDay;

  if (typeof localStorage !== 'undefined') {
    try {
      const savedAppData = localStorage.getItem('alta-performance-app-data');
      if (savedAppData) {
        const parsed = JSON.parse(savedAppData);
        if (parsed.communicationSession) {
          comm = parsed.communicationSession;
        }
        if (parsed.studyData) {
          studyData = parsed.studyData;
        }
      }
    } catch (e) {
      console.error('Erro ao ler alta-performance-app-data:', e);
    }
  }

  if (typeof window !== 'undefined' && (window as any).__ALTA_PERFORMANCE_STATE__) {
    const state = (window as any).__ALTA_PERFORMANCE_STATE__;
    if (state.communicationSession) {
      comm = state.communicationSession;
    }
    if (state.studyData) {
      studyData = state.studyData;
    }
  }

  // 1. Conteúdo ou páginas trabalhadas
  const pages = studyData.pagesRange
    ? studyData.pagesRange.replace(/Páginas\s*/i, 'Páginas ')
    : 'Páginas 31 a 40';

  // 2. Duração prevista / Meta
  const meta = "Explicação de 5 minutos com as próprias palavras";

  // 3. Tentativa inicial
  const isAttempt1Done = !!(comm.attempt1Notes && comm.attempt1Notes.trim().length > 0);
  const attempt1Status = isAttempt1Done ? "Concluída" : "Não concluída";

  // 4. Tentativa final
  const isFinalAttemptDone = !!(comm.finalAttemptNotes && comm.finalAttemptNotes.trim().length > 0);
  const finalAttemptStatus = isFinalAttemptDone ? "Concluída" : "Não concluída";

  // 15. Áudio gravado (status)
  let audioStatus = "Não gravado";
  if (comm.recordedDurationSeconds && comm.recordedDurationSeconds > 0) {
    audioStatus = "Gravado";
  } else if (typeof window !== 'undefined' && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) {
    audioStatus = "Indisponível";
  }

  // 6, 7, 8. Avaliações (Clareza, Objetividade, Confiança)
  const evalObj = comm.selfEvaluation;
  const clarityStr = evalObj && typeof evalObj.clarity === 'number'
    ? `${Math.round(evalObj.clarity / 10)} de 10 (${evalObj.clarity}%)`
    : "Não registrado";

  const objectivityStr = evalObj && typeof evalObj.objectivity === 'number'
    ? `${Math.round(evalObj.objectivity / 10)} de 10 (${evalObj.objectivity}%)`
    : "Não registrado";

  const confidenceStr = evalObj && typeof evalObj.confidence === 'number'
    ? `${Math.round(evalObj.confidence / 10)} de 10 (${evalObj.confidence}%)`
    : "Não registrado";

  // 9. Fidelidade ao conteúdo
  const fidelityStr = comm.objective ? `Focado no objetivo: "${comm.objective}"` : "Não registrado";

  // 10. Storytelling
  const storytellingStr = "Não registrado";

  // 11. Pontos fortes
  const strengthsList: string[] = [];
  if (comm.attempt1Notes && comm.attempt1Notes.includes('Boa')) {
    strengthsList.push("Boa entonação e pausas conscientes");
  }
  if (comm.finalAttemptNotes) {
    strengthsList.push("Excelente ritmo e alta energia com postura de autoridade");
  }
  if (strengthsList.length === 0) {
    if (comm.attempt1Notes) strengthsList.push(comm.attempt1Notes.trim());
    else strengthsList.push("Não registrado");
  }

  // 12. Pontos a corrigir
  const correctionsList: string[] = [];
  if (comm.corrections && comm.corrections.trim().length > 0) {
    const items = comm.corrections.split('.').map(s => s.trim()).filter(Boolean);
    items.forEach(it => correctionsList.push(it));
  } else {
    correctionsList.push("Não registrado");
  }

  // 13. Dificuldades relatadas
  const difficulties = comm.attempt1Notes && comm.attempt1Notes.trim().length > 0
    ? comm.attempt1Notes.trim()
    : "Não registrado";

  // 14. Próxima ação
  let nextAction = "Realizar a tentativa inicial";
  if (isAttempt1Done && !isFinalAttemptDone) {
    nextAction = "Refazer a explicação final";
  } else if (isAttempt1Done && isFinalAttemptDone) {
    nextAction = "Prática de comunicação concluída";
  }

  // 5. Texto, Roteiro e Síntese registrada
  const scriptLines: string[] = [];
  if (comm.speechStructure && comm.speechStructure.length > 0) {
    comm.speechStructure.forEach(st => {
      scriptLines.push(`- Passo ${st.step} (${st.title}): ${st.description}${st.scriptNotes ? ` [Notas: ${st.scriptNotes}]` : ''}`);
    });
  }

  // 16. Data do registro
  const recordDate = comm.date || "Hoje";

  const lines: string[] = [];
  lines.push("COMUNICAÇÃO");
  lines.push("");
  lines.push("Conteúdo:");
  lines.push(pages);
  lines.push("");
  lines.push("Meta:");
  lines.push(meta);
  lines.push("");
  lines.push("Tentativa inicial:");
  lines.push(attempt1Status);
  lines.push("");
  lines.push("Tentativa final:");
  lines.push(finalAttemptStatus);
  lines.push("");
  lines.push("Áudio:");
  lines.push(audioStatus);
  lines.push("");
  lines.push("Clareza:");
  lines.push(clarityStr);
  lines.push("");
  lines.push("Objetividade:");
  lines.push(objectivityStr);
  lines.push("");
  lines.push("Confiança:");
  lines.push(confidenceStr);
  lines.push("");
  lines.push("Fidelidade ao conteúdo:");
  lines.push(fidelityStr);
  lines.push("");
  lines.push("Storytelling:");
  lines.push(storytellingStr);
  lines.push("");
  lines.push("Pontos fortes:");
  strengthsList.forEach(s => lines.push(`- ${s}`));
  lines.push("");
  lines.push("Pontos a corrigir:");
  correctionsList.forEach(c => lines.push(`- ${c}`));
  lines.push("");
  lines.push("Dificuldades relatadas:");
  lines.push(difficulties);
  lines.push("");
  lines.push("Próxima ação:");
  lines.push(nextAction);
  lines.push("");
  lines.push("Data do registro:");
  lines.push(recordDate);
  lines.push("");
  lines.push("Roteiro estruturado:");
  if (scriptLines.length > 0) {
    scriptLines.forEach(l => lines.push(l));
  } else {
    lines.push("- Não registrado");
  }
  lines.push("");
  lines.push("Notas da tentativa inicial:");
  lines.push(comm.attempt1Notes || "Não registrado");
  lines.push("");
  lines.push("Notas da tentativa final:");
  lines.push(comm.finalAttemptNotes || "Não registrado");

  return lines.join("\n");
}
