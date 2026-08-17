export interface AssistantKnowledgeData {
  book: {
    title: string;
    author: string;
    currentRange: string;
    progress: string;
  };
  studyMethod: {
    name: string;
    steps: string[];
    summaryRules: string;
  };
  dailyBlocks: {
    lastBlock: string;
    nextBlock: string;
    allBlocks: string[];
    reading: {
      name: string;
      duration: string;
      objective: string;
    };
    communication: {
      name: string;
      duration: string;
      objective: string;
    };
    memorization: {
      name: string;
      duration: string;
      objective: string;
    };
    completeCycle: string;
  };
  appModules: string[];
  businessApplication: string;
  preferencesAndDecisions: string[];
}

export const assistantKnowledge: AssistantKnowledgeData = {
  book: {
    title: "Padrões de Alta Performance",
    author: "Joel Jota",
    currentRange: "Páginas 31 a 40",
    progress: "Dia 3 do estudo atual"
  },
  studyMethod: {
    name: "Grifar, Registrar, Aplicar e Explicar",
    steps: [
      "1. Grifar os pontos mais importantes",
      "2. Registrar a síntese com suas próprias palavras",
      "3. Aplicar a ideia na prática no mesmo dia",
      "4. Explicar o conceito em voz alta (explicação de 5 minutos)"
    ],
    summaryRules: "Os resumos devem seguir o método em 4 etapas (Grifar, Registrar, Aplicar e Explicar). Devem focar na ideia central, sem prolixidade, extraindo uma ação prática imediata para os negócios ou rotina."
  },
  dailyBlocks: {
    lastBlock: "Leitura e aplicação (Páginas 21 a 30 • Neuroplasticidade e Padrões Mentais)",
    nextBlock: "Comunicação (Explicação de 5 minutos e síntese em voz alta das páginas 31 a 40)",
    allBlocks: [
      "1. Leitura e aplicação (40 min)",
      "2. Comunicação (40 min)",
      "3. Memorização e revisão (40 min)"
    ],
    reading: {
      name: "Leitura e aplicação",
      duration: "40 minutos",
      objective: "Estudar 10 páginas com profundidade, preservar o raciocínio do autor, registrar ideias essenciais e escolher uma aplicação prática."
    },
    communication: {
      name: "Comunicação",
      duration: "40 minutos",
      objective: "Explicar o conteúdo com as próprias palavras, organizar o raciocínio, treinar clareza, objetividade, confiança e storytelling."
    },
    memorization: {
      name: "Memorização e revisão",
      duration: "40 minutos",
      objective: "Recuperar o conteúdo sem consultar, usar perguntas, flashcards e revisão espaçada para aumentar a retenção."
    },
    completeCycle: "aprender → aplicar → explicar → memorizar → revisar"
  },
  appModules: [
    "Hoje (Painel geral e meta de 90 dias)",
    "Estudo (Leitura, Flashcards e Recall Ativo)",
    "Comunicação (Gravação de áudio e treino de pitch)",
    "Hábitos (Rastreamento diário)",
    "Projetos (Metas e ações)",
    "Saúde & Corpo (Treinos e sono)",
    "Revisão Semanal (Balanço e radar de performance)",
    "Assistente IA (Apoio inteligente)"
  ],
  businessApplication: "Sim! A metodologia prioriza a prática antes da teoria. Cada bloco de estudo gera ações práticas diretas para os seus projetos, como a Expansão Comercial B2B e o fechamento dos contratos da meta de 90 dias.",
  preferencesAndDecisions: [
    "Passo 1: Determinação inegociável",
    "Sustentar a rotina diária sem pular a fase de explicação em voz alta",
    "Proteger os blocos de estudo sem interrupções de telas ou notificações",
    "Converter o aprendizado em fechamento de contratos de alta performance (Meta: 4 contratos de R$2.500)"
  ]
};

/**
 * Função utilitária para buscar respostas baseadas no conhecimento do projeto.
 */
