import {
  UserProfile,
  Goal90Days,
  DailyBlock,
  Habit,
  Task,
  StudyDayData,
  CommunicationSession,
  Flashcard,
  ActiveRecallQuiz,
  Project,
  HealthMetrics,
  WeeklyReview
} from '../types';

export const initialProfile: UserProfile = {
  name: "Rafael Araújo",
  role: "Empreendedor de Alta Performance",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  currentStreak: 14,
  bestStreak: 28,
  totalHoursStudied: 42,
  overallPerformance: 88,
};

export const initialGoal90Days: Goal90Days = {
  title: "Fechar 4 contratos de R$2.500",
  targetDate: "30 de Setembro de 2026",
  daysRemaining: 58,
  progressPercentage: 35,
  keyResults: [
    { id: "kr1", description: "Mapear 30 prospectos qualificados no nicho-alvo", completed: true },
    { id: "kr2", description: "Realizar 12 reuniões de apresentação comercial", completed: true },
    { id: "kr3", description: "Enviar 8 propostas comerciais customizadas", completed: false },
    { id: "kr4", description: "Assinar 4 contratos fechados de R$2.500/mês", completed: false },
  ]
};

export const initialDailyBlocks: DailyBlock[] = [
  {
    id: "b1",
    title: "Leitura e aplicação",
    subtitle: "Páginas 21 a 30 • Neuroplasticidade e Padrões Mentais",
    durationMinutes: 40,
    completed: true,
    iconName: "BookOpen",
    category: "study"
  },
  {
    id: "b2",
    title: "Comunicação",
    subtitle: "Prática do pitch de 3 minutos e síntese em voz alta",
    durationMinutes: 40,
    completed: false,
    iconName: "Mic",
    category: "communication"
  },
  {
    id: "b3",
    title: "Memorização e revisão",
    subtitle: "Flashcards de 24h e 7 dias • Recuperação Ativa",
    durationMinutes: 40,
    completed: false,
    iconName: "BrainCircuit",
    category: "review"
  }
];

export const initialTasks: Task[] = [
  { id: "t1", title: "Ler 10 páginas do bloco do dia (Pág. 21-30)", category: "estudo", completed: true, priority: "alta" },
  { id: "t2", title: "Explicar a ideia central do bloco em voz alta", category: "comunicacao", completed: false, priority: "alta" },
  { id: "t3", title: "Revisar 5 ideias-chave nos flashcards de 24h", category: "hoje", completed: false, priority: "media" },
  { id: "t4", title: "Enviar proposta para cliente modelo da Expansão Comercial", category: "projeto", completed: false, priority: "alta" },
  { id: "t5", title: "Completar treino de força + 20min de cardio", category: "hoje", completed: true, priority: "media" },
];

