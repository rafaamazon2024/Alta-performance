import React, { useState } from 'react';
import { BookOpen, Sparkles, AlertTriangle, Lightbulb, CheckCircle2, ChevronDown, ChevronUp, Layers, Compass, Target, ShieldAlert, Cpu } from 'lucide-react';

export const Day4PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'sete_passos' | 'mapa_inevitabilidade' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 41,
      title: 'PASSO 3: CONTROLAR A DIREÇÃO DOS PENSAMENTOS',
      text: 'Sweetland afirma que as ações humanas são precedidas por pensamentos. Antes de realizar algo, a pessoa percebe, interpreta, avalia, decide, imagina e antecipa uma consequência. Por isso, o terceiro passo exige uma decisão consciente de controlar melhor aquilo que recebe atenção. O autor orienta o leitor a proteger-se de pensamentos ligados constantemente a fracasso, tristeza, depressão, pobreza, doença e desencorajamento. Também recomenda reduzir a participação voluntária em conversas persistentemente negativas. A proposta não é negar problemas reais, mas evitar que a mente permaneça ocupada com imagens de derrota sem produzir ação. Além disso, ajudar outras pessoas a manter uma atitude construtiva força o indivíduo a dar um exemplo coerente.',
      centralIdea: 'Aquilo que recebe atenção repetida tende a influenciar o estado emocional e a direção do comportamento.',
      caution: 'Controlar pensamentos não significa impedir todo pensamento negativo. A ação possível é decidir quanto tempo permanecer neles, como interpretá-los, qual resposta será construída e que tipo de conteúdo será alimentado voluntariamente.'
    },
    {
      num: 42,
      title: 'PASSO 4: ACEITAR A SITUAÇÃO ATUAL',
      text: 'O quarto passo orienta o leitor a aceitar suas condições atuais como fundamento para a construção de algo melhor. Aceitação não é conformismo: significa reconhecer onde estou, quais recursos possuo, quais limitações existem, qual responsabilidade posso assumir e de onde preciso começar. Sweetland pede que o leitor abandone a autocomiseração e evite a inveja de quem possui mais, pois a inveja desloca a atenção da construção pessoal para a comparação. A pergunta produtiva passa a ser: "Com o que tenho hoje, qual é o próximo passo que posso executar?".',
      centralIdea: 'Não é possível construir conscientemente sobre uma realidade que se recusa a reconhecer.',
      caution: 'Aceitar não significa considerar justa toda circunstância nem deixar de buscar ajuda ou mudança. Aceitação é diagnóstico; resignação é desistência.'
    },
    {
      num: 43,
      title: 'PASSO 5: FORMAR UMA IMAGEM MENTAL DO AVANÇO',
      text: 'Sweetland orienta o leitor a imaginar mentalmente a condição desejada. A pessoa deve conseguir visualizar-se avançando com entusiasmo em direção ao sucesso e à felicidade. A imagem mental serve para dar forma concreta ao objetivo. Um objetivo abstrato como "quero melhorar" oferece pouca orientação, enquanto uma imagem específica inclui comportamento, ambiente, postura, horário, sequência de ações, sensação de conclusão e evidência de progresso. O autor quer que o leitor se veja agindo, e não apenas possuindo o resultado final.',
      centralIdea: 'É mais fácil orientar ações quando a pessoa consegue representar claramente o comportamento desejado.',
      caution: 'Visualização não substitui competência, treino, planejamento nem ação. Imaginar uma execução é útil quando conduz à preparação, ensaio e comportamento concreto.'
    },
    {
      num: 44,
      title: 'PASSO 6: REVISÃO PROGRESSIVA',
      text: 'O sexto passo introduz uma revisão sistemática dos princípios já praticados. Sweetland não quer que o leitor abandone um passo quando começa o seguinte: os passos devem ser acumulados (determinação, recursos, pensamentos, aceitação, visualização). A revisão progressiva evita que o método se transforme numa coleção de frases isoladas. Cada novo passo é construído sobre o anterior, e o leitor deve observar o que já consegue aplicar, onde encontra resistência e o que precisa repetir.',
      centralIdea: 'O aprendizado se fortalece quando os elementos são integrados e recuperados ao longo do processo.'
    },
    {
      num: 45,
      title: 'PASSO 7: ENCONTRAR EVIDÊNCIA DIÁRIA DE PROGRESSO',
      text: 'O sétimo passo exige que a pessoa não termine o dia sem reconhecer alguma evidência de progresso. Pode ser uma decisão tomada, uma tarefa iniciada, uma distração evitada, um registro feito ou um comportamento repetido. O objetivo é impedir que a mente considere válido apenas o resultado final. Ao procurar evidências menores, ela constrói percepção de movimento, o que aumenta a disposição para continuar.',
      centralIdea: 'Convicção não precisa nascer apenas de afirmações. Ela pode ser fortalecida por provas concretas de execução.',
      caution: 'Não confundir atividade com progresso. Uma tarefa só deve ser considerada evidência quando estiver relacionada ao objetivo definido.'
    },
    {
      num: 46,
      title: 'ATITUDE DIANTE DO TRABALHO E PROTEÇÃO DO PROCESSO',
      text: 'O texto reforça que a mudança precisa aparecer na atitude diante do trabalho, das responsabilidades e do cotidiano. Sweetland também sugere proteger o processo de pessoas que tratam a mudança com deboche ou desencorajamento, pois exposições a ambientes cínicos podem enfraquecer convicções frágeis. É preciso distinguir crítica construtiva (respeita a pessoa e oferece fatos para melhorar) de desestímulo destrutivo (ridiculariza, ataca a identidade e estimula desistência).',
      centralIdea: 'O ambiente social participa da manutenção ou da destruição de novos padrões.'
    },
    {
      num: 47,
      title: 'JOEL JOTA E A VIRADA NA NATAÇÃO',
      text: 'Joel Jota inicia uma história de sua época como nadador. Ele precisava aperfeiçoar uma virada na prova que exigia sincronizar velocidade, distância, respiração, rotação, contato com a parede, impulso e direção do corpo. Mesmo sendo atleta experiente, não conseguia acertá-la de forma consistente. A história introduz a diferença entre saber como o movimento deveria acontecer e conseguir executá-lo imediatamente.',
      centralIdea: 'A dificuldade inicial não prova incapacidade; pode apenas mostrar que o padrão ainda não foi construído.'
    },
    {
      num: 48,
      title: 'CINQUENTA TENTATIVAS E A FORMAÇÃO DA DÚVIDA',
      text: 'Joel relata ter realizado aproximadamente cinquenta tentativas sem conseguir executar a virada. A repetição dos erros produziu dúvida, irritação, vergonha e antecipação do erro. Cada nova tentativa já começava contaminada pela expectativa de fracasso, ocupando a mente com "Vou errar novamente" em vez de focar nos detalhes técnicos. A história mostra como erros repetidos podem virar uma narrativa de incapacidade.',
      centralIdea: 'Falhar repetidamente numa habilidade não significa ser incapaz de aprendê-la. É necessário separar erro técnico de julgamento sobre a própria identidade.'
    },
    {
      num: 49,
      title: 'PALAVRAS, FOCO E FISIOLOGIA',
      text: 'Joel apresenta três elementos que influenciam o estado de uma pessoa: 1. PALAVRAS (a linguagem interna molda a capacidade, p.ex. "Ainda não encontrei a execução correta" em vez de "Não consigo"); 2. FOCO (concentrar-se no erro/vergonha vs. no ajuste necessário); 3. FISIOLOGIA (postura, respiração e movimento afetam o estado emocional e o desempenho físico).',
      centralIdea: 'Estado mental e execução física não funcionam de maneira separada.',
      caution: 'Mudar palavras e postura não resolve tudo magicamente. Precisam ser combinados com técnica, treino, descanso, orientação e correção.'
    },
    {
      num: 50,
      title: 'O PRINCÍPIO DA INEVITABILIDADE',
      text: 'Joel introduz o Princípio da Inevitabilidade: organizar as condições externas e internas para que determinado comportamento se torne cada vez mais provável. Em vez de depender apenas de força de vontade, a pessoa modifica ambiente, gatilhos, acesso, rotina, linguagem, horários e evidências. Da mesma forma, se o ambiente facilita a procrastinação, a distração torna-se provável.',
      centralIdea: 'O ambiente não determina completamente a pessoa, mas influencia fortemente aquilo que ela tende a repetir.'
    }
  ];

  const sevenStepsData = [
    { num: 1, title: 'DECISÃO', desc: 'Determinar-se a construir o próprio sucesso.' },
    { num: 2, title: 'RECURSOS', desc: 'Reconhecer que já existem capacidades, experiências e possibilidades que podem ser utilizadas.' },
    { num: 3, title: 'PENSAMENTOS', desc: 'Assumir responsabilidade pela direção voluntária da atenção e reduzir alimentação constante de padrões destrutivos.' },
    { num: 4, title: 'ACEITAÇÃO', desc: 'Reconhecer a situação atual sem autocomiseração, inveja ou negação.' },
    { num: 5, title: 'VISUALIZAÇÃO', desc: 'Formar uma imagem clara da execução e do avanço desejado.' },
    { num: 6, title: 'REVISÃO', desc: 'Manter os passos anteriores ativos enquanto pratica o seguinte.' },
    { num: 7, title: 'EVIDÊNCIA', desc: 'Não encerrar o dia sem reconhecer uma prova concreta de progresso.' }
  ];

  const logicalSequence = [
    "Toda ação é influenciada por pensamentos anteriores.",
    "A atenção precisa ser dirigida conscientemente.",
    "O presente deve ser aceito como ponto de partida.",
    "A execução desejada precisa ganhar uma imagem clara.",
    "Os passos devem ser acumulados e revisados.",
    "O progresso precisa gerar evidências.",
    "A atitude cotidiana revela se o princípio foi incorporado.",
    "Repetição sem resultado pode gerar dúvida e autocrítica.",
    "Palavras, foco e fisiologia influenciam o estado.",
    "O ambiente pode tornar um comportamento mais provável."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-900 p-5 rounded-2xl border border-indigo-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-indigo-400 uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" /> Dia 4 • Páginas 41 a 50
        </div>
        <h3 className="text-xl font-black text-white">
          “Controle do pensamento, aceitação, visualização e inevitabilidade”
        </h3>
        <p className="text-xs text-slate-300 mt-1 font-medium italic border-l-2 border-indigo-500 pl-3 py-1 my-2 bg-slate-950/40 rounded-r-lg">
          “A determinação ganha força quando controlamos o que alimentamos, aceitamos honestamente o ponto de partida, visualizamos a execução e acumulamos evidências diárias de progresso.”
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
              ? 'bg-indigo-600 text-white shadow-xs'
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
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> 2. Resumo Profundo (41-50)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('sete_passos')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'sete_passos'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Target className="w-3.5 h-3.5" /> 3. Sete Passos da Determinação
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mapa_inevitabilidade')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'mapa_inevitabilidade'
              ? 'bg-indigo-600 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Cpu className="w-3.5 h-3.5" /> 4. Mapa da Inevitabilidade
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('construcao_logica')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'construcao_logica'
              ? 'bg-indigo-600 text-white shadow-xs'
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
              ? 'bg-indigo-600 text-white shadow-xs'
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
            <BookOpen className="w-4 h-4 text-indigo-500" /> Visão Geral da Leitura (Páginas 41 a 50)
          </h4>

          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              As páginas 41 a 50 concluem o primeiro texto de Ben Sweetland sobre determinação e começam a transformar suas afirmações em um sistema prático de mudança.
            </p>
            <p>
              O autor apresenta os passos restantes de seu protocolo: primeiro, o leitor é orientado a assumir responsabilidade pela direção dos próprios pensamentos, reduzindo a exposição voluntária a conversas, imagens e ideias constantemente negativas.
            </p>
            <p>
              Depois, precisa aceitar sua situação atual como ponto de partida, sem autocomiseração e sem inveja de quem possui condições diferentes. Em seguida, Sweetland introduz a visualização mental de si mesmo avançando em direção ao objetivo. Os últimos passos envolvem revisão progressiva e procura diária por evidências de avanço.
            </p>
            <p>
              Joel Jota então apresenta uma história de sua vida como nadador, relatando ter repetido inúmeras vezes uma virada sem sucesso. A mudança começou quando ele compreendeu que <strong>palavras, foco, fisiologia e ambiente</strong> influenciam o estado mental e o desempenho.
            </p>
            <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-200 dark:border-indigo-900/60 text-indigo-950 dark:text-indigo-200">
              <strong className="block text-[11px] uppercase tracking-wider font-extrabold text-indigo-700 dark:text-indigo-400 mb-1">
                Princípio da Inevitabilidade:
              </strong>
              Quando uma pessoa organiza ambiente, rotina, linguagem e comportamento na direção de um objetivo, aumenta exponencialmente a probabilidade de agir conforme esse padrão.
            </div>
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
                      <span className="w-7 h-7 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-black flex items-center justify-center shrink-0">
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
                        <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl border border-indigo-200/80 dark:border-indigo-900/60 text-indigo-900 dark:text-indigo-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 mb-0.5">
                            Ideia Central:
                          </strong>
                          {p.centralIdea}
                        </div>
                      )}

                      {p.caution && (
                        <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-0.5">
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

      {/* ABA 3: OS SETE PASSOS DA DETERMINAÇÃO */}
      {activeTab === 'sete_passos' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Target className="w-4 h-4 text-indigo-500" /> Os Sete Passos da Determinação (Ben Sweetland)
            </h4>
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 rounded-full">
              Sistema Integrado
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sevenStepsData.map(s => (
              <div
                key={s.num}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
              >
                <span className="w-7 h-7 rounded-xl bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
                  {s.num}
                </span>
                <div className="space-y-1">
                  <h5 className="text-xs font-black text-slate-900 dark:text-slate-100 uppercase tracking-wide">
                    PASSO {s.num} — {s.title}
                  </h5>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-snug">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABA 4: MAPA DO PRINCÍPIO DA INEVITABILIDADE */}
      {activeTab === 'mapa_inevitabilidade' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-indigo-500" /> Estrutura do Princípio da Inevitabilidade
            </h4>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400">
            Organizar ambiente, gatilhos, recursos e rotina para tornar a execução do comportamento desejado inevitável.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <strong className="text-indigo-600 dark:text-indigo-400 font-extrabold block">1. OBJETIVO & AÇÃO</strong>
              <p className="text-slate-700 dark:text-slate-300">O que pretendo construir e qual ação repetida conduz a esse resultado.</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <strong className="text-indigo-600 dark:text-indigo-400 font-extrabold block">2. GATILHO & AMBIENTE</strong>
              <p className="text-slate-700 dark:text-slate-300">O que indicará a hora de começar e onde a ação vai acontecer.</p>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 space-y-1">
              <strong className="text-indigo-600 dark:text-indigo-400 font-extrabold block">3. FRICÇÕES AMBIENTAIS</strong>
              <p className="text-slate-700 dark:text-slate-300">Remover barreiras da boa ação e criar barreiras na distração.</p>
            </div>
          </div>
        </div>
      )}

      {/* ABA 5: CONSTRUÇÃO LÓGICA */}
      {activeTab === 'construcao_logica' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500" /> Construção Lógica Sequencial (Páginas 41 a 50)
            </h4>
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2.5 py-0.5 rounded-full">
              10 Etapas Conectadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {logicalSequence.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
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

      {/* ABA 6: CONTEÚDO FIEL, INTERPRETAÇÃO E CUIDADOS */}
      {activeTab === 'fidelidade_cuidados' && (
        <div className="space-y-4">
          {/* CONTEÚDO FIEL */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Conteúdo Fiel ao Livro
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Sweetland afirma que pensamentos antecedem ações;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> O leitor deve reduzir a alimentação voluntária de pensamentos desencorajadores;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> A situação presente deve ser aceita como base da construção;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> A visualização ajuda a representar o avanço;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Os passos precisam ser revisados progressivamente;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> O leitor deve procurar evidências de progresso;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Joel relata dificuldades repetidas numa virada da natação;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Palavras, foco e fisiologia influenciam o estado;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Ambiente e circunstâncias podem favorecer determinados padrões;</li>
              <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> O Princípio da Inevitabilidade procura organizar condições para a execução.</li>
            </ul>
          </div>

          {/* CUIDADOS CRÍTICOS */}
          <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-2">
            <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Cuidados Críticos
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Não apresentar como fato absoluto que todos os pensamentos podem ser controlados, que pensamento negativo deve ser totalmente eliminado, ou que visualizar garante realização sem treino e ação.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