export function queryKnowledge(message: string): string | null {
  const normalized = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  // Saudação simples
  if (/^(oi|ola|bom dia|boa tarde|boa noite|hey|e ai)$/i.test(normalized)) {
    return "Olá. Posso ajudar com o estudo de Padrões de Alta Performance, o progresso do app ou a organização dos próximos blocos.";
  }

  // 1. Qual livro estamos estudando?
  if (normalized.includes("qual livro") || normalized.includes("livro estamos estudando") || normalized.includes("livro atual")) {
    return `Estamos estudando o livro '${assistantKnowledge.book.title}', do autor ${assistantKnowledge.book.author} (atualmente focado nas ${assistantKnowledge.book.currentRange}).`;
  }

  // 2. Qual foi o último bloco?
  if (normalized.includes("ultimo bloco") || normalized.includes("bloco anterior")) {
    return `O último bloco trabalhado foi '${assistantKnowledge.dailyBlocks.lastBlock}'.`;
  }

  // 3. Qual é o próximo bloco?
  if (normalized.includes("proximo bloco") || normalized.includes("proxima tarefa")) {
    return `O próximo bloco da agenda é '${assistantKnowledge.dailyBlocks.nextBlock}', seguido por 'Memorização e revisão'.`;
  }

  // 4. Como devem ser os resumos?
  if (normalized.includes("como devem ser os resumos") || normalized.includes("regras de resumo") || normalized.includes("regras do resumo") || normalized.includes("como fazer o resumo")) {
    return `Os resumos devem seguir o método de 4 etapas:\n1. Grifar o essencial;\n2. Registrar a síntese com suas próprias palavras;\n3. Aplicar na prática imediata;\n4. Explicar para alguém (ou em voz alta) em até 5 minutos (explicação de 5 minutos para as páginas 31 a 40).`;
  }

  // Quanto tempo dura cada bloco?
  if (normalized.includes("quanto tempo dura") || normalized.includes("duracao de cada bloco") || normalized.includes("duracao dos blocos") || normalized.includes("tempo de cada bloco")) {
    return `Cada um dos três blocos tem a duração exata de 40 minutos:\n1. Leitura e aplicação: ${assistantKnowledge.dailyBlocks.reading.duration}\n2. Comunicação: ${assistantKnowledge.dailyBlocks.communication.duration}\n3. Memorização e revisão: ${assistantKnowledge.dailyBlocks.memorization.duration}`;
  }

  // O que faço no bloco de comunicação?
  if (normalized.includes("bloco de comunicacao") || normalized.includes("faco no bloco de comunicacao") || normalized.includes("fazer na comunicacao")) {
    return `No bloco de Comunicação (${assistantKnowledge.dailyBlocks.communication.duration}), o objetivo é: ${assistantKnowledge.dailyBlocks.communication.objective}`;
  }

  // O que faço no bloco de memorização?
  if (normalized.includes("bloco de memorizacao") || normalized.includes("faco no bloco de memorizacao") || normalized.includes("fazer na memorizacao")) {
    return `No bloco de Memorização e revisão (${assistantKnowledge.dailyBlocks.memorization.duration}), o objetivo é: ${assistantKnowledge.dailyBlocks.memorization.objective}`;
  }

  // O que faço no bloco de leitura?
  if (normalized.includes("bloco de leitura") || normalized.includes("faco no bloco de leitura") || normalized.includes("fazer na leitura")) {
    return `No bloco de Leitura e aplicação (${assistantKnowledge.dailyBlocks.reading.duration}), o objetivo é: ${assistantKnowledge.dailyBlocks.reading.objective}`;
  }

  // Qual é o ciclo completo?
  if (normalized.includes("ciclo completo") || normalized.includes("qual e o ciclo") || normalized.includes("etapas do ciclo")) {
    return `O ciclo completo é: ${assistantKnowledge.dailyBlocks.completeCycle}`;
  }

  // 5. Quais são os três blocos diários?
  if (normalized.includes("tres blocos") || normalized.includes("3 blocos") || normalized.includes("blocos diarios") || normalized.includes("quais sao os blocos")) {
    return `Os três blocos diários do seu plano de alta performance são:\n1. ${assistantKnowledge.dailyBlocks.reading.name} (${assistantKnowledge.dailyBlocks.reading.duration}): ${assistantKnowledge.dailyBlocks.reading.objective}\n2. ${assistantKnowledge.dailyBlocks.communication.name} (${assistantKnowledge.dailyBlocks.communication.duration}): ${assistantKnowledge.dailyBlocks.communication.objective}\n3. ${assistantKnowledge.dailyBlocks.memorization.name} (${assistantKnowledge.dailyBlocks.memorization.duration}): ${assistantKnowledge.dailyBlocks.memorization.objective}`;
  }

  // 6. Posso aplicar automaticamente aos negócios?
  if (normalized.includes("aplicar automaticamente aos negocios") || normalized.includes("aplicar nos negocios") || normalized.includes("aplicacao nos negocios") || normalized.includes("aplicar ao negocio")) {
    return assistantKnowledge.businessApplication;
  }

  // 7. Quais módulos existem no app?
  if (normalized.includes("modulos existem") || normalized.includes("quais modulos") || normalized.includes("modulos do app") || normalized.includes("telas do app")) {
    return `O aplicativo possui os seguintes módulos:\n${assistantKnowledge.appModules.map(m => `- ${m}`).join("\n")}`;
  }

  // Progresso geral
  if (normalized.includes("progresso") || normalized.includes("porcentagem") || normalized.includes("andamento")) {
    return `Seu progresso atual no ciclo de estudo é de ${assistantKnowledge.book.progress}, com foco nas ${assistantKnowledge.book.currentRange} de ${assistantKnowledge.book.title}.`;
  }

  // Método de estudo geral
  if (normalized.includes("metodo de estudo") || normalized.includes("metodo") || normalized.includes("4 etapas")) {
    return `O método de estudo adotado é o '${assistantKnowledge.studyMethod.name}':\n${assistantKnowledge.studyMethod.steps.join("\n")}`;
  }

  // Preferências e decisões importantes
  if (normalized.includes("preferencias") || normalized.includes("decisoes") || normalized.includes("decisao importante") || normalized.includes("passo 1")) {
    return `Suas preferências e decisões diretivas para o projeto incluem:\n${assistantKnowledge.preferencesAndDecisions.map(p => `• ${p}`).join("\n")}`;
  }

  return null;
}

