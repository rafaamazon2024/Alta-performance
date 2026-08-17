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
  currentStreak: 5,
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
  dayNumber: 3,
  bookTitle: "Padrões de Alta Performance",
  author: "Joel Jota",
  pagesRange: "Páginas 31 a 40",
  progressPercentage: 30,
  centralIdea: "Aprender, aplicar e sustentar a decisão",
  blockMap: [
    "A Descoberta do Esquecimento",
    "Escolha do Livro e Rotina de Leitura",
    "Método: Grifar, Registrar, Aplicar e Explicar",
    "A Fórmula Mágica e a Prática Antes da Teoria",
    "Sete Passos e Preparação da Atenção (Passo 1: Determinação)"
  ],
  deepStudySections: [
    {
      id: "ds1",
      pageRange: "Pág. 31",
      title: "Página 31 — A descoberta do esquecimento",
      content: "A retenção do conhecimento cai drasticamente se o aprendizado for passivo. Sem aplicação e prática ativa imediata, a maior parte do conteúdo lido é esquecida em pouco tempo.",
      keyTakeaway: "Combine leitura intencional com aplicação rápida para vencer a curva do esquecimento."
    },
    {
      id: "ds2",
      pageRange: "Pág. 32",
      title: "Página 32 — Escolher o livro e criar a rotina",
      content: "A escolha criteriosa do livro aliada à definição de um horário fixo e inegociável na agenda estabelece a base para o aprendizado consistente e diário.",
      keyTakeaway: "Escolha o livro certo e proteja seu bloco diário de leitura."
    },
    {
      id: "ds3",
      pageRange: "Pág. 33",
      title: "Página 33 — Grifar, registrar, aplicar e explicar",
      content: "O método em 4 etapas: grifar o essencial, registrar sínteses com suas próprias palavras, aplicar na prática do trabalho e explicar para alguém em voz alta.",
      keyTakeaway: "Explicar e aplicar o que aprendeu fixa o conhecimento e gera resultados reais."
    },
    {
      id: "ds4",
      pageRange: "Pág. 34",
      title: "Página 34 — Fechamento do método",
      content: "Consolidação das etapas de aprendizado ativo. Ao fechar a metodologia, a transição da leitura teórica para a execução torna-se fluida e automática.",
      keyTakeaway: "Siga o ciclo metodológico completo sem pular a fase de explicação."
    },
    {
      id: "ds5",
      pageRange: "Pág. 35",
      title: "Página 35 — Início de A Fórmula Mágica",
      content: "Introdução aos pilares fundamentais da Fórmula Mágica de Alta Performance: combinação de clareza, intenção, foco sustentado e repetição diária.",
      keyTakeaway: "Alta performance não é sorte, é a aplicação disciplinada da fórmula certa."
    },
    {
      id: "ds6",
      pageRange: "Pág. 36",
      title: "Página 36 — Participação do leitor",
      content: "A leitura reflexiva exige engajamento total. O leitor deve responder aos questionamentos do livro, fazer anotações de margem e atuar como agente do seu desenvolvimento.",
      keyTakeaway: "Involucre-se ativamente no texto para absorver cada lição."
    },
    {
      id: "ds7",
      pageRange: "Pág. 37",
      title: "Página 37 — Prática antes da teoria",
      content: "A ação prática direta gera clareza e contexto muito mais rápido do que o acúmulo exagerado de teoria sem execução.",
      keyTakeaway: "Priorize a experimentação prática no mundo real para validar os conceitos."
    },
    {
      id: "ds8",
      pageRange: "Pág. 38",
      title: "Página 38 — Sete passos e preparação da atenção",
      content: "Preparar a mente e o ambiente de trabalho eliminando ruídos e distrações garante estado de fluxo e absorção máxima durante o estudo.",
      keyTakeaway: "Prepare seu ambiente de atenção antes de iniciar qualquer tarefa complexa."
    },
    {
      id: "ds9",
      pageRange: "Pág. 39",
      title: "Página 39 — Passo 1: determinação",
      content: "O primeiro passo é a determinação inabalável. Tomar uma decisão firme e definitiva sustenta o foco quando surgem obstáculos.",
      keyTakeaway: "Tenha clareza do que quer e mantenha sua determinação inegociável."
    },
    {
      id: "ds10",
      pageRange: "Pág. 40",
      title: "Página 40 — Fechamento do passo 1 e início do passo 2",
      content: "Conclusão do compromisso com a determinação e transição para o Passo 2: planejamento e estruturação da ação organizada.",
      keyTakeaway: "Sustente a decisão do Passo 1 e advance para a estruturação do plano executivo."
    }
  ],
  savedQuotes: [
    "A retenção do conhecimento é fruto da aplicação imediata e não do mero acúmulo passivo.",
    "Aprender, aplicar e sustentar a decisão é o ciclo contínuo dos realizadores.",
    "A prática antes da teoria gera clareza instantânea para a execução de alta performance."
  ],
  reflectionQuestions: [
    {
      id: "rq1",
      question: "Qual aprendizado recente eu ainda não coloquei em prática por falta de determinação?",
      answer: "A aplicação imediata das sínteses e a explicação em voz alta logo após a leitura."
    },
    {
      id: "rq2",
      question: "Como posso preparar meu ambiente hoje para proteger minha atenção sem interrupções?",
      answer: "Ativando o modo foco no celular e bloqueando 40 minutos inegociáveis para estudo e síntese."
    }
  ],
  exercises: [
    {
      id: "ex1",
      title: "Exercício do Método: Grifar, Registrar, Aplicar e Explicar",
      instruction: "Escolha uma ideia das Páginas 31-40, registre a síntese e defina a ação prática para hoje:",
      userInput: "Síntese: Vencer o esquecimento explicando o conteúdo em 3 minutos. Ação: Gravar o resumo da leitura para fixação."
    },
    {
      id: "ex2",
      title: "Definição de Determinação (Passo 1)",
      instruction: "Escreva a decisão inegociável que você vai sustentar até o final desta semana:",
      userInput: "Sustentar a rotina diária de leitura e aplicação diária das 10 páginas sem falhar nenhum dia."
    }
  ],
  fieldMission: "Ler as páginas 31 a 40 de Padrões de Alta Performance, grifar os pontos principais, registrar as anotações, aplicar o Passo 1 de determinação e explicar em voz alta.",
  extractedTasks: [
    { id: "et1", title: "Gravar áudio de 3 minutos explicando o ciclo das págs. 31-40", category: "comunicacao", completed: false, priority: "alta" },
    { id: "et2", title: "Registrar no caderno as anotações do Passo 1: Determinação", category: "estudo", completed: true, priority: "media" }
  ],
  connectedBooks: [
    { title: "Hábitos Atômicos (James Clear)", relation: "Reforça a importância da criação da rotina diária e do ambiente sem distrações." },
    { title: "Foco (Daniel Goleman)", relation: "Complementa a preparação da atenção e a proteção do estado de foco profundo." }
  ],
  appIdeas: [
    "Criar um timer com lembrete para explicar em voz alta o que acabou de ser lido.",
    "Adicionar um checklist para marcar as 4 etapas: Grifar, Registrar, Aplicar e Explicar."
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