export const initialStudyDay: StudyDayData = {
  dayNumber: 2,
  bookTitle: "Quem Pensa Enriquece — Edição de Alta Performance",
  author: "Napoleon Hill & Análise Prática",
  pagesRange: "Páginas 21 a 30",
  progressPercentage: 20,
  centralIdea: "Pensamentos repetidos se tornam padrões neurais fixos e direcionam a ação automática.",
  blockMap: [
    "Neuroplasticidade e Recompaginação Mental",
    "Técnica de Visualização Intencional",
    "Os Seis Passos Práticos da Meta Definida",
    "Método Joel Jota de Leitura com Caneta na Mão"
  ],
  deepStudySections: [
    {
      id: "ds1",
      pageRange: "Páginas 21-23",
      title: "O Mecanismo Fisiológico do Hábito e Neuroplasticidade",
      content: "O cérebro busca atalhos energéticos ativando sinapses consolidadas. Quando repetimos uma ideia com alta carga emocional, criamos autoestradas neurais. A disciplina não é força de vontade bruta, é a construção repetida de circuitos de menor resistência.",
      keyTakeaway: "Substitua o esforço de decisão por rotinas pré-programadas."
    },
    {
      id: "ds2",
      pageRange: "Páginas 24-26",
      title: "Visualização com Engajamento Sensorial Completo",
      content: "Visualizar não é sonhar acordado; é simular neurologicamente a execução. Ao projetar o resultado final e os cenários de superação dos obstáculos, o cérebro reduz a ansiedade de execução e aumenta o foco produtivo.",
      keyTakeaway: "Ensaie a execução antes de entrar em ação."
    },
    {
      id: "ds3",
      pageRange: "Páginas 27-30",
      title: "Análise dos 6 Passos e Aplicação em Vendas",
      content: "Transformando o desejo vago em clareza cirúrgica: 1. Quantia exata (R$2.500x4); 2. O que daremos em troca; 3. Data limite exata; 4. Plano definitivo; 5. Declaração escrita; 6. Leitura diária ao acordar e dormir.",
      keyTakeaway: "Clareza absoluta elimina a hesitação."
    }
  ],
  savedQuotes: [
    "O pensamento é a única força capaz de produzir riquezas tangíveis a partir da substância amorfa.",
    "Se você não dominar a sua mente, ela dominará você.",
    "Conhecimento não é poder; conhecimento aplicado com plano definido é poder."
  ],
  reflectionQuestions: [
    {
      id: "rq1",
      question: "Qual padrão de pensamento repetitivo está limitando meu progresso no fechamento de contratos?",
      answer: "A hesitação de ligar para clientes de ticket maior por receio da objeção de preço. Preciso focar no valor entregue."
    },
    {
      id: "rq2",
      question: "Como posso aplicar os 6 passos da meta hoje no meu projeto de Expansão Comercial?",
      answer: "Lendo a declaração de metas logo após o ritual da manhã e revisando os 30 prospectos cadastrados."
    }
  ],
  exercises: [
    {
      id: "ex1",
      title: "Exercício de Reescrita de Crença Limítrofe",
      instruction: "Escreva a crença limitante atual e converta-a em uma afirmação de ação focada em resultados:",
      userInput: "Crença Antiga: 'Clientes demoram para fechar R$2.500'. Afirmação Corrigida: 'Empresas sérias contratam soluções claras rapidamente por R$2.500 quando apresento ROI direto.'"
    },
    {
      id: "ex2",
      title: "Ensaio Mental de Objeções",
      instruction: "Descreva o cenário onde o prospecto diz 'Está caro' e como você contorna com autoridade:",
      userInput: "Agradeço e pergunto: 'Caro em relação a quê? Se economizarmos 15h da sua equipe por semana, em quanto tempo esse investimento se paga?'"
    }
  ],
  fieldMission: "Ler as 10 páginas anotando no caderno, explicar o bloco em 3 minutos em voz alta gravando o áudio e revisar as 5 ideias-chave nos flashcards.",
  extractedTasks: [
    { id: "et1", title: "Reescrever script de vendas com a objeção de preço resolvida", category: "comunicacao", completed: false, priority: "alta" },
    { id: "et2", title: "Gravar declaração dos 6 passos e ouvir ao acordar", category: "estudo", completed: true, priority: "media" }
  ],
  connectedBooks: [
    { title: "Hábitos Atômicos (James Clear)", relation: "Reforça como pequenas mudanças neurais de 1% geram resultados exponenciais ao longo de 90 dias." },
    { title: "As Armas da Persuasão (Robert Cialdini)", relation: "Fornece os gatilhos mentais para ancorar a oferta de R$2.500 no valor percebido." }
  ],
  appIdeas: [
    "Criar um assistente de ensaio mental onde o app sorteia objeções para responder ao vivo.",
    "Adicionar medição de cadência e clareza de voz na prática de comunicação."
  ]
};

