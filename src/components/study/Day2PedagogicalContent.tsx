import React, { useState } from 'react';
import { BookOpen, Sparkles, AlertTriangle, Lightbulb, CheckCircle2, ChevronDown, ChevronUp, Layers, Compass, Brain } from 'lucide-react';

export const Day2PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 21,
      title: 'O pensamento focado pode reorganizar padrões',
      text: 'O texto afirma que a região frontal do cérebro participa da capacidade de reorganizar respostas e direcionar outros sistemas cerebrais. A chave proposta é o pensamento focado. O autor resume essa tese por meio da ideia de que não somos apenas aquilo que comemos: também nos tornamos, em alguma medida, aquilo que pensamos repetidamente. Como exemplo, apresenta monges tibetanos que praticavam meditação durante muitas horas. Segundo o relato do livro, exames mostraram atividade intensa em regiões relacionadas ao humor, à alegria e à personalidade, inclusive por algum tempo depois da prática. A intenção do exemplo é mostrar que uma atividade mental repetida pode tornar determinado estado mais acessível.',
      centralIdea: 'Pensar uma vez não produz o mesmo efeito que treinar reiteradamente um estado de atenção.',
      caution: 'Não afirmar que qualquer pensamento reorganiza todo o cérebro de forma imediata ou garante determinado resultado. O ponto prático é a relação entre treino repetido, aprendizagem e adaptação.'
    },
    {
      num: 22,
      title: 'Aquilo que usamos frequentemente tende a se fortalecer',
      text: 'O livro apresenta o exemplo das freiras franciscanas, que rezavam diversas vezes ao dia e cuidavam de pessoas pobres, doentes, órfãos e moribundos. Segundo o relato, durante as orações havia atividade em regiões associadas à empatia. As freiras terminavam a prática renovadas para continuar cuidando das pessoas. O texto também menciona matemáticos e motoristas de táxi. Ambos utilizariam intensamente habilidades ligadas às relações espaciais. Em seguida, usa o exemplo do xadrez: depois de passar horas jogando, a mente pode continuar processando posições, jogadas e possibilidades, mesmo quando a atividade terminou.',
      centralIdea: 'O cérebro tende a se especializar nas tarefas, estados e formas de raciocínio praticados repetidamente.'
    },
    {
      num: 23,
      title: 'Pensamento positivo e negativo possuem funções diferentes',
      text: 'O texto reconhece que o pensamento negativo não é necessariamente inútil. Ele pode ajudar a perceber um problema, identificar riscos, reconhecer tarefas necessárias e notar aquilo que precisa ser corrigido. Já o pensamento positivo pode ser utilizado para superar medo, fortalecer confiança, estimular ação, ampliar a procura por soluções e sustentar esforço em direção a uma meta. O livro afirma que um estado emocional positivo pode favorecer insights e resolução de problemas.',
      thesis: 'Pensar frequentemente em alguma coisa tende a tornar aquele pensamento mais recorrente, até que ele se transforme num hábito. O texto relaciona isso à terapia cognitiva: novas redes de pensamento podem ser fortalecidas enquanto padrões antigos perdem espaço quando deixam de ser alimentados.'
    },
    {
      num: 24,
      title: 'Visualização, treino físico e mudança de estilo de vida',
      text: 'O livro apresenta dois exemplos de desempenho: violinistas e jogadores profissionais de golfe. Segundo o texto, um violinista treinado pode ativar redes relacionadas ao movimento mesmo ao se imaginar tocando. O jogador de golfe, por sua vez, visualiza a tacada antes de executá-la, preparando mentalmente os movimentos treinados. Isso não significa que imaginar substitua a prática física. A visualização funciona melhor quando está apoiada em aprendizagem e treino reais. O autor então aplica a ideia à perda de peso, argumentando que uma dieta é apenas uma ferramenta. A mudança duradoura depende de transformação do estilo de vida e dos padrões que conduzem o comportamento.',
      centralIdea: 'Resultados permanentes dependem menos de uma intervenção isolada e mais de padrões que possam ser sustentados.'
    },
    {
      num: 25,
      title: 'Os seis passos de Napoleon Hill',
      text: 'O livro apresenta seis passos para transformar uma meta em direção prática: 1. Fixar exatamente aquilo que se deseja alcançar; 2. Determinar o que será dado ou feito em troca; 3. Estabelecer uma data definida; 4. Criar um plano e começar imediatamente, estando pronto ou não; 5. Escrever uma declaração clara com meta, prazo, contrapartida e plano; 6. Ler essa declaração duas vezes ao dia. Hill afirma que a mente subconsciente seria direcionada por meio do hábito. Por isso, a sexta etapa não é apresentada como simples leitura. A pessoa deve visualizar e sentir a realização da meta enquanto repete sua declaração.',
      structure: 'Combina clareza, compromisso, prazo, plano, ação e repetição.'
    },
    {
      num: 26,
      title: 'A fisioterapeuta que revisava metas todos os dias',
      text: 'J. B. Hill relata uma conversa ouvida num hospital. Uma jovem fisioterapeuta também vendia produtos Mary Kay. Em apenas seis meses, havia conseguido ganhar dinheiro suficiente para comprar um carro novo. Ao ouvir a conversa, Hill deduziu que ela provavelmente revisava metas, riscava tarefas realizadas, analisava o que havia conquistado e preparava a lista do dia seguinte. A fisioterapeuta confirmou. Ela pretendia abandonar o emprego de fisioterapeuta dentro de aproximadamente um ano para trabalhar integralmente com sua outra atividade. O autor interpreta o caso como exemplo de pensamento focado, metas visíveis, acompanhamento diário, ações intermediárias e construção gradual de um novo padrão.',
      system: 'Planejar → Executar → Revisar → Ajustar → Repetir.'
    },
    {
      num: 27,
      title: 'Disciplina mental e domínio da direção',
      text: 'O texto apresenta afirmações de Napoleon Hill sobre disciplina mental. A verdadeira fonte de poder estaria na capacidade de direcionar a mente para um propósito definido. A pessoa disciplinada não elimina todas as dificuldades, mas reduz a probabilidade de ser governada constantemente por medo, distração, impulsos, circunstâncias e opiniões externas. O autor associa o conceito de “força cósmica do hábito” àquilo que chama de neuroplasticidade. Essa equivalência deve ser tratada como interpretação do livro, não como identidade científica literal.',
      practicalMessage: 'Pensamento direcionado e ação repetida podem construir padrões mais fortes do que decisões ocasionais.'
    },
    {
      num: 28,
      title: 'Notas, referências e reforço contra o ato de vagar',
      text: 'Esta página reúne referências utilizadas na introdução. Entre elas, o texto reforça uma ideia central: As pessoas começam a vagar quando não possuem uma meta, perdem o foco de uma meta ou deixam o medo controlar a mente. As notas também relacionam o uso da mente consciente para recrutar a mente subconsciente como aliada e reforçam a necessidade de integrar os seis passos de Hill a um plano coerente. A página encerra o bloco introdutório e prepara a transição para a aplicação contemporânea de Joel Jota.'
    },
    {
      num: 29,
      title: 'Treine o cérebro como treina os músculos',
      text: 'Joel Jota traduz neuroplasticidade para uma linguagem prática: o cérebro pode ser treinado. Ele compara o processo a uma “hipertrofia cerebral”. Assim como músculos não crescem por uma única sessão, habilidades mentais não se transformam por uma única tentativa. O desenvolvimento exige energia, atenção, treino, repetição e constância. Joel relata ter sido um aluno abaixo da média e alguém que não gostava de ler. Mais tarde, tornou-se um leitor sistemático, chegando a ler em média seis livros por mês durante muitos anos.',
      correction: 'Não é necessário lembrar absolutamente tudo. É necessário identificar e reter aquilo que possui importância.'
    },
    {
      num: 30,
      title: 'A demonstração de uma mente treinada',
      text: 'Joel começa a contar a mudança que alterou sua percepção sobre memória. Em 2007, participou de uma palestra em Santos, diante de cerca de trezentas pessoas. A palestrante pediu que os participantes dissessem nomes de alimentos. Foram citados aproximadamente quarenta itens, como tomate, salmão, batata, cuscuz, entre outros. Depois, ela repetiu todos os alimentos em ordem, sem errar. Joel ficou impressionado, mas percebeu que não estava diante de uma capacidade sobrenatural. Estava diante de uma mente treinada. Essa passagem prepara o desenvolvimento seguinte do livro: memória, leitura e aprendizagem podem ser aprimoradas por método, estratégia e prática deliberada.',
      centralIdea: 'Uma habilidade extraordinária pode parecer talento inexplicável quando não conhecemos o treinamento que existe por trás dela.'
    }
  ];

  const logicalSequence = [
    "Pensamento focado influencia aprendizagem e adaptação.",
    "Estados mentais praticados tornam-se mais acessíveis.",
    "Pensamento negativo identifica problemas.",
    "Pensamento positivo ajuda a agir sobre eles.",
    "Visualização pode preparar redes já treinadas.",
    "Mudanças duradouras exigem estilo de vida e hábito.",
    "Metas precisam de clareza, prazo, plano e contrapartida.",
    "A revisão diária fortalece direção e execução.",
    "Disciplina mental reduz o ato de vagar.",
    "A mente pode ser treinada como uma habilidade."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-orange-950/40 to-slate-900 p-5 rounded-2xl border border-orange-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-orange-400 uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" /> Dia 2 • Páginas 21 a 30
        </div>
        <h3 className="text-xl font-black text-white">
          “Neuroplasticidade, pensamento focado e treinamento da mente”
        </h3>
        <p className="text-xs text-slate-300 mt-1 font-medium italic border-l-2 border-orange-500 pl-3 py-1 my-2 bg-slate-950/40 rounded-r-lg">
          “A mente muda quando aquilo que escolhemos pensar, praticar e executar é repetido com atenção suficiente para formar um novo caminho.”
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
              ? 'bg-orange-500 text-white shadow-xs'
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
              ? 'bg-orange-500 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> 2. Resumo Profundo por Página (21-30)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('construcao_logica')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'construcao_logica'
              ? 'bg-orange-500 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" /> 3. Construção Lógica
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('fidelidade_cuidados')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'fidelidade_cuidados'
              ? 'bg-orange-500 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" /> 4. Conteúdo & Cuidados
        </button>
      </div>

      {/* ABA 1: VISÃO GERAL DO DIA */}
      {activeTab === 'visao_geral' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <BookOpen className="w-4 h-4 text-orange-500" /> Visão Geral da Leitura (Páginas 21 a 30)
          </h4>

          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              As páginas 21 a 30 aprofundam a explicação sobre neuroplasticidade.
            </p>
            <p>
              O texto defende que pensamentos e práticas repetidas podem fortalecer determinadas redes mentais. Para explicar essa ideia, apresenta exemplos de monges, freiras, matemáticos, motoristas de táxi, violinistas, jogadores de golfe e pessoas que procuram mudar hábitos relacionados à alimentação.
            </p>
            <p>
              O capítulo também corrige uma interpretação simplista do pensamento positivo. Pensamentos negativos podem ser úteis para identificar riscos e problemas. Já pensamentos positivos ajudam especialmente a enfrentar o medo, fortalecer confiança, ampliar possibilidades e estimular ação.
            </p>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/80 my-2 space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-slate-100 block">
                Os 6 passos de Napoleon Hill para transformar meta em direção prática:
              </span>
              <ol className="list-decimal list-inside space-y-1 font-semibold text-slate-800 dark:text-slate-200 pl-1">
                <li>Fixar exatamente aquilo que se deseja alcançar;</li>
                <li>Determinar o que será dado ou feito em troca;</li>
                <li>Estabelecer uma data definida;</li>
                <li>Criar um plano e começar imediatamente;</li>
                <li>Escrever uma declaração clara;</li>
                <li>Ler a declaração duas vezes ao dia com visualização.</li>
              </ol>
            </div>

            <p>
              O texto ilustra esse processo com a história de uma fisioterapeuta que vendia produtos Mary Kay, revisava diariamente suas metas e tarefas e estava construindo uma transição profissional.
            </p>
            <p>
              Por fim, Joel Jota introduz o princípio de que o cérebro pode ser treinado de maneira semelhante aos músculos. Ele conta sua passagem de aluno que não gostava de ler para leitor sistemático e inicia a história de uma palestra em que uma mulher memorizou quarenta nomes de alimentos em sequência.
            </p>
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              Mensagem central: Capacidade mental não deve ser tratada apenas como talento fixo. Atenção, método, treino e repetição mudam o desempenho.
            </p>
          </div>
        </div>
      )}

      {/* ABA 2: RESUMO PROFUNDO POR PÁGINA (21 a 30) */}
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
                      <span className="w-7 h-7 rounded-xl bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 text-xs font-black flex items-center justify-center shrink-0">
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
                        <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/80 dark:border-orange-900/60 text-orange-900 dark:text-orange-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-orange-700 dark:text-orange-400 mb-0.5">
                            Ideia Central:
                          </strong>
                          {p.centralIdea}
                        </div>
                      )}

                      {p.caution && (
                        <div className="p-2.5 bg-amber-50 dark:bg-amber-950/40 rounded-xl border border-amber-200 dark:border-amber-900/60 text-amber-900 dark:text-amber-200">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-0.5">
                            Cuidado de Interpretação:
                          </strong>
                          {p.caution}
                        </div>
                      )}

                      {p.thesis && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-0.5">
                            Tese Central & Terapia Cognitiva:
                          </strong>
                          {p.thesis}
                        </div>
                      )}

                      {p.system && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-bold">
                          Sistema: {p.system}
                        </div>
                      )}

                      {p.practicalMessage && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 italic">
                          {p.practicalMessage}
                        </div>
                      )}

                      {p.correction && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold">
                          Correção Importante: {p.correction}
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

      {/* ABA 3: CONSTRUÇÃO LÓGICA DAS DEZ PÁGINAS */}
      {activeTab === 'construcao_logica' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" /> Construção Lógica Sequencial (Páginas 21 a 30)
            </h4>
            <span className="text-[11px] font-bold text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950 px-2.5 py-0.5 rounded-full">
              10 Etapas Conectadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {logicalSequence.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3"
              >
                <span className="w-6 h-6 rounded-lg bg-orange-500 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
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

      {/* ABA 4: CONTEÚDO FIEL, INTERPRETAÇÃO E CUIDADOS */}
      {activeTab === 'fidelidade_cuidados' && (
        <div className="space-y-4">
          {/* CONTEÚDO FIEL */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Conteúdo Fiel ao Livro
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                pensamentos repetidos podem fortalecer padrões mentais;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                meditação, oração, raciocínio espacial e treino especializado são usados como exemplos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                pensamento negativo pode ajudar a identificar problemas;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                pensamento positivo pode ajudar a enfrentar medo e agir;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                visualização é utilizada por atletas e músicos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                mudanças duradouras exigem hábitos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Napoleon Hill propõe seis passos para alcançar uma meta;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                revisão diária de metas e tarefas é apresentada como prática útil;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                o cérebro pode ser treinado por atenção e repetição;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Joel Jota relata sua transformação como leitor;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                a demonstração dos quarenta alimentos mostra uma habilidade treinada.
              </li>
            </ul>
          </div>

          {/* INTERPRETAÇÃO */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Lightbulb className="w-4 h-4 text-orange-500" /> Interpretação Prática
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              A neuroplasticidade não deve ser usada como uma promessa de que qualquer pessoa conseguirá qualquer resultado apenas por pensar intensamente. O princípio mais prático é:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                1. O que praticamos se torna mais disponível
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                2. O que repetimos ganha força
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                3. O que revisamos é mais lembrado
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                4. O que executamos vira padrão
              </div>
            </div>
          </div>

          {/* CUIDADOS CRÍTICOS */}
          <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-2">
            <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Cuidados Críticos
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Não apresentar como fato absoluto que pensamento positivo resolve qualquer problema, visualização substitui treino, ou que a “força cósmica do hábito” e neuroplasticidade são conceitos científicos idênticos.
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-semibold">
              Diferenciar claramente: 1. Linguagem motivacional do livro; 2. Exemplos apresentados pelos autores; 3. Interpretação prática; 4. Afirmações científicas que exigiriam verificação externa.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
