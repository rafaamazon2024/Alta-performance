import React, { useState } from 'react';
import { BookOpen, Sparkles, AlertTriangle, Lightbulb, CheckCircle2, ChevronDown, ChevronUp, Layers, Compass } from 'lucide-react';

export const Day1PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 11,
      title: 'A programação invisível',
      text: 'O prefácio apresenta a tese de que a mente consciente pode desejar um resultado enquanto padrões armazenados no subconsciente conduzem a pessoa em outra direção. Assim, alguém pode afirmar conscientemente que deseja mudar, mas continuar repetindo comportamentos incompatíveis com a mudança. O texto cita Bruce Lipton para defender que crenças e comportamentos assimilados de pais, colegas, professores e outras pessoas podem não apoiar as metas que escolhemos mais tarde.',
      centralIdea: 'Nem tudo que repetimos foi escolhido conscientemente. Parte de nossos padrões pode ter sido aprendida por observação, convivência e repetição.',
      nuance: 'O texto apresenta afirmações amplas sobre subconsciente e neurociência. O princípio prático mais seguro é reconhecer a influência do aprendizado anterior sem concluir que todo comportamento atual é determinado exclusivamente por ele.'
    },
    {
      num: 12,
      title: 'Interromper a resposta automática',
      text: 'A mente consciente é apresentada como capaz de observar um comportamento programado, interrompê-lo e criar uma resposta diferente. Entretanto, isso exige presença. Quando a pessoa não percebe o padrão enquanto ele acontece, tende a executá-lo automaticamente. O texto associa essa possibilidade à neuroplasticidade: novos padrões podem ser construídos e integrados a sistemas de comportamento já existentes.',
      centralIdea: 'Livre-arbítrio, nesse contexto, não significa controlar todas as circunstâncias. Significa aumentar a capacidade de perceber e escolher a própria resposta.',
      extraNote: 'A página também conecta essa ideia à afirmação de Napoleon Hill de que aquilo que a mente consegue conceber e acreditar pode orientar sua realização.'
    },
    {
      num: 13,
      title: 'A mente como jardim',
      text: 'O livro utiliza a analogia de uma horta. Os pensamentos são comparados a sementes. Algumas podem produzir resultados saudáveis; outras podem crescer como plantas nocivas. O jardim não permanece vazio. Quando não é cuidado deliberadamente, sementes indesejadas também crescem. A responsabilidade do indivíduo seria observar seu espaço interior, cultivar aquilo que favorece sua direção e retirar padrões que prejudicam seu desenvolvimento. O texto acrescenta que muitos comportamentos fundamentais podem ter sido assimilados sem questionamento pela observação de outras pessoas.',
      conclusions: [
        'comportamentos indesejados podem ser modificados;',
        'podemos estar vivendo segundo programas e expectativas que não foram originalmente escolhidos por nós.'
      ]
    },
    {
      num: 14,
      title: 'Sucesso como padrão repetido',
      text: 'O sucesso é definido como uma série de ações deliberadas, relacionadas entre si e realizadas ao longo do tempo. Pela repetição, essas ações deixam de exigir o mesmo esforço consciente e passam a funcionar de forma mais automática. Portanto, o livro não apresenta sucesso como um acontecimento isolado. Ele o trata como resultado de padrões que foram treinados até se tornarem parte do comportamento cotidiano. A comparação com a erva daninha reaparece: hábitos arraigados possuem persistência. O objetivo é fazer com que hábitos úteis obtenham essa mesma força.',
      centralIdea: 'O comportamento automático não é necessariamente inimigo. O problema é automatizar padrões que nos afastam daquilo que desejamos.'
    },
    {
      num: 15,
      title: 'Primeiro fundamento: propósito definido',
      text: 'Joel Jota inicia sua apresentação relatando três elementos de Napoleon Hill que transformaram sua trajetória. O primeiro é o propósito definido. Propósito definido não é um desejo abstrato nem uma esperança de que algo bom aconteça. É uma direção escolhida intencionalmente, capaz de organizar decisões e esforços. Sem um propósito claro, a pessoa pode trabalhar muito e ainda assim permanecer dispersa. A página também apresenta o segundo fundamento: a Mente Mestra. Ela é definida como a coordenação de conhecimento e esforço, em harmonia, entre duas ou mais pessoas para alcançar um propósito definido.'
    },
    {
      num: 16,
      title: 'Mente Mestra e padrões de execução',
      text: 'A Mente Mestra permite utilizar, de forma coordenada: inteligência, educação, experiência, talento, influência, conhecimento especializado e recursos de outras pessoas. Não se trata apenas de reunir pessoas. O texto exige harmonia e um propósito compartilhado. O terceiro fundamento destacado por Joel Jota são os hábitos, comportamentos, atitudes, rotinas e protocolos que sustentam o resultado. O livro é apresentado como um mapa de desenvolvimento pessoal: mudança de mentalidade, aumento de conhecimento e utilização de uma metodologia prática.'
    },
    {
      num: 17,
      title: 'Continuação da apresentação',
      text: 'Esta página encerra formalmente a apresentação e identifica Joel Jota como ex-atleta da seleção brasileira de natação, especialista em alta performance, escritor, empresário e treinador. Sua função no livro é ajudar a conectar os ensinamentos de Napoleon Hill com uma linguagem contemporânea de execução, rotina e performance.'
    },
    {
      num: 18,
      title: 'Autossugestão e pensamento prolongado',
      text: 'A Introdução começa com uma afirmação atribuída a Napoleon Hill: uma ideia mantida por pensamento prolongado e concentrado tende a produzir efeitos conscientes e inconscientes. A autossugestão é descrita como uma ideia mantida deliberadamente na mente. O ponto central não é uma frase pronunciada uma única vez, mas a repetição concentrada de uma ideia até que ela influencie percepção, emoção e comportamento. Em seguida, o texto inicia uma comparação entre neuroplasticidade e a “força cósmica do hábito”, expressão utilizada por Napoleon Hill. Também introduz o livre-arbítrio por meio das narrativas religiosas de Adão e Eva, tratando a capacidade de escolher como um dos maiores dons humanos.'
    },
    {
      num: 19,
      title: 'O perigo de vagar',
      text: 'O texto afirma que somos livres para fazer escolhas, mas frequentemente evitamos escolhas importantes por medo da mudança e apego à segurança. Napoleon Hill considerava “vagar” uma das maiores causas de fracasso. Vagar significa seguir o curso de menor resistência, acompanhar o fluxo e viver sem destino claramente escolhido. J. B. Hill reconhece ter vivido assim por aproximadamente 25 anos, apesar de conhecer os ensinamentos do próprio avô. Ele possuía emprego estável e remuneração razoável. Essa segurança reduzia a urgência de mudar, embora ainda tivesse sonhos.',
      centralIdea: 'A ausência de sofrimento extremo não significa que a pessoa esteja vivendo a vida que realmente deseja. O conforto também pode manter alguém parado.'
    },
    {
      num: 20,
      title: 'Sonhos trocados por segurança',
      text: 'J. B. Hill afirma que não havia abandonado totalmente seus sonhos. Entretanto, havia trocado a esperança de realizá-los pela segurança do emprego. Ele compara vagar a esperar que alguma coisa aconteça. Um futuro planejado exige pensamento e decisão. Um futuro não planejado é produzido pela repetição das circunstâncias atuais. O texto afirma que vagar é um sintoma de um problema mais profundo: a dificuldade de controlar e direcionar a própria mente. A página começa então a explicar neuroplasticidade. Quando um pensamento surge, neurônios são ativados. Quando o mesmo pensamento é repetido, a rede associada a ele pode ser fortalecida. A neuroplasticidade é apresentada como a capacidade de o cérebro reorganizar suas conexões em resposta ao que é repetidamente pensado, aprendido e praticado.'
    }
  ];

  const logicalSequence = [
    "Existem padrões aprendidos que agem automaticamente.",
    "A consciência permite perceber e interromper parte desses padrões.",
    "Pensamentos repetidos funcionam como sementes.",
    "A repetição transforma ações em hábitos.",
    "Um propósito definido oferece direção.",
    "Uma Mente Mestra amplia recursos e capacidade.",
    "Rotinas sustentam o propósito.",
    "Sem direção, a pessoa começa a vagar.",
    "A segurança pode manter sonhos permanentemente adiados.",
    "A neuroplasticidade mostra que padrões podem ser fortalecidos ou reconstruídos por repetição."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-orange-950/40 to-slate-900 p-5 rounded-2xl border border-orange-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-orange-400 uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" /> Dia 1 • Páginas 11 a 20
        </div>
        <h3 className="text-xl font-black text-white">
          “Programação mental, propósito e direção consciente”
        </h3>
        <p className="text-xs text-slate-300 mt-1 font-medium italic border-l-2 border-orange-500 pl-3 py-1 my-2 bg-slate-950/40 rounded-r-lg">
          “Quando não escolhemos conscientemente a direção da nossa vida, programações antigas, medo e comodidade escolhem por nós.”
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
          <Layers className="w-3.5 h-3.5" /> 2. Resumo Profundo por Página (11-20)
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
            <BookOpen className="w-4 h-4 text-orange-500" /> Visão Geral da Leitura (Páginas 11 a 20)
          </h4>

          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              As páginas 11 a 20 apresentam a base sobre a qual o restante do livro será construído.
            </p>
            <p>
              O texto começa defendendo que muitos comportamentos não são decididos conscientemente no momento em que acontecem. Eles podem resultar de crenças, respostas e padrões assimilados ao longo da vida.
            </p>
            <p>
              O problema não é apenas possuir programações antigas. O problema é agir automaticamente sem perceber que elas estão dirigindo nossas decisões.
            </p>
            <p>
              O livro, então, introduz o livre-arbítrio como capacidade de observar, interromper e construir uma nova resposta. Em seguida, apresenta o sucesso como um conjunto de comportamentos deliberadamente repetidos até se tornarem hábitos automáticos.
            </p>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/80 my-2 space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-slate-100 block">
                Joel Jota acrescenta três fundamentos que afirma ter aprendido com Napoleon Hill:
              </span>
              <ol className="list-decimal list-inside space-y-1 font-semibold text-slate-800 dark:text-slate-200 pl-1">
                <li>propósito definido;</li>
                <li>Mente Mestra;</li>
                <li>hábitos, comportamentos e atitudes que sustentam resultados.</li>
              </ol>
            </div>

            <p>
              Na Introdução, J. B. Hill amplia essa discussão ao mostrar que uma das maiores causas do fracasso é “vagar”: viver sem direção definida, adiando decisões e trocando sonhos pela segurança da situação atual.
            </p>
            <p>
              O bloco termina iniciando a explicação da neuroplasticidade: pensamentos repetidos fortalecem redes neuronais e tornam determinados caminhos mentais mais acessíveis.
            </p>
          </div>
        </div>
      )}

      {/* ABA 2: RESUMO PROFUNDO POR PÁGINA (11 a 20) */}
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

                      {p.nuance && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                          <strong className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-0.5">
                            Nuance Crítica:
                          </strong>
                          {p.nuance}
                        </div>
                      )}

                      {p.conclusions && (
                        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1">
                          <strong className="block text-[11px] font-bold text-slate-800 dark:text-slate-200">
                            Duas Conclusões Apresentadas:
                          </strong>
                          <ul className="list-disc list-inside space-y-0.5 text-slate-700 dark:text-slate-300 pl-1">
                            {p.conclusions.map((c, i) => (
                              <li key={i}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {p.extraNote && (
                        <p className="text-[11px] italic text-slate-500 dark:text-slate-400 pt-0.5">
                          {p.extraNote}
                        </p>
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
              <Sparkles className="w-4 h-4 text-orange-500" /> Construção Lógica Sequencial (Páginas 11 a 20)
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
                comportamentos podem ser influenciados por programações assimiladas;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                a mente consciente pode observar e interromper respostas automáticas;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                pensamentos são comparados a sementes;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                sucesso é construído por padrões repetidos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                propósito definido, Mente Mestra e hábitos são fundamentos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                vagar sem direção é apresentado como causa de fracasso;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                pensamentos repetidos fortalecem redes mentais.
              </li>
            </ul>
          </div>

          {/* INTERPRETAÇÃO */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Lightbulb className="w-4 h-4 text-orange-500" /> Interpretação Prática
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              A mensagem mais prática deste bloco é que a mudança não começa apenas com desejo. Ela começa quando a pessoa:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                1. Reconhece um padrão
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                2. Define uma direção
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                3. Escolhe nova resposta
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                4. Repete até se fixar
              </div>
            </div>
          </div>

          {/* CUIDADO CRÍTICO */}
          <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-2">
            <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Cuidado Crítico de Aplicação
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Não apresentar como fato científico absoluto que qualquer resultado externo pode ser produzido apenas pelo pensamento.
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <strong>Pensamentos influenciam:</strong> atenção, percepção, emoção, preparação, comportamento e persistência.
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed italic">
              Entretanto, resultados concretos também dependem do contexto, de habilidades reais, recursos, ações de terceiros e de circunstâncias externas.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