export const initialCommunicationSession: CommunicationSession = {
  id: "comm_1",
  date: "Hoje",
  objective: "Explicar os padrões mentais e a lei da neuroplasticidade em 3 minutos para prospecção de vendas.",
  speechStructure: [
    { step: 1, title: "Abertura", description: "Ganchos forte: Você sabe por que 90% das pessoas não executam o que aprendem?", scriptNotes: "Começar direto sem introduções vazias. 'Sua mente aprendeu a adiar'." },
    { step: 2, title: "Ideia Principal", description: "Explicar neuroplasticidade e repetição de padrões neurais.", scriptNotes: "O cérebro pavimenta o caminho mais percorrido. Se você repete procrastinação, vira hábito." },
    { step: 3, title: "Exemplo Prático", description: "Analogia da trilha na floresta ou autoestrada.", scriptNotes: "Imagine caminhar na mata fechada vs rodovia asfaltada. O ritual diário constrói o asfalto." },
    { step: 4, title: "Aplicação Prática", description: "3 passos simples para aplicar na empresa ou rotina.", scriptNotes: "Blocos de 40 minutos, explicação imediata e checagem de progresso diária." },
    { step: 5, title: "Pergunta Final", description: "Chamada para ação transformadora.", scriptNotes: "Qual atalho mental você vai asfaltar ainda hoje?" }
  ],
  attempt1Notes: "Abertura um pouco vacilante na transição do minuto 1. Boa entonação e pausas conscientes.",
  selfEvaluation: {
    clarity: 82,
    objectivity: 76,
    confidence: 79
  },
  corrections: "Reduzir vícios de linguagem ('né', 'tipo') na transição do exemplo para a aplicação prática. Ser mais incisivo na pergunta final.",
  finalAttemptNotes: "Excelente ritmo! Concluído em 2 min 48 seg com alta energia e postura de autoridade.",
  recordedDurationSeconds: 168,
  status: 'in_progress'
};

export const initialFlashcards: Flashcard[] = [
  {
    id: "fc1",
    concept: "Neuroplasticidade",
    definition: "Capacidade fisiológica do cérebro de reorganizar conexões neurais e criar novos circuitos com base em aprendizado, repetição e experiência consciente.",
    bookSource: "Quem Pensa Enriquece (Pág. 22)",
    interval: "24h",
    nextReviewDate: "Hoje",
    difficulty: "medio",
    status: "pending"
  },
  {
    id: "fc2",
    concept: "Visualização Intencional",
    definition: "Simulação mental detalhada de uma ação e seus resultados com engajamento sensorial e emocional completo para preparar os circuitos motores e de foco.",
    bookSource: "Quem Pensa Enriquece (Pág. 25)",
    interval: "24h",
    nextReviewDate: "Hoje",
    difficulty: "facil",
    status: "pending"
  },
  {
    id: "fc3",
    concept: "Autodisciplina Sustentável",
    definition: "O domínio intencional das emoções e desejos imediatos através da clareza do propósito maior e rotinas automáticas de baixo custo cognitivo.",
    bookSource: "Hábitos Atômicos",
    interval: "7d",
    nextReviewDate: "Amanhã",
    difficulty: "facil",
    status: "reviewed"
  },
  {
    id: "fc4",
    concept: "Propósito Definido",
    definition: "A declaração clara, mensurável e com prazo do objetivo principal, impregnada na mente inconsciente através da repetição diária.",
    bookSource: "Quem Pensa Enriquece (Pág. 28)",
    interval: "30d",
    nextReviewDate: "Em 5 dias",
    difficulty: "facil",
    status: "reviewed"
  }
];

export const initialQuizzes: ActiveRecallQuiz[] = [
  {
    id: "q1",
    question: "Quais são os 3 pilares do ciclo de aprendizado em Alta Performance?",
    idealAnswer: "Aprender (leitura focada), Explicar (síntese ativa em voz alta) e Aplicar (missão de campo com prazos definidos)."
  },
  {
    id: "q2",
    question: "Por que a repetição de pensamentos gera padrões físicos no cérebro?",
    idealAnswer: "Devido ao murchamento de caminhos não usados e fortalecimento de bainhas de mielina em sinapses frequentemente ativadas."
  }
];

