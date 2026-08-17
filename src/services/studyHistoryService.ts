import {
  StudyDayItem,
  StudyFormFields,
  BlockStatus,
  ComprehensionExercise,
  PracticalApplicationExercise,
  CommunicationExercise,
  ActiveRecallExercise,
  DayFlashcard,
  ScheduledReview,
  StudyDayContent
} from '../types';

export const STUDY_HISTORY_STORAGE_KEY = 'alta_performance_study_days_history';
export const CURRENT_STUDY_DAY_NUMBER = 5;

export const defaultDay1Answers: StudyFormFields = {
  necessidadeConcreta: "Entender as bases da alta performance e eliminar hábitos improdutivos no trabalho.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório.",
  dificuldadesLeitura: "Estabelecer o ritmo inicial de leitura sem distrações.",
  formaRegistro: "Anotações sintéticas e grifos conceituais no livro.",
  formaExplicacao: "Síntese em voz alta de 3 minutos sobre os fundamentos da alta performance.",
  ideiaPrincipal: "Alta performance é um conjunto de decisões e hábitos diários inegociáveis.",
  motivoImportancia: "Definir o padrão de excelência pessoal para os próximos 90 dias.",
  acao24Horas: "Definir as 3 regras inegociáveis para a rotina diária.",
  acaoSeteDias: "Cumprir o horário fixo de leitura e planejamento todos os dias.",
  evidenciaExecucao: "Caderno com os 3 compromissos inegociáveis definidos.",
  decisaoEscolhida: "Eliminar a hesitação no início da jornada diária.",
  ferramentasDisponiveis: "Livro Padrões de Alta Performance, bloco de notas e agenda.",
  comportamentoDiario: "Iniciar o trabalho no horário combinado sem procrastinar."
};

export const defaultDay2Answers: StudyFormFields = {
  necessidadeConcreta: "Reprogramar padrões mentais de reação e fortalecer a capacidade de foco.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório.",
  dificuldadesLeitura: "Manter a atenção total nos conceitos de neuroplasticidade sem dispersão.",
  formaRegistro: "Mapa mental no bloco de notas e destaques com marca-texto.",
  formaExplicacao: "Explicação oral dos mecanismos de mudança comportamental.",
  ideiaPrincipal: "O cérebro se adapta e fortalece as rotinas que praticamos com alta frequência.",
  motivoImportancia: "Consolidar a mentalidade correta para sustentar a execução dos projetos.",
  acao24Horas: "Mapear o principal gatilho de distração e criar um bloqueio direto.",
  acaoSeteDias: "Monitorar diariamente os padrões de pensamento e foco durante as tarefas.",
  evidenciaExecucao: "Registro do plano de eliminação de distrações cumprido.",
  decisaoEscolhida: "Substituir padrões automáticos por ações conscientes de alta performance.",
  ferramentasDisponiveis: "Caderno de estudo, aplicativo e cronômetro de blocos de foco.",
  comportamentoDiario: "Identificar pensamentos sabotadores e redirecionar para a ação imediata."
};

