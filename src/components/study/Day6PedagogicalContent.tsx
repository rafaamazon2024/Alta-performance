import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  Compass,
  ShieldAlert,
  Award,
  Volume2,
  Bookmark,
  Heart,
  Flame,
  UserCheck,
  Brain,
  Eye,
  Activity,
  CheckSquare,
  HelpCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

export const Day6PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'mapa_mente' | 'tecnica_espelho' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 61,
      title: '“EU SOU O MESTRE DO MEU SER”',
      text: 'Sweetland reforça a diferença entre duas formas de perceber a identidade. FORMA 1: “Sou um corpo que possui uma mente.” FORMA 2: “Sou uma mente que possui um corpo.” A primeira coloca o corpo como elemento principal e a mente como algo secundário. A segunda coloca a mente na posição de direção e o corpo como instrumento de expressão.\n\nO autor utiliza comparações: uma casa não é dona do morador; um carro não é dono do motorista; uma ferramenta não é dona de quem a utiliza. Da mesma maneira, o corpo não deveria assumir completamente o comando sobre decisões e comportamento.\n\nSweetland quer instalar no leitor a declaração: “Eu sou o mestre do meu ser.” Essa frase procura reduzir a percepção de impotência diante de impulsos, reações automáticas, comodidade, procrastinação e hábitos antigos.',
      centralIdea: 'A pessoa deve assumir responsabilidade pela direção possível de suas respostas.',
      caution: 'A frase não significa controle absoluto. Existem condições físicas, médicas, neurológicas e psicológicas que não podem ser superadas apenas por decisão mental. O princípio deve ser entendido como: “Dentro dos limites reais da minha condição, treinarei a resposta que está sob meu controle.”'
    },
    {
      num: 62,
      title: 'DUAS FORMAS DE FUNCIONAMENTO DA MENTE',
      text: 'O autor afirma que provavelmente existe apenas uma mente, mas que pode ser útil estudá-la como se possuísse duas formas de funcionamento.\n\nMENTE CONSCIENTE: Relacionada ao pensamento deliberado, análise, escolha, julgamento, planejamento, decisão e direcionamento da atenção.\n\nMENTE CRIATIVA: Nome utilizado pelo autor para a dimensão subconsciente. Relacionada a processos como respiração, circulação, batimentos cardíacos, digestão, recuperação dos tecidos, respostas automáticas e hábitos assimilados.\n\nSweetland chama essa dimensão de “criativa” porque considera que ela organiza respostas com base no material recebido da mente consciente. A estrutura didática proposta é: A mente consciente escolhe e planta. A mente criativa recebe, organiza e desenvolve.',
      centralIdea: 'Pensamentos conscientes repetidos podem tornar-se matéria-prima para reações mais automáticas.',
      caution: 'Não apresentar essa divisão como descrição científica completa da mente. É um modelo explicativo utilizado pelo autor para ensinar responsabilidade sobre atenção, repetição e hábito.'
    },
    {
      num: 63,
      title: 'A MENTE CRIATIVA CONTINUA TRABALHANDO',
      text: 'Sweetland apresenta uma experiência comum: a pessoa enfrenta um problema, pensa longamente, não encontra solução e decide dormir. Ao acordar, uma possibilidade parece mais clara. O autor interpreta isso como sinal de que a mente criativa continuou processando o problema fora da atenção consciente.\n\nA mente consciente costuma trabalhar de modo mais linear, enquanto a mente criativa estabelece associações, recupera lembranças, reorganiza informações e conecta elementos distantes. O problema é que esse processo também pode trabalhar sobre material negativo (medo, preocupação, fracasso, incapacidade, ressentimento).',
      centralIdea: 'A mente pode continuar processando aquilo que recebeu atenção, mesmo quando a pessoa não acompanha conscientemente cada etapa.',
      caution: 'Não afirmar que todo problema será resolvido durante o sono. A interpretação prática mais segura é que descanso, afastamento e tempo podem facilitar novas associações e reorganização de informações.'
    },
    {
      num: 64,
      title: 'O CONSCIENTE ALIMENTA O PADRÃO',
      text: 'Sweetland afirma que a mente criativa trabalha com pensamentos mantidos pela mente consciente. Um pensamento ocasional possui menos força do que um pensamento frequente, repetido, emocional, visualizado, considerado verdadeiro e associado a uma identidade.\n\nO ciclo proposto pode ser representado assim: 1. A mente consciente mantém uma ideia → 2. A ideia é repetida → 3. A mente criativa começa a aceitá-la como padrão → 4. O padrão influencia emoção e comportamento → 5. O comportamento reforça a ideia inicial.\n\nExemplo negativo: “Eu sempre desisto” gera abandono na dificuldade e confirma a frase. Exemplo construtivo: “Eu termino a próxima etapa antes de decidir se continuo” gera pequenas evidências que fortalecem a nova identidade.',
      centralIdea: 'Pensamento e comportamento podem formar ciclos de reforço.'
    },
    {
      num: 65,
      title: 'O PENSAMENTO PRECISA TORNAR-SE COMANDO',
      text: 'Sweetland não quer que o leitor apenas reconheça intelectualmente que possui capacidade de direção. Ele quer que a ideia seja impressa por repetição, emoção, postura, voz e comportamento. A declaração “eu sou o mestre do meu ser” precisa estar associada a uma resposta concreta.\n\nNão basta dizer “Eu controlo minha vida”. É necessário perguntar: Que impulso preciso interromper? Que comportamento preciso iniciar? Que ação provará essa direção? Que situação normalmente me governa? Que resposta escolherei agora?\n\nO autor procura substituir “Não tenho controle nenhum” por “Posso aumentar progressivamente meu domínio sobre esta resposta”.',
      centralIdea: 'Autodomínio não significa controlar tudo que acontece. Significa treinar a resposta possível diante daquilo que acontece.'
    },
    {
      num: 66,
      title: '“AJA COMO SE FOSSE IMPOSSÍVEL FALHAR”',
      text: 'O Padrão Habitual n.º 3 apresenta uma ideia de Dorothea Brande: “Aja como se fosse impossível falhar.” A frase não afirma que o fracasso é literalmente impossível. Ela procura remover temporariamente da ação o peso da antecipação negativa.\n\nMuitas pessoas gastam energia simultaneamente em executar e prever derrota, proteger-se da crítica ou imaginar vergonha. Quando a pessoa age “como se fosse impossível falhar”, concentra-se na execução imediata. A pergunta deixa de ser “E se tudo der errado?” e passa a ser “Qual é a ação que precisa ser realizada agora?”.',
      centralIdea: 'A possibilidade de falhar não precisa ser eliminada para que a ação comece.',
      caution: 'A frase não autoriza irresponsabilidade, ausência de planejamento, ignorar riscos ou comportamento perigoso. A interpretação correta é: “Agirei com presença total, sem usar a possibilidade de falha como desculpa para permanecer parado.”'
    },
    {
      num: 67,
      title: 'A TÉCNICA DO ESPELHO: PREPARAÇÃO CORPORAL',
      text: 'Claude Bristol apresenta a técnica do espelho. A prática começa pelo corpo: 1. Posicionar-se diante de um espelho; 2. Ficar ereto; 3. Ajustar a postura; 4. Expandir o peito; 5. Manter a cabeça firme; 6. Respirar profundamente três ou quatro vezes; 7. Olhar diretamente para si.\n\nA intenção é criar um estado de firmeza, energia, presença, decisão e autoridade interna. O corpo é preparado antes da declaração porque a linguagem corporal pode fortalecer ou contradizer aquilo que está sendo dito.',
      centralIdea: 'A autossugestão envolve mais do que palavras. Ela pode combinar linguagem, corpo, voz, imagem e emoção.',
      caution: 'A postura não prova confiança nem resolve automaticamente insegurança. Ela funciona como preparação e sinal de início da prática.'
    },
    {
      num: 68,
      title: 'OLHAR NOS PRÓPRIOS OLHOS E DECLARAR',
      text: 'Depois de ajustar a postura, a pessoa deve olhar diretamente para os próprios olhos no espelho e declarar em voz alta aquilo que pretende alcançar ou o comportamento que deseja construir.\n\nA técnica envolve três canais simultâneos:\n• CANAL VISUAL: Observar rosto, postura, expressão, movimento dos lábios, contato visual.\n• CANAL AUDITIVO: Escutar palavras, tom, ritmo, firmeza.\n• CANAL CORPORAL: Perceber respiração, postura, tensão, presença.\n\nO autor recomenda realizar a prática pela manhã e à noite, diariamente, podendo escrever no espelho uma palavra ou frase curta relacionada ao objetivo.',
      centralIdea: 'A técnica transforma uma frase em experiência sensorial e ritualizada.'
    },
    {
      num: 69,
      title: 'REPETIÇÃO, CONFIANÇA E PROTEÇÃO DO PROCESSO',
      text: 'Bristol afirma que a repetição da técnica pode fortalecer a confiança. A pessoa deve continuar declarando que avançará, enfrentará obstáculos e não abandonará o objetivo diante da primeira dificuldade.\n\nO autor recomenda proteger a prática de pessoas que possam ridicularizá-la, pois uma nova convicção ainda em formação pode ser abalada por zombaria e deboche.\n\nDiferença crucial: CRÍTICA ÚTIL apresenta fatos, mostra riscos e ajuda a corrigir. ZOMBARIA DESTRUTIVA ridiculariza, reduz a pessoa e não oferece alternativas.',
      centralIdea: 'Novos padrões precisam de repetição e, em alguns momentos, proteção.',
      caution: 'A técnica do espelho não substitui preparação, treino, estudo, tratamento, apoio ou ação real.'
    },
    {
      num: 70,
      title: 'IMAGENS SÃO PADRÕES',
      text: 'A página inicia o Texto n.º 3: Sweetland afirma que a mente pensa por imagens. Ao pensar em fracasso ou rejeição, formam-se cenas de derrota. Ao pensar em execução e domínio, formam-se cenas construtivas.\n\nO autor propõe que imagens repetidas começam a funcionar como padrões. A construção completa fica: 1. A mente consciente direciona → 2. A mente criativa recebe → 3. A repetição fortalece → 4. O corpo executa → 5. A imagem organiza antecipadamente a experiência.',
      centralIdea: 'A imagem dominante pode influenciar aquilo que a pessoa espera, percebe e executa.',
      caution: 'Imaginar um resultado não o produz automaticamente. A imagem é mais útil quando representa o processo, o comportamento e a resposta ao obstáculo.'
    }
  ];

  const logicalSequence = [
    "A mente deve assumir maior responsabilidade pela direção.",
    "O corpo é instrumento de execução.",
    "A mente consciente escolhe e orienta.",
    "A mente criativa trabalha sobre padrões repetidos.",
    "Pensamentos recorrentes influenciam comportamento.",
    "Ação não precisa esperar a eliminação do medo.",
    "Postura e respiração podem preparar o estado.",
    "A declaração diante do espelho intensifica a experiência.",
    "Novas convicções precisam de repetição e proteção.",
    "Imagens repetidas começam a funcionar como padrões."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 p-5 rounded-2xl border border-amber-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-400 uppercase tracking-wider mb-2">
          <BookOpen className="w-4 h-4" />
          <span>Dia 6 | Páginas 61 a 70</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-300">Padrões de Alta Performance</span>
        </div>

        <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2">
          Direção consciente, ação e formação de imagens mentais
        </h3>

        <p className="text-xs sm:text-sm text-slate-300 italic bg-slate-950/60 p-3 rounded-xl border border-amber-500/20 leading-relaxed">
          “A mente consciente escolhe a direção, a repetição transforma essa direção em padrão e o corpo converte o padrão em comportamento.”
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-medium border-t border-slate-800/80 pt-2.5">
          <span><strong>Autores:</strong> Napoleon Hill, Fundação Napoleon Hill e Joel Jota</span>
          <span>•</span>
          <span><strong>Blocos:</strong> Texto n.º 2 e início do Texto n.º 3</span>
        </div>
      </div>

      {/* ABA DE NAVEGAÇÃO DO CONTEÚDO */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('visao_geral')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'visao_geral'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Visão Geral do Dia
        </button>

        <button
          onClick={() => setActiveTab('resumo_paginas')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'resumo_paginas'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Resumo Profundo (Págs 61-70)
        </button>

        <button
          onClick={() => setActiveTab('mapa_mente')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'mapa_mente'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Mapa das Duas Mentes
        </button>

        <button
          onClick={() => setActiveTab('tecnica_espelho')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'tecnica_espelho'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          🪞 Técnica do Espelho
        </button>

        <button
          onClick={() => setActiveTab('construcao_logica')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'construcao_logica'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Construção Lógica
        </button>

        <button
          onClick={() => setActiveTab('fidelidade_cuidados')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'fidelidade_cuidados'
              ? 'bg-amber-500 text-slate-950 shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Cuidados & Alertas
        </button>
      </div>

      {/* ABA 1: VISÃO GERAL */}
      {activeTab === 'visao_geral' && (
        <div className="bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
            <Compass className="w-5 h-5 text-amber-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              1. Visão Geral do Dia 6
            </h4>
          </div>

          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-3">
            <p>
              As páginas 61 a 70 concluem o Texto n.º 2, <strong>“Você é uma mente com um corpo”</strong>, e iniciam o Texto n.º 3, <strong>“Imagens são padrões”</strong>.
            </p>
            <p>
              Sweetland aprofunda a ideia de que o indivíduo não deve perceber-se apenas como um corpo governado por impulsos. Ele afirma que a mente ocupa a posição de direção e que o corpo deve funcionar como instrumento de execução.
            </p>
            <p>
              O autor então apresenta uma divisão didática entre <strong>mente consciente</strong> (escolhas, raciocínio, planejamento, direção da atenção) e <strong>mente subconsciente/criativa</strong> (funções automáticas e processamento de pensamentos recorrentes).
            </p>
            <p>
              Em seguida, o texto apresenta o Padrão Habitual n.º 3 com a célebre frase de Dorothea Brande: <em>“Aja como se fosse impossível falhar”</em>, visando impedir que a antecipação da derrota paralise a ação.
            </p>
            <p>
              Por fim, detalha-se a <strong>Técnica do Espelho</strong> de Claude Bristol (postura, respiração, olhar direto, declaração verbal e gatilhos visuais) e inicia-se a compreensão de que a mente pensa por imagens e imagens repetidas tornam-se padrões.
            </p>
          </div>

          <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl space-y-1">
            <span className="text-xs font-bold text-amber-800 dark:text-amber-300 block">
              💡 Mensagem Central do Bloco:
            </span>
            <p className="text-xs text-amber-900 dark:text-amber-200">
              Pensamentos, palavras, imagens, postura e ação não devem funcionar de maneira isolada. Eles precisam ser organizados na mesma direção.
            </p>
          </div>
        </div>
      )}

      {/* ABA 2: RESUMO PROFUNDO POR PÁGINA */}
      {activeTab === 'resumo_paginas' && (
        <div className="space-y-3">
          <div className="bg-white dark:bg-slate-800/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-500" />
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                2. Resumo Detalhado Página por Página (61 a 70)
              </h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">Clique para expandir</span>
          </div>

          {pagesData.map((page) => {
            const isExpanded = expandedPage === page.num;
            return (
              <div
                key={page.num}
                className={`bg-white dark:bg-slate-800/90 rounded-2xl border transition-all overflow-hidden ${
                  isExpanded ? 'border-amber-500 shadow-md' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => setExpandedPage(isExpanded ? null : page.num)}
                  className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 font-black text-xs flex items-center justify-center shrink-0 border border-amber-500/30">
                      p.{page.num}
                    </span>
                    <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                      {page.title}
                    </h5>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 space-y-3 border-t border-slate-100 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <div className="whitespace-pre-line bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-800">
                      {page.text}
                    </div>

                    {page.centralIdea && (
                      <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl">
                        <span className="font-bold text-emerald-800 dark:text-emerald-300 block">📌 Ideia Central:</span>
                        <span className="text-emerald-900 dark:text-emerald-200">{page.centralIdea}</span>
                      </div>
                    )}

                    {page.caution && (
                      <div className="p-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-xl">
                        <span className="font-bold text-rose-800 dark:text-rose-300 block">⚠️ Cuidado / Alerta:</span>
                        <span className="text-rose-900 dark:text-rose-200">{page.caution}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ABA 3: MAPA DAS DUAS MENTES */}
      {activeTab === 'mapa_mente' && (
        <div className="bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
            <Brain className="w-5 h-5 text-amber-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              3. Mapa das Duas Formas de Funcionamento
            </h4>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            Sweetland utiliza uma divisão didática para demonstrar a responsabilidade da atenção e da escolha consciente sobre os hábitos automáticos:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Mente Consciente */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-extrabold text-xs uppercase tracking-wider">
                <Compass className="w-4 h-4" /> Mente Consciente (Direção)
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                <li>Escolher e tomar decisões deliberadas</li>
                <li>Raciocínio analítico e julgamento</li>
                <li>Planejamento e estabelecimento de metas</li>
                <li>Direcionamento consciente da atenção</li>
                <li>Criar declarações e escolher o que plantar</li>
              </ul>
            </div>

            {/* Mente Criativa */}
            <div className="p-4 bg-slate-900 text-white rounded-2xl border border-orange-500/30 space-y-2">
              <div className="flex items-center gap-2 text-orange-400 font-extrabold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> Mente Criativa (Subconsciente)
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                <li>Manter funções corporais automáticas (respiração, digestão)</li>
                <li>Organizar e manter padrões habituais</li>
                <li>Trabalhar sobre pensamentos e imagens repetidas</li>
                <li>Produzir associações fora do foco ativo</li>
                <li>Converter padrões alimentados em reações</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-xl text-xs text-amber-900 dark:text-amber-200 italic">
            “Esta divisão é um modelo explicativo utilizado pelo autor e não uma descrição científica completa da mente humana.”
          </div>

          <div className="border-t border-slate-200 dark:border-slate-700 pt-4 space-y-2">
            <h5 className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase">
              Ciclo de Alinhamento da Nova Direção:
            </h5>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">1. Pensamento Consciente:</span>
                <span className="text-slate-500 dark:text-slate-400">Escolha clara da direção</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">2. Emoção Associada:</span>
                <span className="text-slate-500 dark:text-slate-400">Carga de entusiasmo/foco</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">3. Imagem Gerada:</span>
                <span className="text-slate-500 dark:text-slate-400">Cena da execução real</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">4. Comportamento:</span>
                <span className="text-slate-500 dark:text-slate-400">Ação no mundo físico</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">5. Padrão Fortalecido:</span>
                <span className="text-slate-500 dark:text-slate-400">Assimilação pela mente criativa</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="font-bold block text-slate-700 dark:text-slate-300">6. Nova Identidade:</span>
                <span className="text-slate-500 dark:text-slate-400">Evidência acumulada</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ABA 4: TÉCNICA DO ESPELHO */}
      {activeTab === 'tecnica_espelho' && (
        <div className="bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-5 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
            <UserCheck className="w-5 h-5 text-amber-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              4. Técnica do Espelho: Palavra, Postura e Ação
            </h4>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300">
            Desenvolvida por Claude Bristol, a técnica ritualiza e integra visual, auditivo e postura física em 5 etapas fundamentais:
          </p>

          <div className="space-y-4">
            {/* ETAPA 1 */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                ETAPA 1 — PREPARAÇÃO CORPORAL
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200/80 dark:border-slate-700">
                  <CheckSquare className="w-4 h-4 text-emerald-500" /> Posicionar-se diante do espelho
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200/80 dark:border-slate-700">
                  <CheckSquare className="w-4 h-4 text-emerald-500" /> Ficar ereto e expandir o peito
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200/80 dark:border-slate-700">
                  <CheckSquare className="w-4 h-4 text-emerald-500" /> Manter a cabeça firme e respirar fundo (3-4x)
                </div>
                <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-2 rounded-xl border border-slate-200/80 dark:border-slate-700">
                  <CheckSquare className="w-4 h-4 text-emerald-500" /> Olhar diretamente para os próprios olhos
                </div>
              </div>
            </div>

            {/* ETAPA 2 */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                ETAPA 2 — DECLARAÇÃO VERBAL COM CRITÉRIOS
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                A frase declarada deve ser verdadeira, plausível e conectada a uma ação concreta.
              </p>
              <div className="p-3 bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 rounded-xl text-xs text-amber-950 dark:text-amber-200 font-semibold">
                Exemplo estrutural: “Estou construindo ________________ e hoje executarei ________________.”
              </div>
            </div>

            {/* ETAPA 3 */}
            <div className="p-4 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
                ETAPA 3 — RITUAL DE REPETIÇÃO (MANHÃ E NOITE)
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Realizar a prática ao acordar e antes de dormir. Opcionalmente, fixar um gatilho visual ou palavra-chave escrita no espelho.
              </p>
            </div>

            {/* ETAPA 4 & 5 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-black uppercase text-amber-600 dark:text-amber-400 block">
                  ETAPA 4 — EVIDÊNCIA DE AÇÃO
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Comprovar a declaração executando o comportamento prometido em até 24 horas.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-black uppercase text-amber-600 dark:text-amber-400 block">
                  ETAPA 5 — REVISÃO E AJUSTE
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Avaliar se houve resistência, se a postura mudou e se a ação foi concluída com sucesso.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ABA 5: CONSTRUÇÃO LÓGICA */}
      {activeTab === 'construcao_logica' && (
        <div className="bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
            <Layers className="w-5 h-5 text-amber-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              5. Construção Lógica das Dez Páginas (61 a 70)
            </h4>
          </div>

          <div className="space-y-2">
            {logicalSequence.map((step, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                <span className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 font-black flex items-center justify-center shrink-0 text-[11px]">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 6: FIDELIDADE E CUIDADOS */}
      {activeTab === 'fidelidade_cuidados' && (
        <div className="bg-white dark:bg-slate-800/90 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
            <ShieldAlert className="w-5 h-5 text-rose-500" />
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              6. Conteúdo Fiel, Interpretação e Cuidados Críticos
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 block">
                ✅ Conteúdo Fiel aos Autores:
              </span>
              <ul className="text-xs text-emerald-900 dark:text-emerald-200 space-y-1 list-disc pl-4">
                <li>Sweetland: Você é uma mente com um corpo na posição de direção.</li>
                <li>Divisão didática entre mente consciente e criativa/subconsciente.</li>
                <li>Padrão Habitual nº 3: “Aja como se fosse impossível falhar”.</li>
                <li>Técnica do espelho de Claude Bristol combinando voz, olhos e corpo.</li>
                <li>Texto nº 3: Imagens mentais repetidas funcionam como padrões.</li>
              </ul>
            </div>

            <div className="p-4 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 rounded-2xl space-y-2">
              <span className="text-xs font-bold text-rose-800 dark:text-rose-300 block">
                ⚠️ Alertas e Cuidados Críticos:
              </span>
              <ul className="text-xs text-rose-900 dark:text-rose-200 space-y-1 list-disc pl-4">
                <li>Não prometer que pensar positivo resolve problemas biológicos ou médicos.</li>
                <li>Diferenciar crítica útil (orientadora) de zombaria destrutiva.</li>
                <li>Agir “como se fosse impossível falhar” não elimina riscos nem planejamento.</li>
                <li>A visualização é ferramenta para preparar a ação, não substituta da execução.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