export const initialHabits: Habit[] = [
  { id: "h1", name: "Ritual da manhã", category: "Mental", streak: 14, bestStreak: 21, completedDays: [true, true, true, true, true, true, true], completedToday: true, targetDaysPerWeek: 7 },
  { id: "h2", name: "Leitura (10+ págs)", category: "Estudo", streak: 12, bestStreak: 18, completedDays: [true, true, true, true, true, true, false], completedToday: true, targetDaysPerWeek: 7 },
  { id: "h3", name: "Treino físico", category: "Saúde", streak: 5, bestStreak: 14, completedDays: [true, true, false, true, true, true, true], completedToday: true, targetDaysPerWeek: 5 },
  { id: "h4", name: "Meditação (10 min)", category: "Mental", streak: 8, bestStreak: 12, completedDays: [true, false, true, true, true, true, true], completedToday: true, targetDaysPerWeek: 6 },
  { id: "h5", name: "Sono regular (7h+)", category: "Saúde", streak: 4, bestStreak: 10, completedDays: [false, true, true, true, true, true, true], completedToday: true, targetDaysPerWeek: 7 },
  { id: "h6", name: "Água (3.0 Litros)", category: "Saúde", streak: 9, bestStreak: 15, completedDays: [true, true, true, true, true, true, false], completedToday: false, targetDaysPerWeek: 7 },
  { id: "h7", name: "Estudo & Síntese", category: "Carreira", streak: 11, bestStreak: 20, completedDays: [true, true, true, true, true, false, true], completedToday: true, targetDaysPerWeek: 6 },
  { id: "h8", name: "Trabalho Focado (Deep Work)", category: "Produtividade", streak: 14, bestStreak: 25, completedDays: [true, true, true, true, true, true, true], completedToday: true, targetDaysPerWeek: 5 },
];

export const initialProjects: Project[] = [
  {
    id: "p1",
    title: "Lançamento do Produto Digital",
    description: "Estruturação, produção de conteúdo e funil de vendas para a mentoria de Alta Performance.",
    status: "ativo",
    progressPercentage: 65,
    deadline: "15 de Agosto",
    priority: "alta",
    currentStage: "Validação do Script de Vendas e landing page",
    nextAction: "Gravar vídeo de apresentação de 5 minutos",
    relatedGoal: "Fechar 4 contratos de R$2.500",
    tasks: [
      { id: "pt1", title: "Definir matriz de oferta e entregáveis", category: "projeto", completed: true, priority: "alta" },
      { id: "pt2", title: "Desenhar página de captura em Tailwind", category: "projeto", completed: true, priority: "alta" },
      { id: "pt3", title: "Gravar pitch comercial em vídeo", category: "projeto", completed: false, priority: "alta" },
      { id: "pt4", title: "Configurar automação de e-mails", category: "projeto", completed: false, priority: "media" }
    ]
  },
  {
    id: "p2",
    title: "Expansão Comercial B2B",
    description: "Prospeção ativa de clientes corporativos para serviços de consultoria e treinamento.",
    status: "ativo",
    progressPercentage: 40,
    deadline: "30 de Setembro",
    priority: "alta",
    currentStage: "Agendamento de reuniões com tomadores de decisão",
    nextAction: "Enviar follow-up para 5 diretores em potencial",
    relatedGoal: "Fechar 4 contratos de R$2.500",
    tasks: [
      { id: "pt5", title: "Listar 30 diretores de RH e Operações", category: "projeto", completed: true, priority: "alta" },
      { id: "pt6", title: "Qualificar propostas com ROI estimado", category: "projeto", completed: false, priority: "alta" },
      { id: "pt7", title: "Realizar 12 apresentações comerciais", category: "projeto", completed: false, priority: "media" }
    ]
  },
  {
    id: "p3",
    title: "Marca Pessoal & Autoridade",
    description: "Publicação constante de sínteses e análises no LinkedIn e Instagram.",
    status: "ativo",
    progressPercentage: 80,
    deadline: "Contínuo",
    priority: "media",
    currentStage: "Linha editorial focada nos 5 pilares de performance",
    nextAction: "Escrever carrossel sobre a neuroplasticidade na prática",
    relatedGoal: "Geração de Inbound Leads",
    tasks: [
      { id: "pt8", title: "Gravar 3 reels de síntese de leitura", category: "projeto", completed: true, priority: "media" },
      { id: "pt9", title: "Publicar artigo no LinkedIn sobre revisão espaçada", category: "projeto", completed: false, priority: "baixa" }
    ]
  },
  {
    id: "p4",
    title: "Mapeamento da Linha de Produtos 2.0",
    description: "Planejamento para o próximo trimestre pós-fechamento dos 4 contratos.",
    status: "planejado",
    progressPercentage: 10,
    deadline: "1 de Novembro",
    priority: "baixa",
    currentStage: "Análise de mercado",
    nextAction: "Entrevistar clientes atuais",
    relatedGoal: "Escala do negócio",
    tasks: []
  }
];