export const defaultDay3Answers: StudyFormFields = {
  necessidadeConcreta: "Aprender a aplicar e sustentar decisões sem perder retenção por esquecimento.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório, com celular em modo foco.",
  dificuldadesLeitura: "Dispersão ao ler conteúdos densos sem anotar ao mesmo time.",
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

export const defaultDay4Answers: StudyFormFields = {
  necessidadeConcreta: "Mapear processos diários para manter o foco em blocos ininterruptos.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório.",
  dificuldadesLeitura: "Interrupções externas antes da finalização do bloco.",
  formaRegistro: "Ficha de síntese e mapa conceitual.",
  formaExplicacao: "Síntese oral de 5 minutos sobre foco sustentado.",
  ideiaPrincipal: "Blocos de foco de 40 minutos com eliminação total de distrações.",
  motivoImportancia: "Garantir a retenção e o avanço contínuo do plano de 90 dias.",
  acao24Horas: "Praticar 1 bloco de foco ininterrupto na tarefa principal.",
  acaoSeteDias: "Proteger o horário de leitura de 40 minutos todos os dias.",
  evidenciaExecucao: "Bloco cumprido no cronômetro do aplicativo.",
  decisaoEscolhida: "Não permitir notificações durante os blocos de alta performance.",
  ferramentasDisponiveis: "Cronômetro, modo foco no celular e caderno.",
  comportamentoDiario: "Desligar notificações antes de abrir o livro."
};

export const defaultDay5Answers: StudyFormFields = {
  necessidadeConcreta: "Desenvolver autoconfiança baseada em evidências, direcionamento consciente dos pensamentos e integração de rituais de autossugestão.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório, com lembrete ambiental posicionado.",
  dificuldadesLeitura: "Evitar a repetição mecânica das frases e focar na ligação imediata entre pensamento e ação.",
  formaRegistro: "Anotação dos 5 compromissos da Fórmula da Autoconfiança e do Poema da Convicção.",
  formaExplicacao: "Síntese em voz alta de 5 minutos sobre autossugestão consciente, fórmula de Coué e compromissos éticos.",
  ideiaPrincipal: "O pensamento repetido ganha força quando ligado a uma ação, sustentado por convicção e direcionado para o comportamento.",
  motivoImportancia: "Compreender que 'você é uma mente com um corpo' coloca a mente no comando consciente das decisões.",
  acao24Horas: "Comprovar uma afirmação por meio de uma ação concreta nas próximas 24 horas.",
  acaoSeteDias: "Manter o ritual de autossugestão com evidência e repetição da frase pela manhã e à noite por 7 dias.",
  evidenciaExecucao: "Evidência real registrada da ação executada.",
  decisaoEscolhida: "Inverter a percepção automática para 'sou uma mente com um corpo' e direcionar o comportamento conscientemente.",
  ferramentasDisponiveis: "Livro Padrões de Alta Performance, lembrete visual ambiental e ficha de registro de evidências.",
  comportamentoDiario: "Repetir a filosofia ao acordar, ao meio-dia e à noite, conectando cada repetição a uma ação deliberada."
};

export const defaultDay6Answers: StudyFormFields = {
  necessidadeConcreta: "Direcionar conscientemente a mente, praticar a técnica do espelho com postura firme e criar imagens mentais de execução.",
  horarioAmbiente: "Das 07h00 às 07h40 no escritório diante do espelho.",
  dificuldadesLeitura: "Vencer a hesitação e evitar prever o fracasso antes de executar a ação.",
  formaRegistro: "Ficha da técnica do espelho, frase de direção e registros da mente consciente vs criativa.",
  formaExplicacao: "Explicação em voz alta de 5 minutos sobre direção consciente, técnica do espelho e formação de imagens mentais.",
  ideiaPrincipal: "A mente consciente escolhe a direção, a repetição transforma em padrão e o corpo converte o padrão em comportamento.",
  motivoImportancia: "Afirmar 'Eu sou o mestre do meu ser' e agir como se fosse impossível falhar para eliminar a hesitação.",
  acao24Horas: "Responder os exercícios do Dia 6, criar uma frase verdadeira para o espelho e executá-la em 24h.",
  acaoSeteDias: "Praticar o protocolo do espelho com frase de direção, postura e evidência diária por 7 dias.",
  evidenciaExecucao: "Ação realizada em 24h com evidência registrada no aplicativo.",
  decisaoEscolhida: "Assumir a direção consciente sobre as respostas e treinar a resposta sob meu controle.",
  ferramentasDisponiveis: "Espelho, Livro Padrões de Alta Performance, caderno de registros e aplicativo.",
  comportamentoDiario: "Ajustar postura, respirar fundo, olhar nos próprios olhos e declarar a frase de direção com ação imediata."
};

export const defaultDay7Answers: StudyFormFields = {
  necessidadeConcreta: "Vigiar o pensamento, eliminar o perfeccionismo paralisante e definir o desejo para transformar intenção em direção prática.",
  horarioAmbiente: "Das 07h00 às 07h40 no espaço de estudos.",
  dificuldadesLeitura: "Identificar regras perfeccionistas absolutas e substituí-las por altos padrões humanos de melhoria contínua.",
  formaRegistro: "Mapa da dieta mental, diagnóstico das 4 causas e troca de regras perfeccionistas no caderno de estudo.",
  formaExplicacao: "Explicação em voz alta de 5 minutos sobre dieta mental, o medidor de pensamentos, as 4 causas e a troca por altos padrões.",
  ideiaPrincipal: "Vigiar o pensamento evita a autossabotagem, aceitar o erro permite a execução e definir o desejo transforma vontade em direção.",
  motivoImportancia: "Substituir exigências impossíveis por responsabilidade prática e ação contínua.",
  acao24Horas: "Entregar sem esperar perfeição: concluir uma tarefa adiada em até 24 horas com critério mínimo de qualidade.",
  acaoSeteDias: "Praticar o registro do ponteiro mental, redirecionamento e reformulação de regras perfeccionistas por 7 dias.",
  evidenciaExecucao: "Versão da tarefa entregue com evidência registrada no aplicativo.",
  decisaoEscolhida: "Executar com qualidade, observar o resultado, aceitar o erro e melhorar continuamente.",
  ferramentasDisponiveis: "Livro Padrões de Alta Performance, cartão de desejo visível e caderno de registros.",
  comportamentoDiario: "Observar a direção do pensamento, redirecionar para a ação e focar na entrega responsável."
};

export function getDay1SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-1-1",
      question: "EXERCÍCIO 1 — Qual é o conflito apresentado entre a mente consciente e os padrões subconscientes?",
      userAnswer: existingCompMap.get("comp-1-1") || "",
      expectedCriteria: "A resposta deve reconhecer que a pessoa pode desejar conscientemente um resultado enquanto continua repetindo comportamentos aprendidos que a levam em outra direção.",
      status: (existingCompMap.get("comp-1-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-2",
      question: "EXERCÍCIO 2 — O que significa livre-arbítrio dentro do raciocínio apresentado nessas páginas?",
      userAnswer: existingCompMap.get("comp-1-2") || "",
      expectedCriteria: "Perceber um padrão, interromper uma resposta automática quando possível e escolher outra ação.",
      status: (existingCompMap.get("comp-1-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-3",
      question: "EXERCÍCIO 3 — O que a analogia da mente como jardim procura ensinar?",
      userAnswer: existingCompMap.get("comp-1-3") || "",
      expectedCriteria: "Pensamentos e padrões são cultivados pela atenção e repetição; aquilo que não é cuidado deliberadamente pode ser ocupado por hábitos indesejados.",
      status: (existingCompMap.get("comp-1-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-4",
      question: "EXERCÍCIO 4 — Como o livro define sucesso nesse trecho?",
      userAnswer: existingCompMap.get("comp-1-4") || "",
      expectedCriteria: "Como uma série de ações relacionadas, deliberadamente repetidas ao longo do tempo, até se tornarem hábitos automáticos.",
      status: (existingCompMap.get("comp-1-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-5",
      question: "EXERCÍCIO 5 — Quais são os três fundamentos destacados por Joel Jota?",
      userAnswer: existingCompMap.get("comp-1-5") || "",
      expectedCriteria: "1. propósito definido; 2. Mente Mestra; 3. hábitos, comportamentos, atitudes, rotinas e protocolos.",
      status: (existingCompMap.get("comp-1-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-6",
      question: "EXERCÍCIO 6 — O que significa “vagar” segundo o texto?",
      userAnswer: existingCompMap.get("comp-1-6") || "",
      expectedCriteria: "Viver sem direção definida, seguir o curso de menor resistência e adiar decisões, permitindo que as circunstâncias determinem o futuro.",
      status: (existingCompMap.get("comp-1-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-7",
      question: "EXERCÍCIO 7 — Por que a segurança pode se tornar um obstáculo?",
      userAnswer: existingCompMap.get("comp-1-7") || "",
      expectedCriteria: "Porque pode reduzir a urgência de agir e levar a pessoa a trocar sonhos e objetivos por uma situação confortável, mas não escolhida como destino.",
      status: (existingCompMap.get("comp-1-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-8",
      question: "EXERCÍCIO 8 — Como a neuroplasticidade começa a ser apresentada na página 20?",
      userAnswer: existingCompMap.get("comp-1-8") || "",
      expectedCriteria: "Como a capacidade do cérebro de fortalecer e reorganizar conexões em resposta à repetição de pensamentos e práticas.",
      status: (existingCompMap.get("comp-1-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-9-auto",
      question: "EXERCÍCIO 9 (AUTOCONHECIMENTO 1) — PROGRAMAÇÃO HERDADA: Qual crença, comportamento ou expectativa você pode ter assimilado de outras pessoas sem escolher conscientemente?",
      userAnswer: existingCompMap.get("comp-1-9-auto") || "",
      expectedCriteria: "Reflita e registre: padrão percebido; de onde ele pode ter vindo; como aparece atualmente; qual resultado produz; desejo mantê-lo, ajustá-lo ou abandoná-lo?",
      status: (existingCompMap.get("comp-1-9-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-10-auto",
      question: "EXERCÍCIO 10 (AUTOCONHECIMENTO 2) — O JARDIM MENTAL: Sementes a cultivar x Ervas Daninhas a enfraquecer.",
      userAnswer: existingCompMap.get("comp-1-10-auto") || "",
      expectedCriteria: "COLUNA A: Sementes que quero cultivar (pensamentos, atitudes, comportamentos, hábitos). COLUNA B: Ervas daninhas a enfraquecer. Pergunta final: Qual semente receberá uma ação concreta ainda hoje?",
      status: (existingCompMap.get("comp-1-10-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 3) — DIAGNÓSTICO DO VAGAR: Diagnóstico pessoal de fluxo e decisões adiadas.",
      userAnswer: existingCompMap.get("comp-1-11-auto") || "",
      expectedCriteria: "Responda: Em qual área da minha vida estou apenas seguindo o fluxo? Qual decisão venho adiando? O que considero seguro nessa situação? O que essa segurança me custa? Que futuro provavelmente construirei se continuar igual por mais um ano?",
      status: (existingCompMap.get("comp-1-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 4) — PROPÓSITO DEFINIDO INICIAL: 'Durante os próximos 90 dias, minha direção principal será ___, porque ___.'",
      userAnswer: existingCompMap.get("comp-1-12-auto") || "",
      expectedCriteria: "Complete a frase e especifique: resultado observável; motivo pessoal; primeira ação; comportamento que precisará ser repetido; comportamento que precisará ser reduzido.",
      status: (existingCompMap.get("comp-1-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-1-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 5) — MINHA MENTE MESTRA: Mapeamento de apoio e parcerias estratégicas.",
      userAnswer: existingCompMap.get("comp-1-13-auto") || "",
      expectedCriteria: "Responda: Para qual objetivo preciso de conhecimento ou apoio complementar? Que tipo de pessoa poderia contribuir? O que eu também ofereceria a essa relação? Existe harmonia de valores e propósito? Qual é o primeiro contato ou conversa necessária?",
      status: (existingCompMap.get("comp-1-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-1-1-24h",
      principle: "Uma decisão contra o modo automático (Páginas 11-20)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolha um comportamento automático. Registre: gatilho; resposta habitual; nova resposta escolhida; quando será executada; e evidência (texto, checklist, foto, registro de horário, áudio curto ou tarefa concluída).",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-1-2-7d",
      principle: "Repetição consciente — Sustentação de Propósito",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Escolha uma ação alinhada ao seu propósito definido e repita-a durante 7 dias. Registre: ação, gatilho, duração, dias planejados, registros de execução, obstáculos, ajuste necessário e resultado final.",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-1-1",
    script: "Explicação em 5 minutos das páginas 11 a 20. Roteiro: 1. Conflito entre desejo consciente e programação; 2. A mente como jardim; 3. Sucesso como padrão repetido; 4. Propósito definido e Mente Mestra; 5. O significado de vagar; 6. Neuroplasticidade.",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. Qual é a principal diferença entre desejo consciente e padrão automático?",
    "2. O que representa a metáfora da horta?",
    "3. Como o livro descreve a formação de um hábito de sucesso?",
    "4. Quais são os três fundamentos apresentados por Joel Jota?",
    "5. O que é uma Mente Mestra?",
    "6. O que Napoleon Hill chama de vagar?",
    "7. O que J. B. Hill trocou pela segurança no emprego?",
    "8. Por que um futuro planejado exige pensamento?",
    "9. O que acontece quando um pensamento é repetido?",
    "10. Como a neuroplasticidade se conecta à mudança de hábitos?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-1-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que são padrões subconscientes no contexto do capítulo?",
      back: "Comportamentos e crenças aprendidos que podem ser executados de forma automática, mesmo quando entram em conflito com metas conscientes."
    },
    {
      front: "O que representa a mente como jardim?",
      back: "Pensamentos e hábitos são como sementes: aquilo que recebe atenção e repetição tende a crescer."
    },
    {
      front: "Como o trecho define sucesso?",
      back: "Como uma série de ações deliberadas e relacionadas, repetidas até se tornarem padrões automáticos."
    },
    {
      front: "O que é propósito definido?",
      back: "Uma direção conscientemente escolhida, específica o suficiente para organizar decisões e esforços."
    },
    {
      front: "O que é Mente Mestra?",
      back: "Coordenação harmoniosa de conhecimento e esforço entre duas ou mais pessoas para alcançar um propósito definido."
    },
    {
      front: "Quais são os três fundamentos destacados por Joel Jota?",
      back: "Propósito definido, Mente Mestra e hábitos ou protocolos de execução."
    },
    {
      front: "O que significa vagar?",
      back: "Viver sem destino definido, seguindo o curso de menor resistência e adiar decisões importantes."
    },
    {
      front: "O que é neuroplasticidade?",
      back: "Capacidade do cérebro de reorganizar e fortalecer conexões em resposta ao aprendizado, à experiência e à repetição."
    },
    {
      front: "Qual é o papel do livre-arbítrio nesse bloco?",
      back: "Perceber padrões automáticos e escolher, quando possível, uma resposta diferente."
    },
    {
      front: "Por que a segurança pode impedir uma mudança?",
      back: "Porque pode tornar tolerável uma situação que não corresponde ao futuro desejado, reduzindo a urgência de agir."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-1-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-1-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-1-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-1-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-1-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 1 (Páginas 11 a 20)",
      keyPoints: [
        "Programação mental e livre-arbítrio",
        "A mente como jardim",
        "Propósito definido, Mente Mestra e hábitos",
        "O perigo de vagar e trocar sonhos por segurança"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay2SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-2-1",
      question: "EXERCÍCIO 1 — Qual é a principal relação apresentada entre pensamento focado e neuroplasticidade?",
      userAnswer: existingCompMap.get("comp-2-1") || "",
      expectedCriteria: "O pensamento ou prática repetida pode fortalecer determinadas redes e tornar certas respostas mais acessíveis.",
      status: (existingCompMap.get("comp-2-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-2",
      question: "EXERCÍCIO 2 — O que os exemplos dos monges e das freiras procuram demonstrar?",
      userAnswer: existingCompMap.get("comp-2-2") || "",
      expectedCriteria: "Práticas mentais repetidas podem fortalecer estados associados à atenção, tranquilidade, empatia ou dedicação.",
      status: (existingCompMap.get("comp-2-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-3",
      question: "EXERCÍCIO 3 — Por que o livro afirma que o pensamento negativo também pode ser útil?",
      userAnswer: existingCompMap.get("comp-2-3") || "",
      expectedCriteria: "Porque ajuda a reconhecer problemas, riscos, falhas e tarefas que precisam ser enfrentadas.",
      status: (existingCompMap.get("comp-2-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-4",
      question: "EXERCÍCIO 4 — Qual é a função atribuída ao pensamento positivo?",
      userAnswer: existingCompMap.get("comp-2-4") || "",
      expectedCriteria: "Ajudar a superar medo, aumentar confiança, ampliar possibilidades e estimular ação.",
      status: (existingCompMap.get("comp-2-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-5",
      question: "EXERCÍCIO 5 — O que violinistas e jogadores de golfe ilustram?",
      userAnswer: existingCompMap.get("comp-2-5") || "",
      expectedCriteria: "Que prática física e visualização podem ativar ou preparar redes relacionadas a uma habilidade já treinada.",
      status: (existingCompMap.get("comp-2-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-6",
      question: "EXERCÍCIO 6 — Por que a dieta é tratada apenas como ferramenta?",
      userAnswer: existingCompMap.get("comp-2-6") || "",
      expectedCriteria: "Porque a manutenção do resultado depende de mudanças sustentáveis no estilo de vida e nos hábitos.",
      status: (existingCompMap.get("comp-2-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-7",
      question: "EXERCÍCIO 7 — Quais são os seis passos apresentados por Napoleon Hill?",
      userAnswer: existingCompMap.get("comp-2-7") || "",
      expectedCriteria: "1. definir exatamente a meta; 2. definir a contrapartida; 3. estabelecer uma data; 4. criar um plano e começar; 5. escrever a declaração; 6. ler e visualizar duas vezes ao dia.",
      status: (existingCompMap.get("comp-2-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-8",
      question: "EXERCÍCIO 8 — O que a história da fisioterapeuta demonstra?",
      userAnswer: existingCompMap.get("comp-2-8") || "",
      expectedCriteria: "O valor de revisar metas, acompanhar tarefas, reconhecer avanços e planejar o próximo dia.",
      status: (existingCompMap.get("comp-2-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-9",
      question: "EXERCÍCIO 9 — O que Joel Jota quer dizer ao comparar o cérebro com um músculo?",
      userAnswer: existingCompMap.get("comp-2-9") || "",
      expectedCriteria: "Habilidades mentais se desenvolvem por treino, atenção, repetição e constância.",
      status: (existingCompMap.get("comp-2-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-10",
      question: "EXERCÍCIO 10 — Qual foi a principal conclusão de Joel ao ver a mulher memorizar quarenta alimentos?",
      userAnswer: existingCompMap.get("comp-2-10") || "",
      expectedCriteria: "Ela não demonstrava magia ou talento inexplicável, mas uma mente treinada.",
      status: (existingCompMap.get("comp-2-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — O QUE ESTOU TREINANDO SEM PERCEBER?",
      userAnswer: existingCompMap.get("comp-2-11-auto") || "",
      expectedCriteria: "Responda: Qual pensamento tenho repetido com frequência? Esse pensamento fortalece ação ou paralisação? Que emoção costuma acompanhá-lo? Que comportamento ele produz? Qual padrão estou treinando ao continuar repetindo-o?",
      status: (existingCompMap.get("comp-2-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — PENSAMENTO NEGATIVO ÚTIL X DESTRUTIVO",
      userAnswer: existingCompMap.get("comp-2-12-auto") || "",
      expectedCriteria: "COLUNA A (Negativo útil: identifica risco, mostra erro, aponta necessidade de preparação, conduz a uma ação). COLUNA B (Negativo destrutivo: apenas repete catástrofes, ataca a identidade, produz desistência, não leva a nenhuma ação). Pergunta final: Qual pensamento negativo posso converter hoje em diagnóstico e plano?",
      status: (existingCompMap.get("comp-2-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — MINHA HABILIDADE TREINÁVEL",
      userAnswer: existingCompMap.get("comp-2-13-auto") || "",
      expectedCriteria: "Complete: 'Habilidade que desejo desenvolver: ___'. Registre: nível atual percebido, comportamento que precisa ser praticado, frequência, duração, método, evidência semanal de evolução e primeiro treino.",
      status: (existingCompMap.get("comp-2-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-2-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — NÃO PRECISO LEMBRAR DE TUDO",
      userAnswer: existingCompMap.get("comp-2-14-auto") || "",
      expectedCriteria: "Responda: O que realmente preciso lembrar deste bloco? Que três ideias seriam suficientes para explicar o conteúdo? Que ideia possui maior utilidade prática para mim? Qual informação pode ser consultada depois sem precisar ser decorada? Qual informação precisa ser recuperada sem consulta?",
      status: (existingCompMap.get("comp-2-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-2-1-24h",
      principle: "Um treino deliberado de mente (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolha uma habilidade mental pequena e pratique-a durante pelo menos 10 minutos (ex.: leitura, memória, atenção, explicação, escrita, planejamento, visualização de execução ou resolução de problemas). Registre: habilidade, exercício, horário, duração, resultado esperado, dificuldade percebida e evidência.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-2-2-7d",
      principle: "Hipertrofia mental (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Praticar a mesma habilidade durante 7 dias com protocolo definido. Registre: habilidade escolhida, objetivo, protocolo diário, duração, horário ou gatilho, nível inicial, registro dos 7 dias, dificuldade, ajuste, nível final percebido e evidências.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-2-3-meta",
      principle: "Protocolo de Meta em Seis Passos (Napoleon Hill)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Definido pelo Usuário",
      requiredEvidence: "Preencha os 8 campos do protocolo de meta: 1. O que quero alcançar exatamente? 2. O que farei ou darei em troca? 3. Qual é a data? 4. Qual é o plano? 5. Qual é a primeira ação? 6. Qual é minha declaração escrita? 7. Em quais horários farei a leitura? 8. Qual evidência diária mostrará que não estou apenas visualizando?",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-2-1",
    script: "Explicação das páginas 21 a 30 em 5 minutos. Roteiro: 1. O significado prático da neuroplasticidade; 2. O papel da repetição; 3. Pensamento negativo útil e pensamento positivo; 4. Visualização apoiada em treino; 5. Os seis passos de Napoleon Hill; 6. A fisioterapeuta e a revisão diária; 7. O cérebro treinado como um músculo; 8. A demonstração dos quarenta alimentos. Pergunta de síntese: Como eu explicaria, em até 60 segundos, por que uma mente treinada não é a mesma coisa que pensamento mágico?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. O que significa neuroplasticidade nesse bloco?",
    "2. O que os monges treinavam por meio da meditação?",
    "3. O que as freiras demonstram no exemplo?",
    "4. Quando o pensamento negativo é útil?",
    "5. Para que o pensamento positivo é utilizado?",
    "6. O que a visualização faz no caso de atletas treinados?",
    "7. Por que uma dieta é apenas uma ferramenta?",
    "8. Quais são os seis passos de Hill?",
    "9. O que fazia diariamente a fisioterapeuta?",
    "10. O que significa disciplina mental?",
    "11. Por que Joel compara o cérebro com músculos?",
    "12. O que ele aprendeu com a demonstração dos quarenta alimentos?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-2-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que é neuroplasticidade no contexto do capítulo?",
      back: "Capacidade do cérebro de modificar e fortalecer conexões em resposta ao pensamento, à aprendizagem, à experiência e à prática repetida."
    },
    {
      front: "O que acontece quando um pensamento é repetido?",
      back: "Ele tende a se tornar mais acessível e pode formar um padrão habitual."
    },
    {
      front: "Qual é a função útil do pensamento negativo?",
      back: "Identificar problemas, riscos, erros e tarefas que precisam de ação."
    },
    {
      front: "Qual é a função do pensamento positivo?",
      back: "Ajudar a enfrentar o medo, aumentar confiança, ampliar soluções e estimular ação."
    },
    {
      front: "Visualização substitui prática?",
      back: "Não. Ela pode preparar ou reforçar redes relacionadas a uma habilidade, especialmente quando existe treino real."
    },
    {
      front: "Por que uma dieta é apenas uma ferramenta?",
      back: "Porque resultados duradouros dependem de hábitos e mudanças no estilo de vida."
    },
    {
      front: "Quais são os seis passos de Napoleon Hill?",
      back: "Meta específica, contrapartida, prazo, plano com início imediato, declaração escrita e leitura com visualização duas vezes ao dia."
    },
    {
      front: "Qual sistema diário aparece na história da fisioterapeuta?",
      back: "Revisar metas, riscar tarefas, reconhecer conquistas, definir metas intermediárias e planejar o dia seguinte."
    },
    {
      front: "O que é disciplina mental?",
      back: "Capacidade de direcionar pensamento e comportamento para um propósito definido, apesar de distrações, impulsos e medo."
    },
    {
      front: "O que significa “treinar o cérebro como músculos”?",
      back: "Desenvolver habilidades mentais por atenção, método, repetição e constância."
    },
    {
      front: "É necessário lembrar tudo que se lê?",
      back: "Não. É necessário selecionar, compreender, aplicar e revisar aquilo que é importante."
    },
    {
      front: "O que demonstrou a memorização dos quarenta alimentos?",
      back: "Que uma habilidade aparentemente extraordinária pode ser resultado de uma mente treinada."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-2-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-2-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-2-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-2-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-2-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 2 (Páginas 21 a 30)",
      keyPoints: [
        "Neuroplasticidade e pensamento focado",
        "Pensamento positivo x negativo",
        "Os seis passos de Napoleon Hill",
        "Treinamento mental e hipertrofia cerebral"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay3SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-3-1",
      question: "EXERCÍCIO 1 — Por que o autor relaciona aplicação rápida à curva do esquecimento?",
      userAnswer: existingCompMap.get("comp-3-1") || "",
      expectedCriteria: "Porque o conhecimento tende a enfraquecer quando não é revisado, usado ou transformado em experiência.",
      status: (existingCompMap.get("comp-3-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-2",
      question: "EXERCÍCIO 2 — Por que metas de tempo podem ser melhores que metas de páginas?",
      userAnswer: existingCompMap.get("comp-3-2") || "",
      expectedCriteria: "Porque páginas possuem níveis diferentes de dificuldade e densidade, e o tempo ajuda a preservar uma rotina de qualidade.",
      status: (existingCompMap.get("comp-3-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-3",
      question: "EXERCÍCIO 3 — Qual é a diferença entre grifar e passar a limpo?",
      userAnswer: existingCompMap.get("comp-3-3") || "",
      expectedCriteria: "Grifar seleciona uma passagem importante; passar a limpo exige reprocessar e registrar a ideia.",
      status: (existingCompMap.get("comp-3-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-4",
      question: "EXERCÍCIO 4 — Qual é o prazo sugerido para aplicação de tarefas simples e complexas?",
      userAnswer: existingCompMap.get("comp-3-4") || "",
      expectedCriteria: "tarefas simples: até 24 horas; tarefas complexas: até sete dias.",
      status: (existingCompMap.get("comp-3-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-5",
      question: "EXERCÍCIO 5 — Por que explicar para outra pessoa aumenta a retenção?",
      userAnswer: existingCompMap.get("comp-3-5") || "",
      expectedCriteria: "Porque exige organizar o raciocínio, recuperar informações, identificar lacunas e transformar conhecimento em linguagem própria.",
      status: (existingCompMap.get("comp-3-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-6",
      question: "EXERCÍCIO 6 — Qual é a proposta central da Fórmula Mágica?",
      userAnswer: existingCompMap.get("comp-3-6") || "",
      expectedCriteria: "Aplicar princípios simples antes de receber toda a explicação teórica, testando-os por meio da experiência.",
      status: (existingCompMap.get("comp-3-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-7",
      question: "EXERCÍCIO 7 — Como Sweetland trata o leitor cético?",
      userAnswer: existingCompMap.get("comp-3-7") || "",
      expectedCriteria: "Ele não condena o ceticismo, mas pede que o leitor suspenda o julgamento e siga as instruções durante uma semana.",
      status: (existingCompMap.get("comp-3-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-8",
      question: "EXERCÍCIO 8 — O que diferencia desejo de determinação?",
      userAnswer: existingCompMap.get("comp-3-8") || "",
      expectedCriteria: "Desejo expressa vontade; determinação envolve decisão, compromisso e ação persistente.",
      status: (existingCompMap.get("comp-3-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-9",
      question: "EXERCÍCIO 9 — Por que os sete passos não devem ser tratados isoladamente?",
      userAnswer: existingCompMap.get("comp-3-9") || "",
      expectedCriteria: "Porque são interligados e foram concebidos como um processo progressivo.",
      status: (existingCompMap.get("comp-3-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-10",
      question: "EXERCÍCIO 10 — O que significa aceitar o presente como ponto de partida?",
      userAnswer: existingCompMap.get("comp-3-10") || "",
      expectedCriteria: "Reconhecer honestamente a situação atual sem confundir aceitação com resignação.",
      status: (existingCompMap.get("comp-3-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — COMO EU ESTUDO HOJE?",
      userAnswer: existingCompMap.get("comp-3-11-auto") || "",
      expectedCriteria: "Responda: Costumo ler por páginas ou por tempo? Tenho horário definido? Grifo demais, de menos ou com critério? Registro ideias importantes? Aplico o que leio? Explico para alguém? Reviso depois? Em qual etapa meu processo mais falha?",
      status: (existingCompMap.get("comp-3-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — CONHECIMENTO QUE NÃO VIROU AÇÃO",
      userAnswer: existingCompMap.get("comp-3-12-auto") || "",
      expectedCriteria: "Pergunta principal: Qual ideia importante eu já aprendi, mas ainda não transformei em comportamento? Registre: ideia, onde aprendi, por que considero importante, ação que deveria ter sido executada, o que me impediu, próxima tentativa, prazo e evidência.",
      status: (existingCompMap.get("comp-3-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — TESTE DE DETERMINAÇÃO",
      userAnswer: existingCompMap.get("comp-3-13-auto") || "",
      expectedCriteria: "Complete: 'Eu digo que quero ___.' 'Mas minhas ações atuais mostram ___.' 'Para transformar desejo em determinação, preciso ___.' Registre: decisão concreta, comportamento diário, obstáculo previsível, resposta planejada e evidência de compromisso.",
      status: (existingCompMap.get("comp-3-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-3-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — MEU PONTO DE PARTIDA",
      userAnswer: existingCompMap.get("comp-3-14-auto") || "",
      expectedCriteria: "Registre 4 campos: 1. Situação atual real. 2. O que não posso mudar imediatamente. 3. O que está sob meu controle. 4. Próxima ação possível. Pergunta final: O que muda quando abandono a negação e começo a trabalhar com a realidade existente?",
      status: (existingCompMap.get("comp-3-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-3-1-24h",
      principle: "Transformar uma ideia em ação (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolher uma ideia do bloco e aplicá-la em até 24 horas. Registre: ideia escolhida, ação, horário, duração, resultado esperado, evidência necessária, resultado obtido e aprendizado.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-3-2-7d",
      principle: "Meu protocolo de leitura ativa (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Criar um protocolo com tempo diário, horário, ambiente, forma de destaque, forma de registro, aplicação, explicação e revisão. Registre por dia: leitura concluída, ideia principal, trecho registrado, aplicação executada, explicação realizada, dificuldade e ajuste.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-3-3-leitura",
      principle: "Método de Leitura Ativa em 6 Elementos",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Contínuo",
      requiredEvidence: "Seção visual com os seis elementos: 1. Definir tempo de leitura; 2. Grifar com critério; 3. Passar a limpo; 4. Aplicar em até 24 horas ou sete dias; 5. Explicar para alguém; 6. Revisar o resultado. Registre status, evidência, data e dificuldade para cada item.",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-3-1",
    script: "Explicação das páginas 31 a 40 em 5 minutos. Roteiro: 1. A curva do esquecimento; 2. Metas de leitura por tempo; 3. Grifar e registrar; 4. Aplicação em 24 horas ou sete dias; 5. Explicar para aumentar a retenção; 6. O que é a Fórmula Mágica; 7. Por que Sweetland começa pela prática; 8. Determinação como primeiro passo; 9. Reconhecimento dos recursos internos; 10. Aceitação do ponto de partida. Pergunta de síntese: Como eu explicaria, em até 60 segundos, por que ler sem aplicar produz menos transformação?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. O que é a curva do esquecimento?",
    "2. Por que usar metas de tempo?",
    "3. Para que serve grifar?",
    "4. Por que passar a limpo?",
    "5. Qual o prazo para aplicar uma ideia simples?",
    "6. Qual o prazo para uma ideia complexa?",
    "7. Por que explicar aumenta a retenção?",
    "8. Quem foi Ben Sweetland?",
    "9. O que significa Fórmula Mágica?",
    "10. Por que Sweetland pratica antes de explicar?",
    "11. Como ele trata o ceticismo?",
    "12. Quantos passos existem no primeiro texto?",
    "13. O que é determinação?",
    "14. Por que aceitar o presente é importante?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-3-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que é a curva do esquecimento?",
      back: "É a tendência de o conhecimento recém-adquirido enfraquecer quando não é revisado, recuperado ou utilizado."
    },
    {
      front: "Por que definir a leitura por tempo?",
      back: "Porque a densidade das páginas varia e o tempo ajuda a sustentar uma rotina sem sacrificar a compreensão."
    },
    {
      front: "Qual é a função do grifo?",
      back: "Selecionar ideias que merecem atenção, registro, aplicação ou revisão."
    },
    {
      front: "Por que passar a limpo?",
      back: "Porque reescrever exige processamento ativo e ajuda a organizar a ideia."
    },
    {
      front: "Qual é o prazo de aplicação sugerido?",
      back: "Até 24 horas para tarefas simples e até sete dias para tarefas complexas."
    },
    {
      front: "Por que explicar ajuda a aprender?",
      back: "Porque exige recuperar, organizar e expressar o conhecimento, revelando lacunas."
    },
    {
      front: "O que é a Fórmula Mágica?",
      back: "Um método de Ben Sweetland baseado em praticar princípios simples, observar seus efeitos e compreender depois a teoria."
    },
    {
      front: "Como Sweetland lida com o ceticismo?",
      back: "Pede que o leitor teste fielmente as instruções durante uma semana antes de julgá-las."
    },
    {
      front: "O que significa determinação?",
      back: "Decisão firme de construir um resultado por meio de ação consistente, mesmo diante de dificuldade."
    },
    {
      front: "Por que os sete passos são interligados?",
      back: "Porque formam um processo progressivo e nenhum deles deve ser negligenciado."
    },
    {
      front: "O que significa reconhecer recursos internos?",
      back: "Perceber que já existem capacidades, experiências e possibilidades que podem ser utilizadas como ponto de partida."
    },
    {
      front: "Aceitação é resignação?",
      back: "Não. Aceitar é reconhecer a realidade presente para agir sobre ela; resignar-se é abandonar a tentativa de mudança."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-3-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-3-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-3-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-3-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-3-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 3 (Páginas 31 a 40)",
      keyPoints: [
        "Curva do esquecimento e leitura por tempo",
        "Grifar, registrar, aplicar e explicar",
        "A Fórmula Mágica de Ben Sweetland",
        "Passo 1: Determinação para construir o sucesso"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay4SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-4-1",
      question: "EXERCÍCIO 1 — Por que Sweetland relaciona pensamento e ação?",
      userAnswer: existingCompMap.get("comp-4-1") || "",
      expectedCriteria: "Porque decisões, interpretações e imagens mentais geralmente antecedem e orientam o comportamento.",
      status: (existingCompMap.get("comp-4-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-2",
      question: "EXERCÍCIO 2 — O que significa controlar os pensamentos no contexto do texto?",
      userAnswer: existingCompMap.get("comp-4-2") || "",
      expectedCriteria: "Dirigir melhor a atenção, reduzir a alimentação voluntária de padrões destrutivos e construir respostas mais úteis, sem acreditar que todo pensamento involuntário pode ser impedido.",
      status: (existingCompMap.get("comp-4-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-3",
      question: "EXERCÍCIO 3 — Qual é a diferença entre aceitação e resignação?",
      userAnswer: existingCompMap.get("comp-4-3") || "",
      expectedCriteria: "Aceitação reconhece a realidade para agir; resignação abandona a possibilidade de mudança.",
      status: (existingCompMap.get("comp-4-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-4",
      question: "EXERCÍCIO 4 — Qual é a função da visualização no quinto passo?",
      userAnswer: existingCompMap.get("comp-4-4") || "",
      expectedCriteria: "Dar forma à execução desejada, preparar atenção e tornar o comportamento mais concreto.",
      status: (existingCompMap.get("comp-4-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-5",
      question: "EXERCÍCIO 5 — Por que os passos precisam ser revisados progressivamente?",
      userAnswer: existingCompMap.get("comp-4-5") || "",
      expectedCriteria: "Porque formam um sistema integrado e não devem ser abandonados quando um novo passo é iniciado.",
      status: (existingCompMap.get("comp-4-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-6",
      question: "EXERCÍCIO 6 — O que pode ser considerado uma evidência diária de progresso?",
      userAnswer: existingCompMap.get("comp-4-6") || "",
      expectedCriteria: "Uma ação concreta e relacionada ao objetivo, como iniciar, concluir, corrigir, decidir, registrar ou repetir um comportamento relevante.",
      status: (existingCompMap.get("comp-4-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-7",
      question: "EXERCÍCIO 7 — O que aconteceu mentalmente com Joel depois de muitas tentativas fracassadas?",
      userAnswer: existingCompMap.get("comp-4-7") || "",
      expectedCriteria: "O erro técnico começou a gerar dúvida, autocrítica, antecipação do fracasso e perda de foco.",
      status: (existingCompMap.get("comp-4-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-8",
      question: "EXERCÍCIO 8 — Quais são os três elementos usados para alterar o estado?",
      userAnswer: existingCompMap.get("comp-4-8") || "",
      expectedCriteria: "palavras; foco; fisiologia.",
      status: (existingCompMap.get("comp-4-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-9",
      question: "EXERCÍCIO 9 — O que significa Princípio da Inevitabilidade?",
      userAnswer: existingCompMap.get("comp-4-9") || "",
      expectedCriteria: "Organizar condições internas e externas para tornar o comportamento desejado cada vez mais provável.",
      status: (existingCompMap.get("comp-4-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-10",
      question: "EXERCÍCIO 10 — Por que ambiente e força de vontade não devem ser tratados como coisas separadas?",
      userAnswer: existingCompMap.get("comp-4-10") || "",
      expectedCriteria: "Porque o ambiente pode facilitar ou dificultar uma ação, reduzindo ou aumentando o esforço necessário para executá-la.",
      status: (existingCompMap.get("comp-4-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — MEU PADRÃO DE PENSAMENTO DOMINANTE",
      userAnswer: existingCompMap.get("comp-4-11-auto") || "",
      expectedCriteria: "Registre: situação; pensamento automático; emoção; comportamento produzido; consequência; interpretação alternativa; próxima ação possível. Pergunta final: Esse pensamento está ajudando a diagnosticar um problema ou apenas reforçando uma identidade negativa?",
      status: (existingCompMap.get("comp-4-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — ACEITAÇÃO DO PONTO DE PARTIDA",
      userAnswer: existingCompMap.get("comp-4-12-auto") || "",
      expectedCriteria: "Complete: 'Minha situação atual é ___.' 'Eu gostaria que fosse diferente porque ___.' 'O que não posso mudar imediatamente é ___.' 'O que está sob meu controle é ___.' 'Minha próxima ação será ___.'",
      status: (existingCompMap.get("comp-4-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — VISUALIZAÇÃO DA EXECUÇÃO",
      userAnswer: existingCompMap.get("comp-4-13-auto") || "",
      expectedCriteria: "Registre: comportamento que precisa executar; local; horário; sequência da ação; obstáculo provável; resposta ao obstáculo; evidência final. Pergunta: Consigo me imaginar realizando o processo ou estou imaginando apenas a recompensa?",
      status: (existingCompMap.get("comp-4-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — INVENTÁRIO DE EVIDÊNCIAS",
      userAnswer: existingCompMap.get("comp-4-14-auto") || "",
      expectedCriteria: "Responda: Que pequena ação executei hoje? Qual decisão tomei? Qual erro corrigi? Que desconforto enfrentei? Que comportamento repeti? Qual dessas ações realmente se relaciona ao meu objetivo? Que evidência posso registrar?",
      status: (existingCompMap.get("comp-4-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-15-auto",
      question: "EXERCÍCIO 15 (AUTOCONHECIMENTO 5) — ERRO TÉCNICO OU JULGAMENTO PESSOAL?",
      userAnswer: existingCompMap.get("comp-4-15-auto") || "",
      expectedCriteria: "Registre: habilidade ou tarefa; erro observado; interpretação que fiz; julgamento sobre minha identidade; informação técnica que ainda falta; ajuste necessário; próxima tentativa; apoio necessário.",
      status: (existingCompMap.get("comp-4-15-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-4-16-auto",
      question: "EXERCÍCIO 16 (AUTOCONHECIMENTO 6) — PALAVRAS, FOCO E FISIOLOGIA",
      userAnswer: existingCompMap.get("comp-4-16-auto") || "",
      expectedCriteria: "Registre: PALAVRAS (frase automática; nova formulação verdadeira e útil). FOCO (no que estou concentrando atenção; no que preciso concentrar). FISIOLOGIA (postura; respiração; nível de tensão; ajuste físico possível).",
      status: (existingCompMap.get("comp-4-16-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-4-1-24h",
      principle: "Criar uma evidência de progresso (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolher uma ação pequena, diretamente relacionada a um objetivo, executá-la em até 24 horas e registrar uma evidência. Registre: objetivo, ação, horário, local, duração, obstáculo previsto, resposta planejada, evidência exigida, evidência registrada, resultado e aprendizado.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-4-2-7d",
      principle: "Princípio da Inevitabilidade (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Escolher um comportamento e reorganizar o ambiente para torná-lo mais provável durante sete dias. Registre: comportamento desejado, gatilho, horário, ambiente atual, obstáculo removido, recurso preparado, distração reduzida, pessoa de apoio, evidência diária, registro dos 7 dias, ajustes e conclusão.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-4-3-mapa",
      principle: "Mapa do Princípio da Inevitabilidade",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Contínuo",
      requiredEvidence: "Estrutura visual/prática com 9 campos: Objetivo, Comportamento, Gatilho, Ambiente, Preparação, Fricção a remover, Fricção a criar, Evidência e Revisão.",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-4-1",
    script: "Explicação das páginas 41 a 50 em 5 minutos. Roteiro: 1. Pensamentos antecedem ações; 2. O que significa controlar a atenção; 3. Aceitação sem resignação; 4. Visualização da execução; 5. Revisão progressiva; 6. Evidência diária de avanço; 7. A história das cinquenta tentativas; 8. Erro técnico e identidade; 9. Palavras, foco e fisiologia; 10. Princípio da Inevitabilidade. Pergunta de síntese: Como eu explicaria, em até 60 segundos, por que organizar o ambiente pode ser mais eficiente do que depender apenas de força de vontade?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. O que afirma o Passo 3?",
    "2. Controlar pensamentos significa impedir todo pensamento negativo?",
    "3. Qual é a diferença entre aceitação e resignação?",
    "4. Para que serve a visualização?",
    "5. Por que os passos precisam ser acumulados?",
    "6. O que é evidência de progresso?",
    "7. O que aconteceu depois das várias tentativas de Joel?",
    "8. Qual é o perigo de transformar erro técnico em identidade?",
    "9. Quais são os três elementos que influenciam o estado?",
    "10. Como as palavras alteram a interpretação?",
    "11. Como o foco altera a execução?",
    "12. Como a fisiologia participa do estado?",
    "13. O que é o Princípio da Inevitabilidade?",
    "14. Como o ambiente pode facilitar um hábito?",
    "15. Como o ambiente pode dificultar um hábito indesejado?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-4-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que significa controlar pensamentos?",
      back: "Dirigir melhor a atenção e reduzir a alimentação voluntária de padrões mentais destrutivos, sem acreditar que todo pensamento involuntário pode ser eliminado."
    },
    {
      front: "Aceitação é resignação?",
      back: "Não. Aceitação reconhece o ponto de partida para agir; resignação abandona a tentativa de mudança."
    },
    {
      front: "Qual é a função da visualização?",
      back: "Representar com clareza a execução desejada e preparar atenção, decisões e comportamento."
    },
    {
      front: "O que é revisão progressiva?",
      back: "Manter os passos anteriores ativos enquanto um novo princípio é adicionado ao processo."
    },
    {
      front: "O que é uma evidência de progresso?",
      back: "Uma ação concreta, relacionada ao objetivo, que demonstra avanço, aprendizado, correção ou repetição útil."
    },
    {
      front: "Por que muitas tentativas fracassadas podem prejudicar o desempenho?",
      back: "Porque podem gerar dúvida, antecipação de erro, tensão, autocrítica e perda de foco técnico."
    },
    {
      front: "Erro numa habilidade prova incapacidade?",
      back: "Não. Pode indicar que o padrão ainda não foi desenvolvido ou que faltam técnica, feedback, ajuste ou repetição."
    },
    {
      front: "Quais elementos influenciam o estado?",
      back: "Palavras, foco e fisiologia."
    },
    {
      front: "Como as palavras influenciam o estado?",
      back: "Elas moldam a interpretação da experiência e podem abrir ou fechar a percepção de possibilidades."
    },
    {
      front: "Como o foco influencia a execução?",
      back: "Determina quais informações recebem prioridade: erro e medo ou ajuste e próxima ação."
    },
    {
      front: "Como a fisiologia influencia o estado?",
      back: "Postura, respiração, tensão e movimento interagem com emoção, atenção e desempenho."
    },
    {
      front: "O que é o Princípio da Inevitabilidade?",
      back: "Organizar ambiente, gatilhos, recursos e rotina para tornar o comportamento desejado mais provável."
    },
    {
      front: "O ambiente determina completamente o comportamento?",
      back: "Não. Ele influencia probabilidades e o esforço necessário, mas não elimina escolha, contexto ou responsabilidade."
    },
    {
      front: "Qual é a sequência prática deste bloco?",
      back: "Pensamento, estado, ação, evidência, revisão e fortalecimento da convicção."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-4-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-4-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-4-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-4-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-4-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 4 (Páginas 41 a 50)",
      keyPoints: [
        "Passos 3 a 7 da Determinação (Ben Sweetland)",
        "História do nadador Joel Jota e as 50 tentativas",
        "Palavras, Foco e Fisiologia",
        "O Princípio da Inevitabilidade"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay5SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-5-1",
      question: "EXERCÍCIO 1 — Por que o livro recomenda repetir uma filosofia de sucesso várias vezes ao dia?",
      userAnswer: existingCompMap.get("comp-5-1") || "",
      expectedCriteria: "Para manter o princípio presente, competir com padrões antigos e aumentar a probabilidade de lembrá-lo no momento da ação.",
      status: (existingCompMap.get("comp-5-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-2",
      question: "EXERCÍCIO 2 — Qual é a função central do poema apresentado na página 52?",
      userAnswer: existingCompMap.get("comp-5-2") || "",
      expectedCriteria: "Mostrar poeticamente como convicção, expectativa e interpretação da própria capacidade influenciam a qualidade da tentativa.",
      status: (existingCompMap.get("comp-5-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-3",
      question: "EXERCÍCIO 3 — O que diferencia sugestão de autossugestão?",
      userAnswer: existingCompMap.get("comp-5-3") || "",
      expectedCriteria: "Sugestão é uma ideia recebida; autossugestão é uma ideia escolhida e repetida deliberadamente pela própria pessoa.",
      status: (existingCompMap.get("comp-5-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-4",
      question: "EXERCÍCIO 4 — Qual é a fórmula mais conhecida de Émile Coué?",
      userAnswer: existingCompMap.get("comp-5-4") || "",
      expectedCriteria: "“Todos os dias, sob todos os pontos de vista, vou cada vez melhor.”",
      status: (existingCompMap.get("comp-5-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-5",
      question: "EXERCÍCIO 5 — O que significa dizer que imaginação e força de vontade podem entrar em conflito?",
      userAnswer: existingCompMap.get("comp-5-5") || "",
      expectedCriteria: "A pessoa pode tentar conscientemente realizar algo enquanto imagina repetidamente o fracasso, aumentando tensão e prejudicando a execução.",
      status: (existingCompMap.get("comp-5-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-6",
      question: "EXERCÍCIO 6 — O que caracteriza um pensamento dominante?",
      userAnswer: existingCompMap.get("comp-5-6") || "",
      expectedCriteria: "Repetição, carga emocional, frequência, imagens associadas e influência sobre decisões e comportamentos.",
      status: (existingCompMap.get("comp-5-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-7",
      question: "EXERCÍCIO 7 — Qual é o primeiro compromisso da Fórmula da Autoconfiança?",
      userAnswer: existingCompMap.get("comp-5-7") || "",
      expectedCriteria: "Reconhecer a capacidade de perseguir o propósito definido e exigir ação persistente e contínua.",
      status: (existingCompMap.get("comp-5-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-8",
      question: "EXERCÍCIO 8 — Por que a fórmula inclui uma imagem mental da pessoa que se pretende tornar?",
      userAnswer: existingCompMap.get("comp-5-8") || "",
      expectedCriteria: "Para definir identidade e comportamento desejados, orientando atenção, decisões e prática.",
      status: (existingCompMap.get("comp-5-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-9",
      question: "EXERCÍCIO 9 — Que componente ético aparece na Fórmula da Autoconfiança?",
      userAnswer: existingCompMap.get("comp-5-9") || "",
      expectedCriteria: "Verdade, justiça, benefício mútuo, cooperação, serviço e redução de ódio, inveja, ciúme, egoísmo e cinismo.",
      status: (existingCompMap.get("comp-5-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-10",
      question: "EXERCÍCIO 10 — O que Sweetland pretende ensinar com a frase “você é uma mente com um corpo”?",
      userAnswer: existingCompMap.get("comp-5-10") || "",
      expectedCriteria: "Que a mente pode assumir maior direção consciente, utilizando o corpo como instrumento de ação, sem negar os limites biológicos reais.",
      status: (existingCompMap.get("comp-5-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — SUGESTÕES QUE TENHO ACEITADO",
      userAnswer: existingCompMap.get("comp-5-11-auto") || "",
      expectedCriteria: "Registre: frase ou ideia recebida; quem ou o que a transmitiu; quando comecei a aceitá-la; emoção associada; comportamento que produz; existe evidência real?; quero mantê-la, ajustá-la ou abandoná-la?",
      status: (existingCompMap.get("comp-5-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — MINHA FRASE DOMINANTE",
      userAnswer: existingCompMap.get("comp-5-12-auto") || "",
      expectedCriteria: "Responda: Que frase repito quando encontro dificuldade? Essa frase descreve um fato ou ataca minha identidade? Que imagem ela cria? Que comportamento produz? Como posso reformulá-la sem mentir? Estrutura: 'Hoje estou enfrentando ___, mas posso executar ___.'",
      status: (existingCompMap.get("comp-5-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — CONFLITO ENTRE VONTADE E IMAGINAÇÃO",
      userAnswer: existingCompMap.get("comp-5-13-auto") || "",
      expectedCriteria: "Registre: o que estou tentando fazer; o que digo conscientemente; o que imagino que acontecerá; que emoção surge; como meu corpo reage; qual imagem de execução posso ensaiar; qual pequena tentativa farei.",
      status: (existingCompMap.get("comp-5-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — AUTOCONFIANÇA BASEADA EM EVIDÊNCIA",
      userAnswer: existingCompMap.get("comp-5-14-auto") || "",
      expectedCriteria: "Responda: Em qual habilidade quero aumentar a confiança? Que competência ainda preciso desenvolver? Qual é meu nível atual? Qual é a menor tentativa possível? Que evidência demonstrará progresso? Quando repetirei?",
      status: (existingCompMap.get("comp-5-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-5-15-auto",
      question: "EXERCÍCIO 15 (AUTOCONHECIMENTO 5) — MENTE E CORPO",
      userAnswer: existingCompMap.get("comp-5-15-auto") || "",
      expectedCriteria: "Registre: comportamento corporal que desejo treinar; pensamento que costuma antecedê-lo; gatilho; resposta atual; nova resposta; limite físico que deve ser respeitado; apoio necessário; evidência.",
      status: (existingCompMap.get("comp-5-15-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-5-1-24h",
      principle: "Uma afirmação comprovada por ação (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Criar uma frase verdadeira, específica e ligada a uma ação executável em até 24 horas. Registre: frase escolhida, comportamento correspondente, horário, local, obstáculo provável, resposta ao obstáculo, evidência exigida, evidência registrada, resultado e aprendizado.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-5-2-7d",
      principle: "Autossugestão com evidência (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Durante sete dias: repetir a frase pela manhã e à noite; recuperar a frase diante do gatilho definido; executar a ação correspondente; registrar uma evidência; avaliar se a frase influenciou o comportamento. Registre o acompanhamento diário.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-5-3-formula",
      principle: "Compromissos da Fórmula da Autoconfiança",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Contínuo",
      requiredEvidence: "Prática e aplicação dos 5 compromissos da Fórmula da Autoconfiança de Napoleon Hill (Ação Persistente, Identidade Desejada, Desenvolvimento da Autoconfiança, Objetivo Definido e Ética/Cooperação).",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-5-1",
    script: "Explicação das páginas 51 a 60 em 5 minutos. Roteiro: 1. Por que repetir um princípio ao longo do dia; 2. A função dos gatilhos ambientais; 3. A mensagem central do poema; 4. O que é autossugestão; 5. A fórmula de Émile Coué; 6. Conflito entre imaginação e força de vontade; 7. O que é pensamento dominante; 8. Os compromissos da Fórmula da Autoconfiança; 9. Ética e cooperação; 10. O significado de ser uma mente com um corpo. Pergunta de síntese: Como eu explicaria, em até 60 segundos, a diferença entre repetir uma frase vazia e construir autoconfiança por meio de ação?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. Por que repetir uma filosofia três vezes ao dia?",
    "2. Qual é a função do ambiente na autossugestão?",
    "3. Qual é a principal mensagem do poema?",
    "4. Quem foi Émile Coué?",
    "5. Qual é sua fórmula mais conhecida?",
    "6. Em quais horários a prática é recomendada?",
    "7. O que acontece quando vontade e imaginação entram em conflito?",
    "8. O que é um pensamento dominante?",
    "9. Qual é o primeiro compromisso da Fórmula da Autoconfiança?",
    "10. Quanto tempo Hill sugere dedicar à imagem da pessoa desejada?",
    "11. Quanto tempo sugere dedicar ao desenvolvimento da confiança?",
    "12. Por que o objetivo deve ser escrito?",
    "13. Que valores éticos aparecem na fórmula?",
    "14. Qual é o papel da cooperação?",
    "15. O que significa ser uma mente com um corpo?",
    "16. O corpo é tratado como inimigo?",
    "17. Como uma afirmação deve ser ligada à execução?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-5-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "Por que repetir um princípio ao longo do dia?",
      back: "Para mantê-lo acessível e aumentar a chance de recuperá-lo no momento da decisão ou da ação."
    },
    {
      front: "O que é autossugestão?",
      back: "Repetição deliberada de uma ideia escolhida pela própria pessoa, com o objetivo de influenciar atenção, expectativa e comportamento."
    },
    {
      front: "Qual é a fórmula mais conhecida de Émile Coué?",
      back: "“Todos os dias, sob todos os pontos de vista, vou cada vez melhor.”"
    },
    {
      front: "Quando Coué recomenda a prática?",
      back: "Principalmente ao acordar e antes de dormir."
    },
    {
      front: "O que significa conflito entre vontade e imaginação?",
      back: "Tentar conscientemente realizar uma ação enquanto se imagina repetidamente o fracasso, aumentando tensão e interferindo na execução."
    },
    {
      front: "O que é um pensamento dominante?",
      back: "Uma ideia frequentemente repetida, emocionalmente carregada e capaz de influenciar interpretações, decisões e comportamentos."
    },
    {
      front: "Como começa a Fórmula da Autoconfiança?",
      back: "Com a afirmação de capacidade para perseguir um propósito definido e a promessa de ação persistente e contínua."
    },
    {
      front: "Quanto tempo Hill propõe para imaginar a pessoa que se pretende tornar?",
      back: "Trinta minutos por dia."
    },
    {
      front: "Quanto tempo Hill propõe para exigir o desenvolvimento da autoconfiança?",
      back: "Dez minutos por dia."
    },
    {
      front: "Por que escrever o objetivo principal?",
      back: "Para torná-lo claro, estável, revisável e capaz de orientar decisões e ações."
    },
    {
      front: "Que componente ético existe na Fórmula da Autoconfiança?",
      back: "Verdade, justiça, benefício mútuo, serviço, cooperação e abandono de ódio, inveja, ciúme, egoísmo e cinismo."
    },
    {
      front: "Autoconfiança é arrogância?",
      back: "Não. Autoconfiança reconhece capacidade e responsabilidade; arrogância desvaloriza os outros e ignora limites."
    },
    {
      front: "O que significa “uma mente com um corpo”?",
      back: "A mente assume direção consciente, enquanto o corpo funciona como instrumento de expressão e ação."
    },
    {
      front: "O corpo deve ser ignorado ou dominado à força?",
      back: "Não. Ele deve ser cuidado, ouvido e treinado dentro de seus limites biológicos e médicos reais."
    },
    {
      front: "Qual é a sequência prática deste bloco?",
      back: "Ideia, repetição, expectativa, ação, evidência e fortalecimento da confiança."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-5-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-5-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-5-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-5-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-5-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 5 (Páginas 51 a 60)",
      keyPoints: [
        "Repetição e Lembretes Ambientais",
        "O Poema da Convicção (Página 52)",
        "Émile Coué e a Autossugestão Consciente",
        "Fórmula da Autoconfiança de Napoleon Hill",
        "Texto n.º 2: Você é uma mente com um corpo"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay6SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-6-1",
      question: "EXERCÍCIO 1 — O que Sweetland pretende ensinar ao dizer que somos uma mente com um corpo?",
      userAnswer: existingCompMap.get("comp-6-1") || "",
      expectedCriteria: "Que a mente pode assumir maior direção consciente e utilizar o corpo como instrumento de ação, sem negar necessidades ou limitações reais.",
      status: (existingCompMap.get("comp-6-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-2",
      question: "EXERCÍCIO 2 — Quais funções o autor atribui à mente consciente?",
      userAnswer: existingCompMap.get("comp-6-2") || "",
      expectedCriteria: "Escolha, raciocínio, planejamento, análise, decisão e direção da atenção.",
      status: (existingCompMap.get("comp-6-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-3",
      question: "EXERCÍCIO 3 — Por que Sweetland chama o subconsciente de mente criativa?",
      userAnswer: existingCompMap.get("comp-6-3") || "",
      expectedCriteria: "Porque considera que ela organiza respostas, funções automáticas e padrões a partir do material repetidamente recebido.",
      status: (existingCompMap.get("comp-6-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-4",
      question: "EXERCÍCIO 4 — O que o exemplo de dormir pensando num problema procura demonstrar?",
      userAnswer: existingCompMap.get("comp-6-4") || "",
      expectedCriteria: "Que informações podem continuar sendo reorganizadas fora da atenção consciente, favorecendo novas associações.",
      status: (existingCompMap.get("comp-6-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-5",
      question: "EXERCÍCIO 5 — O que caracteriza um pensamento capaz de formar padrão?",
      userAnswer: existingCompMap.get("comp-6-5") || "",
      expectedCriteria: "Frequência, repetição, emoção, imagens associadas e aceitação como referência.",
      status: (existingCompMap.get("comp-6-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-6",
      question: "EXERCÍCIO 6 — O que significa “aja como se fosse impossível falhar”?",
      userAnswer: existingCompMap.get("comp-6-6") || "",
      expectedCriteria: "Executar com atenção plena sem usar a possibilidade de fracasso como motivo para paralisar, preservando planejamento e responsabilidade.",
      status: (existingCompMap.get("comp-6-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-7",
      question: "EXERCÍCIO 7 — Por que a técnica do espelho começa pela postura e pela respiração?",
      userAnswer: existingCompMap.get("comp-6-7") || "",
      expectedCriteria: "Para preparar o estado corporal e reduzir contradição entre linguagem, voz e presença física.",
      status: (existingCompMap.get("comp-6-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-8",
      question: "EXERCÍCIO 8 — Quais canais participam da técnica do espelho?",
      userAnswer: existingCompMap.get("comp-6-8") || "",
      expectedCriteria: "Visual, auditivo e corporal.",
      status: (existingCompMap.get("comp-6-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-9",
      question: "EXERCÍCIO 9 — Por que o autor recomenda proteger a prática de zombaria?",
      userAnswer: existingCompMap.get("comp-6-9") || "",
      expectedCriteria: "Porque uma nova convicção ainda pode ser frágil e o ridículo pode produzir vergonha, dúvida e abandono.",
      status: (existingCompMap.get("comp-6-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-10",
      question: "EXERCÍCIO 10 — O que significa dizer que imagens são padrões?",
      userAnswer: existingCompMap.get("comp-6-10") || "",
      expectedCriteria: "Que cenas mentais repetidas influenciam expectativas, emoções e comportamentos, podendo tornar determinadas respostas mais acessíveis.",
      status: (existingCompMap.get("comp-6-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — QUEM ESTÁ NO COMANDO?",
      userAnswer: existingCompMap.get("comp-6-11-auto") || "",
      expectedCriteria: "Responda: Em qual situação costumo dizer que 'não tenho controle'? Qual impulso aparece? Que resposta automática executo? O que realmente não está sob meu controle? O que está sob meu controle? Qual pequena resposta posso treinar?",
      status: (existingCompMap.get("comp-6-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — PENSAMENTO QUE ESTOU ALIMENTANDO",
      userAnswer: existingCompMap.get("comp-6-12-auto") || "",
      expectedCriteria: "Registre: pensamento recorrente; frequência; emoção; imagem associada; comportamento produzido; consequência; desejo fortalecê-lo ou substituí-lo?; nova formulação; nova ação.",
      status: (existingCompMap.get("comp-6-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — AÇÃO SEM NEGOCIAÇÃO",
      userAnswer: existingCompMap.get("comp-6-13-auto") || "",
      expectedCriteria: "Responda: Que tarefa estou adiando porque antecipo a possibilidade de falhar? Especifique: tarefa; medo; cenário imaginado; ação mínima; horário; risco real; preparação necessária; evidência.",
      status: (existingCompMap.get("comp-6-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — MINHA IMAGEM DOMINANTE",
      userAnswer: existingCompMap.get("comp-6-14-auto") || "",
      expectedCriteria: "Responda: Quando penso no meu objetivo, qual cena aparece primeiro? Vejo execução ou apenas resultado? Vejo tentativa ou fracasso? Que obstáculo aparece? Como quero responder a ele? Qual cena mais realista representa a execução correta?",
      status: (existingCompMap.get("comp-6-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-15-auto",
      question: "EXERCÍCIO 15 (AUTOCONHECIMENTO 5) — FRASE DE ESPELHO",
      userAnswer: existingCompMap.get("comp-6-15-auto") || "",
      expectedCriteria: "Registre: comportamento desejado; capacidade desenvolvível; frase ('Estou construindo ___ e hoje executarei ___'); ação correspondente; prazo; evidência; nível de confiança antes e depois.",
      status: (existingCompMap.get("comp-6-15-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-6-16-auto",
      question: "EXERCÍCIO 16 (AUTOCONHECIMENTO 6) — CRÍTICA OU ZOMBARIA?",
      userAnswer: existingCompMap.get("comp-6-16-auto") || "",
      expectedCriteria: "Registre uma fala recebida: frase; contexto; havia fato ou apenas ataque?; havia orientação?; preciso considerar a crítica?; preciso proteger o processo?; resposta madura.",
      status: (existingCompMap.get("comp-6-16-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-6-1-24h",
      principle: "Agir antes de negociar com o medo (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolher uma ação pequena que vem sendo adiada pela antecipação de fracasso e executá-la em até 24 horas. Registre: ação, medo principal, risco real, preparação, primeiro movimento, horário, duração, evidência, resultado e aprendizado.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-6-2-7d",
      principle: "Imagem, declaração e evidência (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Durante sete dias: escolher uma frase de direção; praticar a técnica do espelho pela manhã; recuperar a frase antes da ação; executar o comportamento correspondente; registrar uma evidência; praticar novamente à noite; revisar a imagem dominante.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-6-3-espelho",
      principle: "Técnica do Espelho: Palavra, Postura e Ação",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Contínuo",
      requiredEvidence: "Prática diária da postura, respiração, olhar nos próprios olhos, declaração da frase de direção e comprovação da frase por meio de uma ação concreta registrada.",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-6-1",
    script: "Explicação das páginas 61 a 70 em 5 minutos. Roteiro: 1. O significado de ser uma mente com um corpo; 2. A declaração “eu sou o mestre do meu ser”; 3. Mente consciente e mente criativa; 4. Como pensamentos repetidos formam padrões; 5. O exemplo de dormir pensando num problema; 6. A diferença entre pensamento ocasional e dominante; 7. “Aja como se fosse impossível falhar”; 8. A preparação corporal da técnica do espelho; 9. Os canais visual, auditivo e corporal; 10. Por que imagens mentais influenciam comportamento. Pergunta de síntese: Como eu explicaria, em até 60 segundos, por que uma frase só ganha força quando é ligada a imagem, postura e ação?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. O que significa ser uma mente com um corpo?",
    "2. Qual é a declaração central de Sweetland?",
    "3. Que funções pertencem à mente consciente?",
    "4. Por que o subconsciente é chamado de mente criativa?",
    "5. Que funções automáticas são citadas?",
    "6. O que demonstra o exemplo de dormir pensando num problema?",
    "7. Que tipo de pensamento tende a formar padrão?",
    "8. Qual é o ciclo entre pensamento e comportamento?",
    "9. O que significa agir como se fosse impossível falhar?",
    "10. Essa frase elimina riscos reais?",
    "11. Como começa a técnica do espelho?",
    "12. Quantas respirações profundas são sugeridas?",
    "13. Quais canais participam da prática?",
    "14. Em quais momentos do dia ela é recomendada?",
    "15. Por que escrever uma palavra no espelho?",
    "16. Por que proteger a prática de zombaria?",
    "17. O que significa dizer que a mente pensa por imagens?",
    "18. Visualização substitui ação?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-6-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que significa “você é uma mente com um corpo”?",
      back: "A mente assume maior direção consciente, enquanto o corpo funciona como instrumento de ação e expressão."
    },
    {
      front: "Qual é a declaração central de Sweetland?",
      back: "“Eu sou o mestre do meu ser.”"
    },
    {
      front: "Quais são as funções da mente consciente?",
      back: "Pensar deliberadamente, analisar, escolher, planejar, decidir e dirigir a atenção."
    },
    {
      front: "O que é a mente criativa no modelo do autor?",
      back: "A dimensão subconsciente associada a funções automáticas, hábitos e processamento de pensamentos repetidos."
    },
    {
      front: "Pensar ocasionalmente e pensar de forma dominante são iguais?",
      back: "Não. Um pensamento dominante é frequente, emocional, visualizado e capaz de influenciar decisões e comportamentos."
    },
    {
      front: "O que significa “aja como se fosse impossível falhar”?",
      back: "Executar com atenção plena sem permitir que a antecipação da derrota paralise a ação."
    },
    {
      front: "A frase autoriza ignorar riscos?",
      back: "Não. Planejamento, responsabilidade e avaliação de riscos continuam necessários."
    },
    {
      front: "Como começa a técnica do espelho?",
      back: "Com postura firme, respiração profunda e contato visual direto consigo mesmo."
    },
    {
      front: "Quais canais participam da técnica do espelho?",
      back: "Visual, auditivo e corporal."
    },
    {
      front: "Quando a prática deve ser realizada?",
      back: "Preferencialmente pela manhã e à noite."
    },
    {
      front: "Para que serve uma palavra escrita no espelho?",
      back: "Funcionar como gatilho visual para recuperar o objetivo ou comportamento escolhido."
    },
    {
      front: "Por que proteger uma nova convicção?",
      back: "Porque zombaria e deboche podem produzir vergonha, dúvida e abandono antes que o padrão esteja fortalecido."
    },
    {
      front: "O que significa “imagens são padrões”?",
      back: "Imagens mentais repetidas influenciam expectativas, emoções e comportamentos."
    },
    {
      front: "Visualização produz resultado sozinha?",
      back: "Não. Ela é mais útil quando prepara uma execução real e conduz a ação."
    },
    {
      front: "Qual é a sequência prática deste bloco?",
      back: "Pensamento, imagem, estado, ação, repetição, evidência e padrão."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-6-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-6-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-6-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-6-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-6-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "Estudo guiado do Dia 6 (Páginas 61 a 70)",
      keyPoints: [
        "Você é uma mente com um corpo: Eu sou o mestre do meu ser",
        "Duas Formas de Funcionamento da Mente (Consciente x Criativa)",
        "O Padrão Habitual n.º 3: Aja como se fosse impossível falhar",
        "Técnica do Espelho (Claude Bristol): Palavra, Postura e Ação",
        "Texto n.º 3: Imagens Mentais são Padrões"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function getDay7SpecificExercises(existingDay?: Partial<StudyDayItem>) {
  const existingCompMap = new Map<string, string>();
  if (existingDay?.comprehensionExercises) {
    existingDay.comprehensionExercises.forEach(e => {
      if (e.userAnswer) existingCompMap.set(e.id, e.userAnswer);
    });
  }

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: "comp-7-1",
      question: "EXERCÍCIO 1 — O que Sweetland pretende ensinar com a ideia de dieta mental?",
      userAnswer: existingCompMap.get("comp-7-1") || "",
      expectedCriteria: "Observar quais pensamentos, imagens e interpretações são aceitos e repetidos, reduzindo padrões destrutivos e construindo respostas úteis.",
      status: (existingCompMap.get("comp-7-1")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-2",
      question: "EXERCÍCIO 2 — Qual é a função do medidor de pensamentos?",
      userAnswer: existingCompMap.get("comp-7-2") || "",
      expectedCriteria: "Criar autoconsciência sobre a direção do pensamento e ajudar a redirecioná-lo antes que se torne um ciclo automático.",
      status: (existingCompMap.get("comp-7-2")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-3",
      question: "EXERCÍCIO 3 — Quando um pensamento negativo pode ser útil?",
      userAnswer: existingCompMap.get("comp-7-3") || "",
      expectedCriteria: "Quando identifica risco, problema, erro ou necessidade de preparação e conduz a uma ação.",
      status: (existingCompMap.get("comp-7-3")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-4",
      question: "EXERCÍCIO 4 — Quais são as quatro causas apresentadas para saber o que fazer e não executar?",
      userAnswer: existingCompMap.get("comp-7-4") || "",
      expectedCriteria: "1. ignorância; 2. arrogância; 3. egoísmo; 4. irresponsabilidade.",
      status: (existingCompMap.get("comp-7-4")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-5",
      question: "EXERCÍCIO 5 — Por que irresponsabilidade é apresentada como a pior?",
      userAnswer: existingCompMap.get("comp-7-5") || "",
      expectedCriteria: "Porque a pessoa sabe o que precisa fazer, entende a situação e, mesmo assim, não assume a execução.",
      status: (existingCompMap.get("comp-7-5")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-6",
      question: "EXERCÍCIO 6 — O que o livro procura ilustrar por meio do efeito Dunning-Kruger?",
      userAnswer: existingCompMap.get("comp-7-6") || "",
      expectedCriteria: "Que pessoas com baixa habilidade podem avaliar sua competência acima do que seus resultados demonstram e rejeitar aprendizagem ou feedback.",
      status: (existingCompMap.get("comp-7-6")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-7",
      question: "EXERCÍCIO 7 — Qual é o movimento contrário apresentado pela síndrome do impostor?",
      userAnswer: existingCompMap.get("comp-7-7") || "",
      expectedCriteria: "Pessoas capacitadas podem subestimar conquistas, considerar sucesso como sorte e sentir que não merecem sua posição.",
      status: (existingCompMap.get("comp-7-7")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-8",
      question: "EXERCÍCIO 8 — Qual é a diferença entre perfeição e perfeccionismo apresentada no livro?",
      userAnswer: existingCompMap.get("comp-7-8") || "",
      expectedCriteria: "Perfeição seria um estado completo e sem melhorias; perfeccionismo pode significar fazer o melhor possível com os recursos e prazo, mas se torna prejudicial quando causa adiamento.",
      status: (existingCompMap.get("comp-7-8")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-9",
      question: "EXERCÍCIO 9 — O que diferencia um padrão perfeccionista de um alto padrão?",
      userAnswer: existingCompMap.get("comp-7-9") || "",
      expectedCriteria: "O padrão perfeccionista exige ausência de erro e liga desempenho ao valor pessoal; o alto padrão exige esforço, responsabilidade, aprendizado e melhoria contínua.",
      status: (existingCompMap.get("comp-7-9")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-10",
      question: "EXERCÍCIO 10 — Qual é a função dos cartões no texto sobre desejo?",
      userAnswer: existingCompMap.get("comp-7-10") || "",
      expectedCriteria: "Manter o desejo visível, presente e relacionado a imagens, decisões, ideias e ações.",
      status: (existingCompMap.get("comp-7-10")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-11-auto",
      question: "EXERCÍCIO 11 (AUTOCONHECIMENTO 1) — MEU PONTEIRO MENTAL",
      userAnswer: existingCompMap.get("comp-7-11-auto") || "",
      expectedCriteria: "Responda: Que pensamento dominou meu dia? Para qual lado meu ponteiro foi? O pensamento descrevia um fato? Produziu preparação ou paralisia? Que ação poderia redirecioná-lo? Que evidência mostra mudança de direção?",
      status: (existingCompMap.get("comp-7-11-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-12-auto",
      question: "EXERCÍCIO 12 (AUTOCONHECIMENTO 2) — POR QUE NÃO ESTOU FAZENDO? (DIAGNÓSTICO DAS 4 CAUSAS)",
      userAnswer: existingCompMap.get("comp-7-12-auto") || "",
      expectedCriteria: "Escolha uma tarefa real. Preencha: tarefa; conhecimento que possuo; conhecimento que falta; ajuda que tenho rejeitado; impacto sobre outras pessoas; responsabilidade que preciso assumir; outro fator envolvido; próxima ação; prazo; evidência.",
      status: (existingCompMap.get("comp-7-12-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-13-auto",
      question: "EXERCÍCIO 13 (AUTOCONHECIMENTO 3) — SUPERESTIMAÇÃO OU SUBESTIMAÇÃO?",
      userAnswer: existingCompMap.get("comp-7-13-auto") || "",
      expectedCriteria: "Campos: habilidade; avaliação pessoal (0 a 10); evidência favorável; evidência contrária; feedback recebido; resultado observável; conclusão provisória; próximo teste.",
      status: (existingCompMap.get("comp-7-13-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-14-auto",
      question: "EXERCÍCIO 14 (AUTOCONHECIMENTO 4) — MINHA REGRA PERFECCIONISTA",
      userAnswer: existingCompMap.get("comp-7-14-auto") || "",
      expectedCriteria: "Completar: 'Eu acredito que preciso ___.' Responda: Existe palavra absoluta? O que temo se errar? Que comportamento essa regra produz? O que estou adiando? Qual alto padrão equivalente? Qual a versão suficiente? Quando entregarei? Como melhorarei?",
      status: (existingCompMap.get("comp-7-14-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-15-auto",
      question: "EXERCÍCIO 15 (AUTOCONHECIMENTO 5) — APROVAÇÃO E LIMITES",
      userAnswer: existingCompMap.get("comp-7-15-auto") || "",
      expectedCriteria: "Responda: De quem procuro aprovação? O que faço para evitar desapontar? Que custo isso produz? Qual responsabilidade realmente é minha? Que expectativa não consigo controlar? Como agir com respeito sem abandonar meus limites?",
      status: (existingCompMap.get("comp-7-15-auto")?.trim() ? "respondido" : "nao_iniciado")
    },
    {
      id: "comp-7-16-auto",
      question: "EXERCÍCIO 16 (AUTOCONHECIMENTO 6) — DESEJO OU VONTADE PASSAGEIRA? (DESEJO VISÍVEL)",
      userAnswer: existingCompMap.get("comp-7-16-auto") || "",
      expectedCriteria: "Analise: o que desejo; por que desejo; há quanto tempo; preço disposto a pagar; ação executada; evidência existente; desejo real ou fantasia?; manter, ajustar ou abandonar?",
      status: (existingCompMap.get("comp-7-16-auto")?.trim() ? "respondido" : "nao_iniciado")
    }
  ];

  const existingApps = existingDay?.practicalApplications;
  const practicalApplications: PracticalApplicationExercise[] = (existingApps && existingApps.length > 0) ? existingApps : [
    {
      id: "app-7-1-24h",
      principle: "Entregar sem esperar perfeição (24 Horas)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "24 Horas",
      requiredEvidence: "Escolher uma tarefa que esteja sendo adiada por perfeccionismo e concluir uma versão responsável dentro de 24 horas. Registre: tarefa, regra perfeccionista, medo, critério mínimo de qualidade, prazo, ação inicial, versão entregue, evidência, feedback e melhoria futura.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-7-2-7d",
      principle: "Dieta mental e altos padrões (7 Dias)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "7 Dias",
      requiredEvidence: "Durante sete dias: 1. registrar um pensamento dominante; 2. classificar sua função; 3. redirecioná-lo; 4. executar uma ação; 5. observar uma regra perfeccionista; 6. reformulá-la como alto padrão; 7. registrar evidência de progresso.",
      registeredEvidence: "",
      status: "pending"
    },
    {
      id: "app-7-3-cartoes",
      principle: "Desejo Visível e Medidor Mental (Cartões)",
      realSituation: "",
      action24h: "",
      action7d: "",
      deadline: "Contínuo",
      requiredEvidence: "Reduzir o desejo a uma palavra ou expressão curta, criar cartões de desejo visível, posicionar nos locais escolhidos (carteira, espelho, mesa, etc.) e registrar ações e ideias emergentes de imediato.",
      registeredEvidence: "",
      status: "pending"
    }
  ];

  const existingComm = existingDay?.communicationExercise;
  const communicationExercise: CommunicationExercise = existingComm || {
    id: "comm-7-1",
    script: "Explicação das páginas 71 a 80 em 5 minutos. Roteiro: 1. O que é a dieta mental; 2. A metáfora do painel do carro; 3. Preocupação útil e preocupação paralisante; 4. O medidor de pensamentos; 5. As quatro causas para saber e não fazer; 6. O efeito Dunning-Kruger; 7. A síndrome do impostor; 8. Perfeição e perfeccionismo; 9. Padrões rígidos e altos padrões; 10. O desejo como força da ação; 11. O exercício dos cartões; 12. A preparação para os seis passos de Hill. Pergunta de síntese: Como eu explicaria, em até 60 segundos, a diferença entre perfeccionismo paralisante e alto padrão?",
    expectedDuration: "5 minutos",
    initialAttempt: "",
    selfEvaluation: "",
    strongPoint: "",
    pointToCorrect: "",
    finalAttempt: "",
    status: "pending"
  };

  const existingRecallMap = new Map<string, { answer: string; result: any; diff: any }>();
  if (existingDay?.activeRecallExercises) {
    existingDay.activeRecallExercises.forEach(r => {
      if (r.userAnswer) existingRecallMap.set(r.id, { answer: r.userAnswer, result: r.result, diff: r.difficulty });
    });
  }

  const recallQuestionsText = [
    "1. O que é dieta mental?",
    "2. Para que serve o medidor de pensamentos?",
    "3. Que emoções o texto relaciona à negatividade?",
    "4. Quando um pensamento negativo é útil?",
    "5. Quais são as quatro causas para saber e não fazer?",
    "6. Qual delas é considerada a pior?",
    "7. O que o livro chama de efeito Dunning-Kruger?",
    "8. Que comportamentos podem aparecer nesse efeito?",
    "9. O que é apresentado como síndrome do impostor?",
    "10. Qual é a diferença entre os dois extremos?",
    "11. O que é perfeição?",
    "12. Como o livro define perfeccionismo?",
    "13. Quando o perfeccionismo se torna prejudicial?",
    "14. Cite três regras perfeccionistas.",
    "15. Cite três altos padrões.",
    "16. Qual é a diferença entre erro e identidade?",
    "17. Qual é o papel do desejo?",
    "18. Para que servem os cartões?",
    "19. Em quais locais podem ser colocados?",
    "20. Por que ideias relacionadas ao desejo devem ser anotadas?"
  ];

  const activeRecallExercises: ActiveRecallExercise[] = recallQuestionsText.map((q, idx) => {
    const id = `recall-7-${idx + 1}`;
    const saved = existingRecallMap.get(id);
    return {
      id,
      question: q,
      userAnswer: saved?.answer || "",
      result: saved?.result || "nao_respondido",
      difficulty: saved?.diff || "medio"
    };
  });

  const existingFlashMap = new Map<string, { rating: any; correct: number; error: number }>();
  if (existingDay?.dayFlashcards) {
    existingDay.dayFlashcards.forEach(f => {
      if (f.rating) existingFlashMap.set(f.id, { rating: f.rating, correct: f.correctCount, error: f.errorCount });
    });
  }

  const flashcardsData = [
    {
      front: "O que é dieta mental?",
      back: "Observação consciente dos pensamentos, imagens e interpretações que são aceitos e repetidos, com redirecionamento de padrões destrutivos."
    },
    {
      front: "O que é o medidor de pensamentos?",
      back: "Uma ferramenta imaginária para perceber se o pensamento está seguindo para uma direção construtiva ou destrutiva."
    },
    {
      front: "Pensamento negativo é sempre inútil?",
      back: "Não. Pode ajudar a identificar riscos, erros, problemas e necessidade de preparação."
    },
    {
      front: "Quais são as quatro causas para saber e não fazer?",
      back: "Ignorância, arrogância, egoísmo e irresponsabilidade."
    },
    {
      front: "Por que irresponsabilidade é considerada a pior?",
      back: "Porque a pessoa sabe o que precisa fazer e ainda assim não assume a execução."
    },
    {
      front: "O que o livro chama de efeito Dunning-Kruger?",
      back: "Tendência apresentada no texto em que pessoas com baixa habilidade podem avaliar a própria capacidade acima do desempenho real."
    },
    {
      front: "Quais comportamentos são associados ao efeito?",
      back: "Acreditar que não precisa aprender, considerar-se melhor que os pares e não reconhecer a evolução dos outros."
    },
    {
      front: "O que é síndrome do impostor no contexto do livro?",
      back: "Padrão em que pessoas capacitadas subestimam conquistas, atribuem sucesso à sorte e sentem que não merecem sua posição."
    },
    {
      front: "O que é perfeição?",
      back: "Um estado considerado terminado, completo e sem possibilidade de melhoria."
    },
    {
      front: "Como o livro define perfeccionismo saudável?",
      back: "Fazer o melhor possível com os recursos existentes e dentro do prazo estabelecido."
    },
    {
      front: "Quando o perfeccionismo se torna prejudicial?",
      back: "Quando causa adiamento, paralisia, medo de entregar e exigência de ausência total de erros."
    },
    {
      front: "Qual é a diferença entre perfeccionismo e alto padrão?",
      back: "Perfeccionismo rígido exige perfeição e condena o erro; alto padrão exige esforço, aprendizado, responsabilidade e melhoria contínua."
    },
    {
      front: "Qual é um exemplo de alto padrão diante do erro?",
      back: "“Vou diminuir meus erros e aprender com cada um deles.”"
    },
    {
      front: "É possível agradar a todos?",
      back: "Não. O alto padrão propõe respeito e ajuda, sem transformar aprovação universal em obrigação."
    },
    {
      front: "Qual é o papel do desejo?",
      back: "Dar energia e direção para a ação, especialmente quando é claro, relevante e acompanhado de comportamento."
    },
    {
      front: "Para que servem os cartões de desejo?",
      back: "Manter o objetivo visível e presente, funcionando como gatilho para ideias, decisões e ações."
    },
    {
      front: "O cartão produz o resultado?",
      back: "Não. Ele apenas recupera a direção; o resultado depende de ação, competência, contexto e continuidade."
    },
    {
      front: "Qual é a sequência prática deste bloco?",
      back: "Perceber, avaliar, reformular, executar, aprender e melhorar."
    }
  ];

  const dayFlashcards: DayFlashcard[] = flashcardsData.map((fc, idx) => {
    const id = `fc-7-${idx + 1}`;
    const saved = existingFlashMap.get(id);
    return {
      id,
      front: fc.front,
      back: fc.back,
      rating: saved?.rating || "nao_revisado",
      correctCount: saved?.correct || 0,
      errorCount: saved?.error || 0
    };
  });

  const scheduledReviews: ScheduledReview[] = existingDay?.scheduledReviews || [
    {
      id: "rev-7-1",
      intervalName: "1_dia",
      intervalLabel: "Revisão de 1 Dia",
      dueDate: "Amanhã",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-7-2",
      intervalName: "3_dias",
      intervalLabel: "Revisão de 3 Dias",
      dueDate: "Em 3 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-7-3",
      intervalName: "7_dias",
      intervalLabel: "Revisão de 7 Dias",
      dueDate: "Em 7 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    },
    {
      id: "rev-7-4",
      intervalName: "30_dias",
      intervalLabel: "Revisão de 30 Dias",
      dueDate: "Em 30 dias",
      status: "pending",
      perceivedRetention: "Pendente"
    }
  ];

  return {
    content: existingDay?.content || {
      accessed: true,
      summaryOverview: "As páginas 71 a 80 continuam o Texto n.º 3 ('Imagens são padrões') e mostram como pensamentos repetidos constroem comportamentos habituais. Ben Sweetland propõe uma dieta mental e o medidor de pensamentos. Joel Jota apresenta as quatro causas para saber e não fazer (ignorância, arrogância, egoísmo e irresponsabilidade), o efeito Dunning-Kruger e a síndrome do impostor. Em seguida, diferencia perfeição de perfeccionismo, propõe trocar padrões perfeccionistas por altos padrões e inicia o Padrão Habitual n.º 5 sobre o desejo definido e os cartões visíveis.",
      keyPoints: [
        "Dieta Mental e Medidor de Pensamentos (Ben Sweetland)",
        "Por que sei e não faço?: Ignorância, Arrogância, Egoísmo e Irresponsabilidade",
        "Dunning-Kruger x Síndrome do Impostor: Competência e Evidência",
        "Perfeccionismo Paralisante vs. Altos Padrões de Excelência",
        "O Desejo Definido e o Exercício dos Cartões Visíveis (Claude Bristol)"
      ]
    },
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function createDefaultExercisesForDay(
  dayNumber: number,
  startPage: number,
  endPage: number,
  answers: StudyFormFields
) {
  if (dayNumber === 1) {
    return getDay1SpecificExercises();
  }
  if (dayNumber === 2) {
    return getDay2SpecificExercises();
  }
  if (dayNumber === 3) {
    return getDay3SpecificExercises();
  }
  if (dayNumber === 4) {
    return getDay4SpecificExercises();
  }
  if (dayNumber === 5) {
    return getDay5SpecificExercises();
  }
  if (dayNumber === 6) {
    return getDay6SpecificExercises();
  }
  if (dayNumber === 7) {
    return getDay7SpecificExercises();
  }

  const content: StudyDayContent = {
    accessed: true,
    summaryOverview: `Estudo guiado das Páginas ${startPage} a ${endPage}.`,
    keyPoints: [answers.ideiaPrincipal || "Padrão de Alta Performance"]
  };

  const comprehensionExercises: ComprehensionExercise[] = [
    {
      id: `comp-${dayNumber}-1`,
      question: `Qual a ideia central extraída da leitura das páginas ${startPage} a ${endPage}?`,
      userAnswer: answers.ideiaPrincipal || '',
      expectedCriteria: 'Identificar a tese principal e sintetizar com clareza.',
      status: answers.ideiaPrincipal ? 'respondido' : 'nao_iniciado'
    },
    {
      id: `comp-${dayNumber}-2`,
      question: `Por que esta tese é indispensável no seu plano de alta performance?`,
      userAnswer: answers.motivoImportancia || '',
      expectedCriteria: 'Demonstrar relação de utilidade prática na rotina.',
      status: answers.motivoImportancia ? 'respondido' : 'nao_iniciado'
    }
  ];

  const practicalApplications: PracticalApplicationExercise[] = [
    {
      id: `app-${dayNumber}-1`,
      principle: answers.ideiaPrincipal || 'Aplicação Imediata do Princípio',
      realSituation: answers.necessidadeConcreta || '',
      action24h: answers.acao24Horas || '',
      action7d: answers.acaoSeteDias || '',
      deadline: '24 Horas',
      requiredEvidence: 'Registro explícito, foto ou anotação do compromisso cumprido',
      registeredEvidence: answers.evidenciaExecucao || '',
      status: (answers.acao24Horas && answers.evidenciaExecucao) ? 'completed' : 'pending'
    }
  ];

  const communicationExercise: CommunicationExercise = {
    id: `comm-${dayNumber}-1`,
    script: `Apresentação em áudio/fala de 5 minutos das páginas ${startPage} a ${endPage}`,
    expectedDuration: '5 minutos',
    initialAttempt: answers.formaExplicacao || '',
    initialAudioRef: undefined,
    selfEvaluation: '',
    strongPoint: '',
    pointToCorrect: '',
    finalAttempt: '',
    finalAudioRef: undefined,
    status: 'pending'
  };

  const activeRecallExercises: ActiveRecallExercise[] = [
    {
      id: `recall-${dayNumber}-1`,
      question: `Sem consultar o livro, qual a lição mais importante das páginas ${startPage} a ${endPage}?`,
      userAnswer: '',
      result: 'nao_respondido',
      difficulty: 'medio'
    },
    {
      id: `recall-${dayNumber}-2`,
      question: `Qual a decisão inegociável você se comprometeu a cumprir a partir desta leitura?`,
      userAnswer: '',
      result: 'nao_respondido',
      difficulty: 'medio'
    }
  ];

  const dayFlashcards: DayFlashcard[] = [
    {
      id: `fc-${dayNumber}-1`,
      front: `Conceito Mestre (Páginas ${startPage}-${endPage})`,
      back: answers.ideiaPrincipal || 'Padrão de Alta Performance',
      rating: 'nao_revisado',
      correctCount: 0,
      errorCount: 0
    },
    {
      id: `fc-${dayNumber}-2`,
      front: `Ação Inegociável de 24 Horas`,
      back: answers.acao24Horas || 'Executar a tarefa definida sem adiar',
      rating: 'nao_revisado',
      correctCount: 0,
      errorCount: 0
    }
  ];

  const scheduledReviews: ScheduledReview[] = [
    {
      id: `rev-${dayNumber}-1`,
      intervalName: '1_dia',
      intervalLabel: 'Revisão de 1 Dia',
      dueDate: 'Amanhã',
      status: 'pending',
      perceivedRetention: 'Pendente'
    },
    {
      id: `rev-${dayNumber}-2`,
      intervalName: '3_dias',
      intervalLabel: 'Revisão de 3 Dias',
      dueDate: 'Em 3 dias',
      status: 'pending',
      perceivedRetention: 'Pendente'
    },
    {
      id: `rev-${dayNumber}-3`,
      intervalName: '7_dias',
      intervalLabel: 'Revisão de 7 Dias',
      dueDate: 'Em 7 dias',
      status: 'pending',
      perceivedRetention: 'Pendente'
    },
    {
      id: `rev-${dayNumber}-4`,
      intervalName: '30_dias',
      intervalLabel: 'Revisão de 30 Dias',
      dueDate: 'Em 30 dias',
      status: 'pending',
      perceivedRetention: 'Pendente'
    }
  ];

  return {
    content,
    comprehensionExercises,
    practicalApplications,
    communicationExercise,
    activeRecallExercises,
    dayFlashcards,
    scheduledReviews
  };
}

export function evaluateBlock1Status(day: StudyDayItem): BlockStatus {
  if (day.overallStatus === 'pending') return 'pending';
  if (day.overallStatus === 'completed') return 'completed';

  const contentAccessed = day.content?.accessed ?? false;

  const compList = day.comprehensionExercises || [];
  const hasComp = compList.length > 0;
  const allCompAnswered = hasComp && compList.every(c => c.userAnswer && c.userAnswer.trim().length > 0);

  const appList = day.practicalApplications || [];
  const hasApp = appList.length > 0;
  const hasAppWithEvidence = hasApp && appList.some(
    app => app.action24h && app.action24h.trim().length > 0 && app.registeredEvidence && app.registeredEvidence.trim().length > 0
  );

  if (contentAccessed && allCompAnswered && hasAppWithEvidence) {
    return 'completed';
  }

  const partiallyDone = contentAccessed || compList.some(c => c.userAnswer && c.userAnswer.trim().length > 0) || appList.some(app => app.action24h && app.action24h.trim().length > 0);
  return partiallyDone ? 'in_progress' : (day.overallStatus || 'pending');
}

export function evaluateBlock2Status(day: StudyDayItem): BlockStatus {
  if (day.overallStatus === 'pending') return 'pending';
  if (day.overallStatus === 'completed') return 'completed';

  const comm = day.communicationExercise;
  if (!comm) return 'pending';

  const hasInitial = !!(comm.initialAttempt && comm.initialAttempt.trim().length > 0);
  const hasSelfEval = !!(comm.selfEvaluation && comm.selfEvaluation.trim().length > 0);
  const hasPointToCorrect = !!(comm.pointToCorrect && comm.pointToCorrect.trim().length > 0);
  const hasFinal = !!(comm.finalAttempt && comm.finalAttempt.trim().length > 0);

  if (hasInitial && hasSelfEval && hasPointToCorrect && hasFinal) {
    return 'completed';
  }

  const partiallyDone = hasInitial || hasSelfEval || hasPointToCorrect || hasFinal;
  return partiallyDone ? 'in_progress' : (day.overallStatus || 'pending');
}

export function evaluateBlock3Status(day: StudyDayItem): BlockStatus {
  if (day.overallStatus === 'pending') return 'pending';
  if (day.overallStatus === 'completed') return 'completed';

  const recallList = day.activeRecallExercises || [];
  const hasRecall = recallList.length > 0;
  const allRecallAnswered = hasRecall && recallList.every(r => r.userAnswer && r.userAnswer.trim().length > 0 && r.result !== 'nao_respondido');

  const flashList = day.dayFlashcards || [];
  const hasFlash = flashList.length > 0;
  const allFlashRated = hasFlash && flashList.every(f => f.rating && f.rating !== 'nao_revisado');

  const revList = day.scheduledReviews || [];
  const hasNextReviewScheduled = revList.length > 0 && revList.some(r => r.dueDate && r.dueDate.trim().length > 0);

  if (allRecallAnswered && allFlashRated && hasNextReviewScheduled) {
    return 'completed';
  }

  const partiallyDone = recallList.some(r => r.userAnswer && r.userAnswer.trim().length > 0) || flashList.some(f => f.rating && f.rating !== 'nao_revisado') || revList.some(r => r.status === 'completed');
  return partiallyDone ? 'in_progress' : (day.overallStatus || 'pending');
}

export function recalculateDayStatuses(day: StudyDayItem): StudyDayItem {
  let overallStatus: BlockStatus = day.overallStatus || 'pending';

  // If manually specified pending/completed/in_progress, prioritize user override
  if (day.overallStatus === 'pending') {
    overallStatus = 'pending';
  } else if (day.overallStatus === 'completed') {
    overallStatus = 'completed';
  } else {
    const readingStatus = evaluateBlock1Status(day);
    const communicationStatus = evaluateBlock2Status(day);
    const reviewStatus = evaluateBlock3Status(day);
    const statuses = [readingStatus, communicationStatus, reviewStatus];

    if (statuses.every(s => s === 'completed')) {
      overallStatus = 'completed';
    } else if (statuses.some(s => s === 'revisao_necessaria')) {
      overallStatus = 'revisao_necessaria';
    } else if (statuses.some(s => s === 'completed' || s === 'in_progress')) {
      overallStatus = 'in_progress';
    } else {
      overallStatus = 'pending';
    }
  }

  const readingStatus = overallStatus === 'pending' ? 'pending' : (overallStatus === 'completed' ? 'completed' : evaluateBlock1Status({ ...day, overallStatus }));
  const communicationStatus = overallStatus === 'pending' ? 'pending' : (overallStatus === 'completed' ? 'completed' : evaluateBlock2Status({ ...day, overallStatus }));
  const reviewStatus = overallStatus === 'pending' ? 'pending' : (overallStatus === 'completed' ? 'completed' : evaluateBlock3Status({ ...day, overallStatus }));

  const updatedDay = {
    ...day,
    readingStatus,
    communicationStatus,
    reviewStatus,
    overallStatus
  };

  return {
    ...updatedDay,
    nextAction: computeNextAction(updatedDay)
  };
}

export function computeNextAction(day: StudyDayItem): string {
  if (day.overallStatus === 'completed') {
    return `Dia ${day.dayNumber} 100% concluído com todos os critérios cumpridos.`;
  }

  if (day.dayNumber === 1) {
    return "Responder os exercícios de compreensão do Dia 1 e executar uma decisão consciente contra um padrão automático.";
  }

  if (day.dayNumber === 2) {
    return "Responder os exercícios de compreensão do Dia 2 e realizar um treino mental deliberado de 10 minutos.";
  }

  if (day.dayNumber === 3) {
    return "Responder os exercícios de compreensão do Dia 3 e transformar uma ideia do bloco em ação nas próximas 24 horas.";
  }

  if (day.dayNumber === 4) {
    return "Responder os exercícios de compreensão do Dia 4 e criar uma evidência concreta de progresso nas próximas 24 horas.";
  }

  if (day.dayNumber === 5) {
    return "Ler o poema da convicção, responder os exercícios de compreensão do Dia 5 e comprovar uma afirmação por meio de uma ação nas próximas 24 horas.";
  }

  if (day.dayNumber === 6) {
    return "Responder os exercícios de compreensão do Dia 6, criar uma frase verdadeira para a técnica do espelho e comprová-la com uma ação nas próximas 24 horas.";
  }

  if (day.dayNumber === 7) {
    return "Responder os exercícios de compreensão do Dia 7, reformular uma regra perfeccionista e entregar uma tarefa responsável nas próximas 24 horas.";
  }

  if (day.readingStatus !== 'completed') {
    if (day.dayNumber <= 3 && day.readingStatus === 'revisao_necessaria') {
      return `Revisão necessária (Dia ${day.dayNumber}): preencher exercícios de compreensão e registrar evidências (Páginas ${day.startPage}-${day.endPage}).`;
    }
    return `Completar perguntas de compreensão e registrar evidência da ação de 24h (Páginas ${day.startPage}-${day.endPage}).`;
  }

  if (day.communicationStatus !== 'completed') {
    return `Registrar tentativa inicial, autoavaliação, ponto a corrigir e tentativa final de comunicação (Páginas ${day.startPage}-${day.endPage}).`;
  }

  if (day.reviewStatus !== 'completed') {
    return `Completar recuperação ativa sem olhar o livro e classificar todos os flashcards do dia.`;
  }

  return `Realizar os exercícios do Dia ${day.dayNumber}.`;
}

export function ensureDayExercises(day: StudyDayItem): StudyDayItem {
  if (day.dayNumber === 1) {
    const day1Specs = getDay1SpecificExercises(day);
    const updatedDay1: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 11,
      endPage: 20,
      pagesRange: "Páginas 11 a 20",
      title: "Programação mental, propósito e direção consciente",
      content: day1Specs.content,
      comprehensionExercises: day1Specs.comprehensionExercises,
      practicalApplications: day1Specs.practicalApplications,
      communicationExercise: day1Specs.communicationExercise,
      activeRecallExercises: day1Specs.activeRecallExercises,
      dayFlashcards: day1Specs.dayFlashcards,
      scheduledReviews: day1Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay1);
  }

  if (day.dayNumber === 2) {
    const day2Specs = getDay2SpecificExercises(day);
    const updatedDay2: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 21,
      endPage: 30,
      pagesRange: "Páginas 21 a 30",
      title: "Neuroplasticidade, pensamento focado e treinamento da mente",
      content: day2Specs.content,
      comprehensionExercises: day2Specs.comprehensionExercises,
      practicalApplications: day2Specs.practicalApplications,
      communicationExercise: day2Specs.communicationExercise,
      activeRecallExercises: day2Specs.activeRecallExercises,
      dayFlashcards: day2Specs.dayFlashcards,
      scheduledReviews: day2Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay2);
  }

  if (day.dayNumber === 3) {
    const day3Specs = getDay3SpecificExercises(day);
    const updatedDay3: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 31,
      endPage: 40,
      pagesRange: "Páginas 31 a 40",
      title: "Leitura ativa, aplicação do conhecimento e determinação",
      content: day3Specs.content,
      comprehensionExercises: day3Specs.comprehensionExercises,
      practicalApplications: day3Specs.practicalApplications,
      communicationExercise: day3Specs.communicationExercise,
      activeRecallExercises: day3Specs.activeRecallExercises,
      dayFlashcards: day3Specs.dayFlashcards,
      scheduledReviews: day3Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay3);
  }

  if (day.dayNumber === 4) {
    const day4Specs = getDay4SpecificExercises(day);
    const updatedDay4: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 41,
      endPage: 50,
      pagesRange: "Páginas 41 a 50",
      title: "Controle do pensamento, aceitação, visualização e inevitabilidade",
      content: day4Specs.content,
      comprehensionExercises: day4Specs.comprehensionExercises,
      practicalApplications: day4Specs.practicalApplications,
      communicationExercise: day4Specs.communicationExercise,
      activeRecallExercises: day4Specs.activeRecallExercises,
      dayFlashcards: day4Specs.dayFlashcards,
      scheduledReviews: day4Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay4);
  }

  if (day.dayNumber === 5) {
    const day5Specs = getDay5SpecificExercises(day);
    const updatedDay5: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 51,
      endPage: 60,
      pagesRange: "Páginas 51 a 60",
      title: "Autossugestão, autoconfiança e domínio consciente",
      content: day5Specs.content,
      comprehensionExercises: day5Specs.comprehensionExercises,
      practicalApplications: day5Specs.practicalApplications,
      communicationExercise: day5Specs.communicationExercise,
      activeRecallExercises: day5Specs.activeRecallExercises,
      dayFlashcards: day5Specs.dayFlashcards,
      scheduledReviews: day5Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay5);
  }

  if (day.dayNumber === 6) {
    const day6Specs = getDay6SpecificExercises(day);
    const updatedDay6: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 61,
      endPage: 70,
      pagesRange: "Páginas 61 a 70",
      title: "Direção consciente, ação e formação de imagens mentais",
      content: day6Specs.content,
      comprehensionExercises: day6Specs.comprehensionExercises,
      practicalApplications: day6Specs.practicalApplications,
      communicationExercise: day6Specs.communicationExercise,
      activeRecallExercises: day6Specs.activeRecallExercises,
      dayFlashcards: day6Specs.dayFlashcards,
      scheduledReviews: day6Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay6);
  }

  if (day.dayNumber === 7) {
    const day7Specs = getDay7SpecificExercises(day);
    const updatedDay7: StudyDayItem = {
      ...day,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 71,
      endPage: 80,
      pagesRange: "Páginas 71 a 80",
      title: "Dieta mental, autoavaliação, perfeccionismo e desejo definido",
      content: day7Specs.content,
      comprehensionExercises: day7Specs.comprehensionExercises,
      practicalApplications: day7Specs.practicalApplications,
      communicationExercise: day7Specs.communicationExercise,
      activeRecallExercises: day7Specs.activeRecallExercises,
      dayFlashcards: day7Specs.dayFlashcards,
      scheduledReviews: day7Specs.scheduledReviews
    };
    return recalculateDayStatuses(updatedDay7);
  }

  const defaults = createDefaultExercisesForDay(
    day.dayNumber,
    day.startPage,
    day.endPage,
    day.answers
  );

  const updated: StudyDayItem = {
    ...day,
    content: day.content || defaults.content,
    comprehensionExercises: day.comprehensionExercises || defaults.comprehensionExercises,
    practicalApplications: day.practicalApplications || defaults.practicalApplications,
    communicationExercise: day.communicationExercise || defaults.communicationExercise,
    activeRecallExercises: day.activeRecallExercises || defaults.activeRecallExercises,
    dayFlashcards: day.dayFlashcards || defaults.dayFlashcards,
    scheduledReviews: day.scheduledReviews || defaults.scheduledReviews
  };

  return recalculateDayStatuses(updated);
}

export function getInitialStudyDays(savedDay3Form?: Partial<StudyFormFields>): StudyDayItem[] {
  const day3Answers: StudyFormFields = {
    ...defaultDay3Answers,
    ...(savedDay3Form || {})
  };

  const rawDays: StudyDayItem[] = [
    {
      id: "day-1",
      dayNumber: 1,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 11,
      endPage: 20,
      pagesRange: "Páginas 11 a 20",
      title: "Programação mental, propósito e direção consciente",
      readingStatus: "in_progress",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "in_progress",
      answers: { ...defaultDay1Answers },
      practicalApplication: defaultDay1Answers.acao24Horas,
      difficulties: defaultDay1Answers.dificuldadesLeitura,
      nextAction: "Responder os exercícios de compreensão do Dia 1 e executar uma decisão consciente contra um padrão automático.",
      isCurrentDay: true
    },
    {
      id: "day-2",
      dayNumber: 2,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 21,
      endPage: 30,
      pagesRange: "Páginas 21 a 30",
      title: "Neuroplasticidade, pensamento focado e treinamento da mente",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay2Answers },
      practicalApplication: defaultDay2Answers.acao24Horas,
      difficulties: defaultDay2Answers.dificuldadesLeitura,
      nextAction: "Responder os exercícios de compreensão do Dia 2 e realizar um treino mental deliberado de 10 minutos.",
      isCurrentDay: false
    },
    {
      id: "day-3",
      dayNumber: 3,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 31,
      endPage: 40,
      pagesRange: "Páginas 31 a 40",
      title: "Leitura ativa, aplicação do conhecimento e determinação",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: day3Answers,
      practicalApplication: day3Answers.acao24Horas || "Transformar uma ideia do bloco em ação nas próximas 24 horas.",
      difficulties: day3Answers.dificuldadesLeitura || "Dispersão ao ler conteúdos densos sem anotar ao mesmo tempo.",
      nextAction: "Responder os exercícios de compreensão do Dia 3 e transformar uma ideia do bloco em ação nas próximas 24 horas.",
      isCurrentDay: false
    },
    {
      id: "day-4",
      dayNumber: 4,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 41,
      endPage: 50,
      pagesRange: "Páginas 41 a 50",
      title: "Controle do pensamento, aceitação, visualização e inevitabilidade",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay4Answers },
      practicalApplication: defaultDay4Answers.acao24Horas || "Criar uma evidência concreta de progresso nas próximas 24 horas.",
      difficulties: defaultDay4Answers.dificuldadesLeitura || "Dispersão ao ler conteúdos densos sem anotar ao mesmo tempo.",
      nextAction: "Responder os exercícios de compreensão do Dia 4 e criar uma evidência concreta de progresso nas próximas 24 horas.",
      isCurrentDay: false
    },
    {
      id: "day-5",
      dayNumber: 5,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 51,
      endPage: 60,
      pagesRange: "Páginas 51 a 60",
      title: "Autossugestão, autoconfiança e domínio consciente",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay5Answers },
      practicalApplication: defaultDay5Answers.acao24Horas || "Comprovar uma afirmação por meio de uma ação concreta nas próximas 24 horas.",
      difficulties: defaultDay5Answers.dificuldadesLeitura || "Evitar a repetição mecânica das frases e focar na ligação imediata entre pensamento e ação.",
      nextAction: "Ler o poema da convicção, responder os exercícios de compreensão do Dia 5 e comprovar uma afirmação por meio de uma ação nas próximas 24 horas.",
      isCurrentDay: false
    },
    {
      id: "day-6",
      dayNumber: 6,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 61,
      endPage: 70,
      pagesRange: "Páginas 61 a 70",
      title: "Direção consciente, ação e formação de imagens mentais",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay6Answers },
      practicalApplication: defaultDay6Answers.acao24Horas,
      difficulties: defaultDay6Answers.dificuldadesLeitura,
      nextAction: "Responder os exercícios de compreensão do Dia 6, criar uma frase verdadeira para a técnica do espelho e comprová-la com uma ação nas próximas 24 horas.",
      isCurrentDay: false
    },
    {
      id: "day-7",
      dayNumber: 7,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage: 71,
      endPage: 80,
      pagesRange: "Páginas 71 a 80",
      title: "Dieta mental, autoavaliação, perfeccionismo e desejo definido",
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay7Answers },
      practicalApplication: defaultDay7Answers.acao24Horas,
      difficulties: defaultDay7Answers.dificuldadesLeitura,
      nextAction: "Responder os exercícios de compreensão do Dia 7, reformular uma regra perfeccionista e entregar uma tarefa responsável nas próximas 24 horas.",
      isCurrentDay: false
    }
  ];

  const dayTitles: Record<number, string> = {
    8: "Foco inabalável e Eliminação de Distrações",
    9: "Padrões de Alta Performance em Ambientes de Pressão",
    10: "Mentalidade de Crescimento e Superação de Limites",
    11: "Mestria Pessoal e Rituais Matinais de Sucesso",
    12: "Engenharia de Hábitos e Automação de Rotinas",
    13: "Gestão do Tempo e Priorização Estratégica",
    14: "Revisão Quinzenal e Ajuste de Rotas de Alta Performance",
    15: "Energia Vital, Saúde e Performance Corporal",
    16: "Padrões de Comunicação Persuasiva e Influência",
    17: "Resiliência Emocional e Controle da Ansiedade",
    18: "Liderança de Si Mesmo e Disciplina Inflexível",
    19: "A Arte de Executar com Velocidade e Precisão",
    20: "Decisão Sob Incerteza e Pensamento Crítico",
    21: "Consolidação de 21 Dias e Identidade de Alta Performance",
    22: "Superação de Platôs e Expansão da Capacidade",
    23: "Estratégias de Foco Profundo (Deep Work)",
    24: "Inteligência Social e Redes de Apoio Estratégico",
    25: "Mente Inabalável e Clareza de Propósito",
    26: "Eliminação do Autoengano e Métrica de Resultados",
    27: "Consistência em Longo Prazo e Longevidade de Performance",
    28: "Rituais de Recuperação e Restauração de Energia",
    29: "Mestria da Rotina e Execução Diária Cega",
    30: "Aceleração Final e Síntese de Aprendizados",
    31: "Encerramento da Jornada de 31 Dias de Alta Performance"
  };

  for (let d = 8; d <= 31; d++) {
    const startPage = (d - 1) * 10 + 1;
    const endPage = d * 10;
    rawDays.push({
      id: `day-${d}`,
      dayNumber: d,
      bookTitle: "Padrões de Alta Performance",
      author: "Napoleon Hill, Fundação Napoleon Hill e Joel Jota",
      startPage,
      endPage,
      pagesRange: `Páginas ${startPage} a ${endPage}`,
      title: dayTitles[d] || `Direção e Prática de Alta Performance - Dia ${d}`,
      readingStatus: "pending",
      communicationStatus: "pending",
      reviewStatus: "pending",
      overallStatus: "pending",
      answers: { ...defaultDay7Answers },
      practicalApplication: `Executar a ação planejada do Dia ${d} e registrar a evidência em até 24h.`,
      difficulties: "Manter constância no estudo diário e aplicação prática.",
      nextAction: `Responder os exercícios do Dia ${d} (Páginas ${startPage} a ${endPage}).`,
      isCurrentDay: false
    });
  }

  return rawDays.map(d => ensureDayExercises(d));
}

export function loadOrMigrateStudyDays(): StudyDayItem[] {
  let savedDay3Form: Partial<StudyFormFields> | undefined;

  if (typeof localStorage !== 'undefined') {
    try {
      const savedHistory = localStorage.getItem(STUDY_HISTORY_STORAGE_KEY);
      if (savedHistory) {
        let parsed: StudyDayItem[] = JSON.parse(savedHistory);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const initialDays = getInitialStudyDays();
          for (const initDay of initialDays) {
            if (!parsed.some(d => d.dayNumber === initDay.dayNumber)) {
              parsed.push(initDay);
            }
          }
          parsed.sort((a, b) => a.dayNumber - b.dayNumber);

          return parsed.map(d => {
            const updated = ensureDayExercises(d);
            return {
              ...updated,
              isCurrentDay: updated.dayNumber === CURRENT_STUDY_DAY_NUMBER
            };
          });
        }
      }
    } catch (e) {
      console.error('Erro ao ler histórico de estudo no localStorage:', e);
    }

    try {
      const savedDay3 = localStorage.getItem('alta-performance-estudo-dia-3');
      if (savedDay3) {
        savedDay3Form = JSON.parse(savedDay3);
      }
    } catch (e) {
      console.error('Erro ao ler legado do Dia 3:', e);
    }
  }

  const initialDays = getInitialStudyDays(savedDay3Form);

  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(STUDY_HISTORY_STORAGE_KEY, JSON.stringify(initialDays));
    } catch (e) {
      console.error('Erro ao salvar histórico inicial de estudo:', e);
    }
  }

  return initialDays;
}
