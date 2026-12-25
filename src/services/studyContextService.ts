import { initialStudyDay } from '../data/mockData';
import { StudyDayData, StudyDayItem, StudyFormFields } from '../types';
import { openStudyCycle, currentDayNumber, freshStudyDays } from './studyCycleService';

const STUDY_STORAGE_KEY = 'alta-performance-estudo-dia-3';

const defaultFormValues: StudyFormFields = {
  necessidadeConcreta: "Aprender a aplicar e sustentar decisões sem perder retenção por esquecimento.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório, com celular em modo foco.",
  dificuldadesLeitura: "Dispersão ao ler conteúdos densos sem anotar ao mesmo tempo.",
  formaRegistro: "Anotação em tópicos no caderno e destaque com marca-texto.",
  formaExplicacao: "Gravação de áudio de 3 minutos explicando a lição com minhas próprias palavras.",
  ideiaPrincipal: "Aprender, aplicar e sustentar a decisão (vencer o esquecimento com ação imediata).",
  motivoImportancia: "Sem aplicação prática imediata, 90% do conhecimento do livro é perdido.",
  acao24Horas: "Gravar a explicação em áudio do resumo das páginas 31 a 40 hoje até às 18h.",
  acaoSeteDias: "Manter a rotina de 10 páginas diárias com grifo, registro e explicação por 7 dias seguidos.",
  evidenciaExecucao: "Áudios gravados e anotações concluídas no caderno de aplicação.",
  decisaoEscolhida: "Decisão inegociável de cumprir a leitura diária e o ciclo de aplicação.",
  ferramentasDisponiveis: "Livro Padrões de Alta Performance, caderno de anotações, caneta e aplicativo.",
  comportamentoDiario: "Ler 10 páginas, grifar, registrar, aplicar a ideia e explicar em voz alta."
};

/**
 * Lê os dados reais de Estudo salvos no aplicativo e gera um contexto organizado em texto para o Assistente IA.
 */