/**
 * Retorna os dados do assistantKnowledge formatados em texto estruturado
 * para envio como contexto ao Gemini.
 */
export function getFormattedKnowledgeContext(): string {
  const k = assistantKnowledge;
  return `--- MEMÓRIA E CONTEXTO DO PROJETO ALTA PERFORMANCE ---
Identidade do App: Módulos: ${k.appModules.join(", ")}.
Livro Atual: '${k.book.title}' por ${k.book.author} (${k.book.currentRange}).
Progresso Atual: ${k.book.progress}.

Método dos Três Blocos Diários (40 minutos cada):
1. ${k.dailyBlocks.reading.name}: ${k.dailyBlocks.reading.objective}
2. ${k.dailyBlocks.communication.name}: ${k.dailyBlocks.communication.objective}
3. ${k.dailyBlocks.memorization.name}: ${k.dailyBlocks.memorization.objective}
Ciclo Completo: ${k.dailyBlocks.completeCycle}
Último Bloco Realizado: ${k.dailyBlocks.lastBlock}
Próximo Bloco: ${k.dailyBlocks.nextBlock}

Método de Estudo e Regras de Resumo:
Nome: ${k.studyMethod.name}
Etapas: ${k.studyMethod.steps.join("; ")}
Regras para Resumos: ${k.studyMethod.summaryRules}

Aplicação aos Negócios:
${k.businessApplication}

Preferências do Usuário e Decisões Importantes:
${k.preferencesAndDecisions.map((p) => `- ${p}`).join("\n")}
--- FIM DA MEMÓRIA DO PROJETO ---`;
}
