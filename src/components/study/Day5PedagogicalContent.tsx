import React, { useState } from 'react';
import { BookOpen, Sparkles, Lightbulb, CheckCircle2, ChevronDown, ChevronUp, Layers, Compass, ShieldAlert, Award, Volume2, Bookmark, Heart, Flame } from 'lucide-react';

export const Day5PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'poema_conviccao' | 'formula_autoconfianca' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 51,
      title: 'REPETIÇÃO ASSOCIADA AO AMBIENTE',
      text: 'O livro reforça que uma ideia precisa permanecer presente para competir com padrões antigos. O leitor é orientado a repetir sua filosofia de sucesso em diferentes momentos do day e utilizar elementos visuais/ambientais como lembretes (cartões, frases, objetos, gatilhos). A repetição não deve ser mecânica: a pessoa precisa lembrar o que a frase significa, qual comportamento está associado a ela e que ação deve executar. Recomenda-se repetir a filosofia três vezes ao dia.',
      centralIdea: 'Um ambiente pode funcionar como gatilho para recuperar uma decisão.',
      caution: 'Ver uma frase muitas vezes pode torná-la invisível pela habituação. Por isso, o lembrete deve estar ligado a uma ação concreta.'
    },
    {
      num: 52,
      title: 'O POEMA SOBRE CONVICÇÃO',
      text: 'O livro apresenta um poema sobre a relação entre pensamento, confiança, medo, coragem, expectativa, vitória e derrota. A mensagem central é que a pessoa que entra numa tarefa já convencida de que não consegue tende a agir com menos intensidade e persistência. Acreditar na possibilidade de avançar aumenta a disposição para tentar, aprender e suportar o desconforto. As batalhas da vida nem sempre são vencidas pelos mais fortes ou rápidos, mas por quem mantém a convicção de que pode continuar tentando.',
      centralIdea: 'A crença não garante vitória, mas influencia profundamente a qualidade da tentativa.',
      caution: 'Não transformar o poema numa afirmação de que todas as derrotas acontecem por falta de pensamento positivo.'
    },
    {
      num: 53,
      title: 'ÉMILE COUÉ E A AUTOSSUGESTÃO CONSCIENTE',
      text: 'O livro apresenta Émile Coué e seu método de autossugestão consciente, com a fórmula: "Todos os dias, sob todos os pontos de vista, vou cada vez melhor." Repetida diariamente ao acordar e antes de dormir (frequentemente 20 vezes por sessão), de maneira simples e sem tensão. Coué entendia que todos sofrem influência da sugestão (opiniões, ambiente, diagnósticos) e que o diferencial é direcionar esse processo de forma consciente.',
      centralIdea: 'A autossugestão é uma tentativa de escolher deliberadamente uma ideia a ser repetida, em vez de aceitar passivamente a sugestão alheia.'
    },
    {
      num: 54,
      title: 'IMAGINAÇÃO E FORÇA DE VONTADE',
      text: 'Coué afirma que, quando força de vontade e imaginação entram em conflito, a imaginação tende a prevalecer (ex: tentar dormir forçado enquanto se imagina em insônia). Tentar obrigar-se mantendo uma imagem de fracasso gera conflito interno. Sugere-se substituir o esforço mental tenso por uma imagem simples da execução possível.',
      centralIdea: 'Não basta ordenar conscientemente uma ação se a mente está constantemente ensaiando o resultado contrário.',
      caution: 'A imaginação não controla sozinha limitações físicas, biológicas ou externas.'
    },
    {
      num: 55,
      title: 'PENSAMENTO DOMINANTE E EXPRESSÃO EXTERIOR',
      text: 'Pensamentos dominantes (ideias repetidas, emocionalmente carregadas e aceitas como referência) tendem a procurar expressão no comportamento. Quando o pensamento dominante muda de "Sempre desisto" para "Termino a próxima etapa antes de avaliar se continuarei", a ação ganha nova direção.',
      centralIdea: 'A mente procura coerência entre identidade, expectativa e ação.'
    },
    {
      num: 56,
      title: 'FÓRMULA DA AUTOCONFIANÇA: PROPÓSITO E AÇÃO',
      text: 'Napoleon Hill inicia a Fórmula da Autoconfiança exigindo ação persistente e contínua em direção a um propósito definido. A confiança é uma exigência comprovada pela execução, exigindo responsabilidade pessoal, continuidade e compromisso imediato.',
      centralIdea: 'Autoconfiança sem ação torna-se apenas opinião sobre si. Ação persistente transforma confiança em evidência.'
    },
    {
      num: 57,
      title: 'IMAGEM MENTAL E DESENVOLVIMENTO DA CONFIANÇA',
      text: 'Hill propõe dedicar diariamente 30 minutos para pensar na pessoa que pretende se tornar (como pensa, age, trabalha, decide e trata os outros) e 10 minutos para exigir de si o desenvolvimento da autoconfiança.',
      centralIdea: 'A identidade desejada precisa ser definida em termos de comportamento, não apenas de admiração.'
    },
    {
      num: 58,
      title: 'OBJETIVO ESCRITO, ÉTICA E COOPERAÇÃO',
      text: 'A fórmula exige a descrição escrita do objetivo principal e um compromisso ético: nenhuma posição duradoura é construída sem verdade e justiça. Hill compromete-se com a cooperação, serviço e eliminação de ódio, inveja, ciúme, egoísmo e cinismo.',
      centralIdea: 'Autoconfiança não deve ser confundida com arrogância. Para Hill, a confiança sustentável exige caráter e reciprocidade.'
    },
    {
      num: 59,
      title: 'IDENTIDADE: UMA MENTE COM UM CORPO',
      text: 'O Texto n.º 2 inverte o conceito tradicional: "Sou uma mente com um corpo" em vez de "Sou um corpo com uma mente". A mente assume a direção consciente, e o corpo opera como instrumento de expressão e execução.',
      centralIdea: 'Fortalecer a percepção de direção consciente sobre impulsos e comportamentos.',
      caution: 'Não interpretar isso como desprezo pelo corpo, cujas necessidades físicas e biológicas reais devem ser respeitadas.'
    },
    {
      num: 60,
      title: 'O CORPO COMO INSTRUMENTO DA MENTE',
      text: 'Sweetland aprofunda a ideia de que o corpo responde à direção mental, promovendo a frase "Eu sou o mestre do meu ser". O corpo é o instrumento através do qual decisões, hábitos e objetivos se transformam em comportamento.',
      centralIdea: 'A mente oferece direção, mas é por meio do corpo que a direção se transforma em comportamento.'
    }
  ];

  const formulaCommitments = [
    { num: 1, title: 'AÇÃO PERSISTENTE', desc: 'Tenho um propósito definido e executarei ações persistentes em sua direção.' },
    { num: 2, title: 'IDENTIDADE DESEJADA', desc: 'Dedicarei tempo diário (30 min) para formar uma imagem nítida da pessoa que pretendo me tornar.' },
    { num: 3, title: 'DESENVOLVIMENTO DA AUTOCONFIANÇA', desc: 'Exigirei de mim (10 min diários) o desenvolvimento da confiança por meio de prática e evidência.' },
    { num: 4, title: 'OBJETIVO DEFINIDO', desc: 'Manterei uma descrição clara e escrita do meu objetivo principal.' },
    { num: 5, title: 'ÉTICA E COOPERAÇÃO', desc: 'Não construirei sucesso por meio de injustiça ou exploração; atuarei com verdade, justiça e serviço.' }
  ];

  const logicalSequence = [
    "Uma decisão precisa ser recuperada várias vezes.",
    "O ambiente pode funcionar como lembrete.",
    "A convicção influencia a qualidade da tentativa.",
    "A autossugestão escolhe uma ideia para repetição deliberada.",
    "A imaginação pode apoiar ou sabotar a força de vontade.",
    "Pensamentos dominantes influenciam interpretações e ações.",
    "Autoconfiança exige propósito e ação persistente.",
    "Confiança sustentável exige ética e cooperação.",
    "A mente oferece direção.",
    "O corpo transforma direção em comportamento."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 p-5 rounded-2xl border border-amber-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-400 uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" /> Dia 5 • Páginas 51 a 60
        </div>
        <h3 className="text-xl font-black text-white">
          “Autossugestão, autoconfiança e domínio consciente”
        </h3>
        <p className="text-xs text-slate-300 mt-1 font-medium italic border-l-2 border-amber-500 pl-3 py-1 my-2 bg-slate-950/40 rounded-r-lg">
          “O pensamento repetido começa a ganhar força quando é ligado a uma ação, sustentado por convicção e transformado numa direção consciente para o comportamento.”
        </p>
        <div className="text-[11px] text-slate-400 pt-1 flex flex-wrap items-center gap-3">
          <span><strong>Livro:</strong> Padrões de Alta Performance</span>
          <span>•</span>
          <span><strong>Autores:</strong> Napoleon Hill, Fundação Napoleon Hill e Joel Jota</span>
        </div>
      </div>

      {/* NAVEGAÇÃO ENTRE ABAS DO CONTEÚDO */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('visao_geral')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'visao_geral'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" /> 1. Visão Geral do Dia
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('resumo_paginas')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'resumo_paginas'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> 2. Resumo Profundo (51-60)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('poema_conviccao')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'poema_conviccao'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-300" /> 3. Poema da Convicção
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('formula_autoconfianca')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'formula_autoconfianca'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Award className="w-3.5 h-3.5" /> 4. Fórmula da Autoconfiança
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('construcao_logica')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'construcao_logica'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> 5. Construção Lógica
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('fidelidade_cuidados')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'fidelidade_cuidados'
              ? 'bg-amber-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" /> 6. Conteúdo & Cuidados
        </button>
      </div>

      {/* ABA 1: VISÃO GERAL DO DIA */}
      {activeTab === 'visao_geral' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <BookOpen className="w-4 h-4 text-amber-500" /> Visão Geral da Leitura (Páginas 51 a 60)
          </h4>

          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              As páginas 51 a 60 aprofundam o processo de condicionamento mental iniciado nos blocos anteriores. O texto começa mostrando que um princípio precisa ser repetido em momentos estratégicos até se transformar em presença constante na mente.
            </p>
            <p>
              Em seguida, o livro apresenta um poema sobre convicção que resume poeticamente como a interpretação da própria capacidade influencia a disposição para agir e persistir.
            </p>
            <p>
              Depois surge Émile Coué e a autossugestão consciente (<em>“Todos os dias, sob todos os pontos de vista, vou cada vez melhor.”</em>), alertando sobre o conflito entre imaginação e força de vontade.
            </p>
            <p>
              Napoleon Hill apresenta sua Fórmula da Autoconfiança, combinando propósito definido, ação persistente, desenvolvimento da autoconfiança e compromissos éticos de justiça e cooperação.
            </p>
            <p>
              Por fim, inicia-se o Texto n.º 2 (<em>“Você é uma mente com um corpo”</em>), enfatizando a mente como diretora e o corpo como instrumento de execução.
            </p>
          </div>
        </div>
      )}

      {/* ABA 2: RESUMO PROFUNDO POR PÁGINA */}
      {activeTab === 'resumo_paginas' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Clique na página para expandir ou recolher os detalhes do texto, ideia central e nuances.
          </p>

          <div className="space-y-2.5">
            {pagesData.map(p => {
              const isOpen = expandedPage === p.num || expandedPage === null;

              return (
                <div
                  key={p.num}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedPage(expandedPage === p.num ? -1 : p.num)}
                    className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-black flex items-center justify-center shrink-0">
                        P.{p.num}
                      </span>
                      <h5 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-slate-100">
                        {p.title}
                      </h5>
                    </div>
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>

                  {isOpen && (
                    <div className="p-4 pt-1 border-t border-slate-100 dark:border-slate-800/80 space-y-3 text-xs">
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {p.text}
                      </p>

                      {p.centralIdea && (
                        <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200/80 dark:border-amber-900/60 text-amber-900 dark:text-amber-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-0.5">
                            Ideia Central:
                          </strong>
                          {p.centralIdea}
                        </div>
                      )}

                      {p.caution && (
                        <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200 dark:border-orange-900/60 text-orange-900 dark:text-orange-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400 mb-0.5">
                            Cuidado:
                          </strong>
                          {p.caution}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ABA 3: SEÇÃO EXCLUSIVA DO POEMA DA CONVICÇÃO */}
      {activeTab === 'poema_conviccao' && (
        <div className="bg-slate-900 text-white p-5 rounded-2xl border border-amber-500/40 space-y-4 shadow-lg">
          <div className="flex items-center justify-between border-b border-amber-500/30 pb-3">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-400" />
              <h4 className="text-base font-black text-amber-300">
                Leitura essencial — O Poema da Convicção (Página 52)
              </h4>
            </div>
            <span className="text-[11px] font-bold text-amber-300 bg-amber-950/80 border border-amber-500/40 px-2.5 py-0.5 rounded-full">
              Página 52
            </span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-amber-100 font-serif leading-relaxed italic space-y-2">
            <p className="font-sans text-[11px] text-slate-400 not-italic uppercase tracking-wider font-extrabold mb-1">
              "Convicção antes da execução"
            </p>
            <p>
              Se você pensa que é um derrotado, você é.<br />
              Se você pensa que não é capaz, você não é.<br />
              Se você quer vencer, mas pensa que não pode, é quase certo que não vencerá.<br />
              Se você pensa que perderá, já perdeu.<br />
              Porque no mundo, o sucesso começa com a intenção da pessoa;<br />
              tudo depende do estado de espírito.
            </p>
            <p>
              As batalhas da vida nem sempre vão para o homem mais forte ou mais rápido;<br />
              mas, mais cedo ou mais tarde, o homem que vence é aquele que pensa que pode!
            </p>
          </div>

          <p className="text-xs text-amber-300/90 font-medium">
            Qual verso confronta mais diretamente a forma como tenho pensado sobre minhas capacidades?
          </p>
        </div>
      )}

      {/* ABA 4: FÓRMULA DA AUTOCONFIANÇA */}
      {activeTab === 'formula_autoconfianca' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" /> A Fórmula da Autoconfiança (Napoleon Hill)
            </h4>
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2.5 py-0.5 rounded-full">
              5 Compromissos
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {formulaCommitments.map(c => (
              <div
                key={c.num}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-xl bg-amber-500 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
                  {c.num}
                </span>
                <div className="space-y-1">
                  <h5 className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                    COMPROMISSO {c.num} — {c.title}
                  </h5>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-snug">
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 5: CONSTRUÇÃO LÓGICA */}
      {activeTab === 'construcao_logica' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" /> Construção Lógica Sequencial (Páginas 51 a 60)
            </h4>
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-2.5 py-0.5 rounded-full">
              10 Etapas Conectadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {logicalSequence.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-amber-500 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
                  {idx + 1}
                </span>
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug pt-0.5">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 6: CONTEÚDO FIEL E CUIDADOS */}
      {activeTab === 'fidelidade_cuidados' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Conteúdo Fiel ao Livro
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Princípios devem ser repetidos ao longo do dia com lembretes;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> O poema relaciona pensamento, convicção, vitória e derrota;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Coué propõe a autossugestão consciente ao acordar e ao dormir;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Imaginação e força de vontade podem entrar em conflito;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Hill apresenta a Fórmula da Autoconfiança ligada a propósito e ética;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Sweetland apresenta a identidade como "uma mente com um corpo".</li>
            </ul>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-2">
            <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Cuidados Críticos
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Não apresentar como fato absoluto que repetir uma frase cura doenças ou que autoconfiança elimina a necessidade de competência real e treino.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