export function buildStudyContext(): string {
  let studyDays: StudyDayItem[]; try { studyDays=openStudyCycle(localStorage).days; } catch {studyDays=freshStudyDays();}
  let selectedDayNumber = currentDayNumber(studyDays);
  let currentProgressDayNumber = selectedDayNumber;
  let studyData: StudyDayData = initialStudyDay;

  if (typeof window !== 'undefined' && (window as any).__ALTA_PERFORMANCE_STATE__) {
    const state = (window as any).__ALTA_PERFORMANCE_STATE__;
    if (Array.isArray(state.studyDays) && state.studyDays.length > 0) {
      studyDays = state.studyDays;
    }
    if (state.selectedStudyDayNumber) {
      selectedDayNumber = state.selectedStudyDayNumber;
    }
    if (state.currentStudyDayNumber) {
      currentProgressDayNumber = state.currentStudyDayNumber;
    }
    if (state.studyData) {
      studyData = state.studyData;
    }
  }

  const selectedDay = studyDays.find(d => d.dayNumber === selectedDayNumber) || studyDays[studyDays.length - 1];
  const currentProgressDay = studyDays.find(d => d.dayNumber === currentProgressDayNumber) || studyDays[studyDays.length - 1];

  const formData: StudyFormFields = selectedDay.answers || defaultFormValues;

  // 1. Livro e Autores
  const bookTitle = selectedDay.bookTitle || "Padrões de Alta Performance";
  const bookAuthors = "Napoleon Hill, Fundação Napoleon Hill e Joel Jota";
  const fullBookString = `${bookTitle} — ${bookAuthors}`;

  // 2. Páginas atuais e meta
  const pagesRange = selectedDay.pagesRange || "Páginas 71 a 80";
  const dailyPageMeta = "10 páginas";

  // 3. Bloco e temas
  const currentTheme = selectedDay.title;

  // 4. Status dos blocos
  const formatStatus = (s: string) => s === 'completed' ? 'Concluído' : s === 'in_progress' ? 'Em andamento' : 'Pendente';
  const readingStatusText = formatStatus(selectedDay.readingStatus);
  const communicationStatusText = formatStatus(selectedDay.communicationStatus);
  const reviewStatusText = formatStatus(selectedDay.reviewStatus);

  const completedCount = [selectedDay.readingStatus, selectedDay.communicationStatus, selectedDay.reviewStatus].filter(s => s === 'completed').length;
  const dayProgress = `${completedCount} de 3 blocos concluídos`;

  // 5. Perguntas respondidas
  const questionsList = [
    { label: "Necessidade Concreta", value: formData.necessidadeConcreta },
    { label: "Horário e Ambiente", value: formData.horarioAmbiente },
    { label: "Dificuldades da Leitura", value: formData.dificuldadesLeitura },
    { label: "Forma de Registro", value: formData.formaRegistro },
    { label: "Forma de Explicação", value: formData.formaExplicacao },
    { label: "Ideia Principal", value: formData.ideiaPrincipal },
    { label: "Motivo da Importância", value: formData.motivoImportancia },
    { label: "Ação de 24 Horas", value: formData.acao24Horas },
    { label: "Ação de Sete Dias", value: formData.acaoSeteDias },
    { label: "Evidência de Execução", value: formData.evidenciaExecucao },
    { label: "Decisão Escolhida", value: formData.decisaoEscolhida },
    { label: "Ferramentas Disponíveis", value: formData.ferramentasDisponiveis },
    { label: "Comportamento Diário", value: formData.comportamentoDiario }
  ];

  let answeredCount = 0;
  let pendingCount = 0;
  const pendingLabels: string[] = [];

  questionsList.forEach(item => {
    if (item.value && item.value.trim().length > 0) {
      answeredCount++;
    } else {
      pendingCount++;
      pendingLabels.push(item.label);
    }
  });

  const nextStep = selectedDay.nextAction;

  const hasApp1 = formData.acao24Horas && formData.acao24Horas.trim();
  const hasApp2 = formData.acaoSeteDias && formData.acaoSeteDias.trim();
  const hasApp3 = formData.evidenciaExecucao && formData.evidenciaExecucao.trim();

  let practicalApps = "Não registrado";
  if (hasApp1 || hasApp2 || hasApp3) {
    const appsList: string[] = [];
    if (hasApp1) appsList.push(`Ação 24h: ${formData.acao24Horas.trim()}`);
    if (hasApp2) appsList.push(`Ação 7 dias: ${formData.acaoSeteDias.trim()}`);
    if (hasApp3) appsList.push(`Evidência: ${formData.evidenciaExecucao.trim()}`);
    practicalApps = appsList.join(' | ');
  }

  const difficulties = (formData.dificuldadesLeitura && formData.dificuldadesLeitura.trim())
    ? formData.dificuldadesLeitura.trim()
    : "Não registrado";

  // Montagem do texto legível e estruturado
  const lines: string[] = [];
  lines.push("HISTÓRICO E CONTEXTO DE ESTUDO");
  lines.push("");
  lines.push(`• Dia atualmente selecionado: Dia ${selectedDay.dayNumber}`);
  lines.push(`• Dia atual do progresso: Dia ${currentProgressDay.dayNumber} (páginas ${currentProgressDay.startPage} a ${currentProgressDay.endPage})`);
  lines.push(`• Páginas do dia selecionado: ${pagesRange}`);
  lines.push(`• Tema do dia: ${currentTheme}`);
  lines.push(`• Livro: ${fullBookString}`);
  lines.push("");
  lines.push("Status dos Blocos do Dia Selecionado:");
  lines.push(`- Leitura e Aplicação: ${readingStatusText}`);
  lines.push(`- Comunicação: ${communicationStatusText}`);
  lines.push(`- Memorização e Revisão: ${reviewStatusText}`);
  lines.push(`- Progresso geral do dia: ${dayProgress}`);
  lines.push("");
  lines.push("Próxima Ação:");
  lines.push(nextStep);
  lines.push("");
  lines.push("Perguntas e Respostas:");
  lines.push(`${answeredCount} respondidas, ${pendingCount} pendentes`);
  lines.push(`- Ideia Principal: ${formData.ideiaPrincipal.trim() || 'Não registrado'}`);
  lines.push(`- Necessidade Concreta: ${formData.necessidadeConcreta.trim() || 'Não registrado'}`);
  lines.push(`- Dificuldades: ${difficulties}`);
  lines.push(`- Aplicação Prática: ${practicalApps}`);

  return lines.join("\n");
}