export const initialHealthMetrics: HealthMetrics = {
  workoutToday: {
    title: "Musculação — Peito & Tríceps + Core",
    type: "Hipertrofia",
    durationMinutes: 50,
    completed: true,
  },
  cardioToday: {
    title: "Corrida Moderada Z2",
    durationMinutes: 20,
    completed: true,
  },
  weightKg: 78.5,
  targetWeightKg: 76.0,
  waterIntakeMl: 2250,
  targetWaterMl: 3000,
  sleepHours: 7.5,
  sleepQuality: "Alta (88% efiência)",
  mood: "Excelente",
  energyLevel: 9,
  nutritionSummary: {
    calories: 2350,
    proteinGrams: 175,
    carbsGrams: 210,
    fatGrams: 65,
  }
};

export const initialWeeklyReview: WeeklyReview = {
  weekNumber: 30,
  year: 2026,
  victories: [
    "Cumpridos 100% dos blocos de leitura e síntese durante 14 dias seguidos.",
    "Fechado 1º contrato teste no valor de R$2.500 no início da semana.",
    "Gravação de áudios de comunicação com clareza acima de 80%."
  ],
  learnings: [
    "Explicação em voz alta reduz em 50% o tempo para memorizar conceitos complexos.",
    "Treino físico logo pela manhã aumenta a capacidade de foco no bloco de leitura."
  ],
  challenges: [
    "Resistir a interrupções digitais no período das 14h às 16h.",
    "Aumentar o ritmo de envio de propostas comerciais de 2 para 4 por semana."
  ],
  observedPatterns: [
    "Dias em que atinjo 3L de água mantêm o nível de energia alto até as 20h.",
    "O sono abaixo de 7h prejudica a fluência da comunicação no dia seguinte."
  ],
  weakPoints: [
    "Consumo de telas perto do horário de dormir.",
    "Ainda hesitando em ligar para certos perfis de diretores sem recomendação prévia."
  ],
  adjustmentsNextWeek: [
    "Desligar notificações do celular às 21h30 rigorosamente.",
    "Agrupar as ligações de prospecção em um bloco de 90min na terça e quinta."
  ],
  nextGoals: [
    "Apresentar 3 novas propostas de R$2.500.",
    "Concluir a leitura do bloco 3 e manter 100% nos flashcards de 24h."
  ],
  radarMetrics: {
    focus: 88,
    discipline: 92,
    learning: 85,
    productivity: 90,
    health: 84
  },
  status: 'em_andamento'
};
