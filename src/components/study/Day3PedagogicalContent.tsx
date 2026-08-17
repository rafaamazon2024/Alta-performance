import React, { useState } from 'react';
import { BookOpen, Sparkles, AlertTriangle, Lightbulb, CheckCircle2, ChevronDown, ChevronUp, Layers, Compass, BookCheck } from 'lucide-react';

export const Day3PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visao_geral' | 'resumo_paginas' | 'construcao_logica' | 'fidelidade_cuidados'>('visao_geral');
  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 31,
      title: 'A curva do esquecimento',
      text: 'Joel Jota retoma o problema da memória. Ele explica que grande parte do que aprendemos começa a desaparecer quando não fazemos nada com a informação. O conhecimento que apenas entra pela leitura tende a enfraquecer. Por isso, a retenção aumenta quando o leitor: revisa; anota; aplica; explica; e recupera a informação sem consulta. A curva do esquecimento serve como justificativa para agir rapidamente sobre aquilo que foi aprendido. O ponto não é decorar todas as frases do livro, mas impedir que ideias importantes desapareçam antes de influenciar o comportamento.',
      centralIdea: 'Leitura sem revisão e uso tende a produzir familiaridade momentânea, não domínio.',
      caution: 'O texto usa a curva do esquecimento de maneira prática e simplificada. O ritmo real de esquecimento varia conforme conhecimento prévio, significado, atenção, dificuldade, sono, revisão e contexto.'
    },
    {
      num: 32,
      title: 'Planejar a leitura por tempo',
      text: 'Joel recomenda que a meta de leitura seja definida por tempo, e não apenas por quantidade de páginas. A razão é que páginas variam em tamanho, densidade, dificuldade, número de ideias e necessidade de reflexão. Uma meta rígida de páginas pode incentivar pressa, enquanto uma meta de tempo permite preservar a qualidade da leitura. O autor sugere que um período de trinta minutos possa ser dividido em três etapas de dez minutos. O mais importante é executar o plano.',
      centralIdea: 'A rotina deve ser simples o suficiente para ser cumprida e flexível o suficiente para preservar a compreensão. Não se trata de correr contra o relógio, mas de reservar um espaço real para o estudo.'
    },
    {
      num: 33,
      title: 'Grifar, registrar e passar a limpo',
      text: 'O autor orienta que o leitor destaque aquilo que o impactou. Segundo ele, quando uma passagem nos toca, ali pode existir uma ideia capaz de produzir mudança. Depois de grifar, o leitor deve passar os trechos importantes para um caderno ou bloco de notas. Essa etapa exige uma segunda interação com o conteúdo: em vez de apenas ver a frase, a pessoa precisa selecionar, reorganizar, registrar e dar significado. O registro cria uma ponte entre leitura passiva e elaboração ativa.',
      centralIdea: 'Grifar indica atenção; registrar exige processamento.',
      caution: 'Grifar tudo elimina a função do destaque. O objetivo não é colorir páginas, mas distinguir o que merece retorno, aplicação ou revisão.'
    },
    {
      num: 34,
      title: 'Aplicar e explicar',
      text: 'Joel afirma que os pontos-chave devem ser aplicados em até 24 horas para tarefas simples e até sete dias para tarefas mais complexas. O prazo é relacionado à curva do esquecimento, impedindo que a ideia permaneça apenas como entusiasmo temporário. Depois da aplicação, o leitor deve explicar para outra pessoa o que leu, o que fez, o resultado, o aprendizado e a conclusão. O autor apresenta a explicação como um dos momentos de maior retenção. Quando tentamos ensinar, descobrimos o que realmente entendemos, onde estamos confusos e o que esquecemos.',
      centralIdea: 'Aplicar transforma conhecimento em experiência. Explicar transforma experiência em compreensão organizada.'
    },
    {
      num: 35,
      title: 'A Fórmula Mágica e Ben Sweetland',
      text: 'O livro apresenta Ben Sweetland e a origem dos textos que compõem essa parte da obra. Sweetland foi psicólogo consultor em rádio e autor de materiais motivacionais. A Fórmula Mágica foi publicada originalmente em 1950 com o objetivo de ensinar o leitor a controlar padrões mentais e desenvolver resultados pessoais. O título “mágica” não é sobrenatural: a “mágica” está no fato de princípios simples produzirem mudanças quando são realmente praticados. Sweetland defendia que grande parte dos problemas humanos nasce de uma mente negativa, o que deve ser lido como parte da linguagem motivacional do autor.'
    },
    {
      num: 36,
      title: 'O benefício depende do envolvimento',
      text: 'O livro reforça que o resultado obtido será proporcional ao grau de participação do leitor. Não basta ler os textos como entretenimento; é necessário testar, repetir, observar, aplicar, revisar e registrar resultados. Sweetland pretende demonstrar resultados antes de explicar completamente o mecanismo, querendo que o leitor experimente o princípio. A estrutura é semelhante a usar um aparelho antes de estudar toda a engenharia por trás dele.',
      centralIdea: 'A Fórmula Mágica não promete benefício automático; exige participação ativa.'
    },
    {
      num: 37,
      title: 'Texto n.º 1: Determinação',
      text: 'Sweetland começa invertendo a ordem tradicional de ensino: em vez de primeiro explicar um princípio e depois ensinar sua aplicação, ele decide primeiro aplicar e depois compreender. A razão é direta: o leitor quer resultados. Sweetland reconhece que pessoas céticas podem desconfiar de princípios simples, mas propõe um teste: seguir fielmente as instruções durante uma semana. O ceticismo não é condenado; o leitor pode adotar uma postura de “mostre-me”, mas deve experimentar de verdade antes de concluir que não funciona.'
    },
    {
      num: 38,
      title: 'Sete passos interligados',
      text: 'Sweetland anuncia que apresentará sete passos simples, porém interdependentes, onde nenhum deve ser ignorado. A recomendação é: ler um passo, parar, pensar, reler se necessário, agir e inserir o passo na vida. O autor insiste para que o leitor dê atenção total. A Fórmula não deve ser consumida de forma apressada. O valor não está na quantidade de passos, mas na execução consciente de cada um.',
      centralIdea: 'Compreender intelectualmente um passo não é o mesmo que incorporá-lo.'
    },
    {
      num: 39,
      title: 'Passo 1: determinação para construir o sucesso',
      text: 'O primeiro passo exige uma decisão interna: a pessoa deve determinar-se a construir o próprio sucesso. Não é um desejo vago, mas uma resolução. Desejo diz “Gostaria que minha vida melhorasse”; determinação diz “Assumo que vou agir de forma consistente para construir essa mudança”. Sweetland considera que muitas pessoas começam sem decidir de verdade e mantêm uma saída aberta para desistir diante de desconforto, demora, dúvida ou dificuldade. A determinação define a postura diante dos obstáculos.'
    },
    {
      num: 40,
      title: 'Passos iniciais: recursos internos e ponto de partida',
      text: 'O texto conduz o leitor a reconhecer que já possui recursos internos (inteligência, experiência, capacidade de aprender, atenção, escolha e ação) e que não parte do zero. Também introduz a importância de aceitar a condição presente como ponto de partida. Aceitar o presente não é gostar nem se resignar, mas parar de gastar energia negando o existente para conseguir dizer: “Esta é minha situação atual. A partir daqui, qual é a próxima ação?”.',
      centralIdea: 'Determinação exige direção, mas também exige honestidade sobre o ponto de partida.'
    }
  ];

  const logicalSequence = [
    "A memória enfraquece quando o conteúdo não é usado.",
    "O estudo precisa de tempo reservado.",
    "O leitor deve selecionar ideias importantes.",
    "O registro aprofunda a compreensão.",
    "A aplicação deve acontecer rapidamente.",
    "Explicar revela o nível real de entendimento.",
    "A Fórmula Mágica começa pela prática.",
    "O leitor deve testar antes de julgar.",
    "A determinação transforma desejo em decisão.",
    "O presente deve ser aceito como ponto inicial da mudança."
  ];

  return (
    <div className="space-y-5">
      {/* BANNER DE IDENTIFICAÇÃO E FRASE-SÍNTESE */}
      <div className="bg-gradient-to-br from-slate-900 via-orange-950/40 to-slate-900 p-5 rounded-2xl border border-orange-500/30 text-white shadow-md">
        <div className="flex items-center gap-2 text-xs font-extrabold text-orange-400 uppercase tracking-wider mb-2">
          <Compass className="w-4 h-4" /> Dia 3 • Páginas 31 a 40
        </div>
        <h3 className="text-xl font-black text-white">
          “Leitura ativa, aplicação do conhecimento e determinação”
        </h3>
        <p className="text-xs text-slate-300 mt-1 font-medium italic border-l-2 border-orange-500 pl-3 py-1 my-2 bg-slate-950/40 rounded-r-lg">
          “Conhecimento só se transforma em resultado quando é registrado, aplicado, explicado e sustentado por determinação.”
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
          <Layers className="w-3.5 h-3.5" /> 2. Resumo Profundo por Página (31-40)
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
            <BookOpen className="w-4 h-4 text-orange-500" /> Visão Geral da Leitura (Páginas 31 a 40)
          </h4>

          <div className="text-xs text-slate-700 dark:text-slate-300 space-y-3 leading-relaxed">
            <p>
              As páginas 31 a 40 fazem uma transição importante. Primeiro, Joel Jota encerra sua explicação sobre treinamento mental e apresenta um método prático de leitura ativa.
            </p>
            <p>
              O método parte da constatação de que a memória enfraquece rapidamente quando o conhecimento não é revisado, aplicado ou explicado.
            </p>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/80 my-2 space-y-1.5">
              <span className="font-extrabold text-slate-900 dark:text-slate-100 block">
                Por isso, o autor recomenda:
              </span>
              <ul className="list-disc list-inside space-y-1 font-semibold text-slate-800 dark:text-slate-200 pl-1">
                <li>planejar a leitura por tempo;</li>
                <li>destacar trechos importantes;</li>
                <li>registrar as ideias;</li>
                <li>aplicar os pontos-chave;</li>
                <li>explicar para outra pessoa;</li>
                <li>transformar leitura em comportamento.</li>
              </ul>
            </div>

            <p>
              Depois, o livro apresenta a origem da Fórmula Mágica, de Ben Sweetland. Sweetland propõe inverter a ordem tradicional do aprendizado: primeiro praticar, depois compreender a teoria.
            </p>
            <p>
              Seu primeiro texto é dedicado à determinação. Ele afirma que o leitor não deve esperar muitas explicações antes de agir: deve testar os princípios durante uma semana e avaliar os resultados.
            </p>
            <p>
              O trecho apresenta os primeiros passos voltados a: assumir a decisão de construir o próprio sucesso, reconhecer recursos internos, começar a controlar a direção dos pensamentos e aceitar o presente como ponto de partida.
            </p>
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              Ideia central: Estudar sem execução produz pouco efeito, enquanto determinação transforma um princípio simples em experiência prática.
            </p>
          </div>
        </div>
      )}

      {/* ABA 2: RESUMO PROFUNDO POR PÁGINA (31 a 40) */}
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

      {/* ABA 3: CONSTRUÇÃO LÓGICA DAS DEZ PÁGINAS */}
      {activeTab === 'construcao_logica' && (
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-500" /> Construção Lógica Sequencial (Páginas 31 a 40)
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
                o conhecimento tende a ser esquecido quando não é usado;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                metas de leitura por tempo podem ser melhores que metas por páginas;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                trechos importantes devem ser destacados e registrados;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                ideias simples devem ser aplicadas em até 24 horas;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                ideias complexas devem ser aplicadas em até sete dias;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                explicar para outra pessoa aumenta a retenção;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                Sweetland propõe praticar antes de explicar;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                o ceticismo deve dar lugar a um teste honesto;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                a Fórmula possui sete passos;
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                a determinação é o início da transformação.
              </li>
            </ul>
          </div>

          {/* INTERPRETAÇÃO */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Lightbulb className="w-4 h-4 text-orange-500" /> Interpretação Prática
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              O núcleo prático deste bloco é a cadeia de transformação: <strong>informação → compreensão → ação → experiência → retenção</strong>.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                1. Ler & Selecionar
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                2. Registrar & Aplicar
              </div>
              <div className="p-2.5 bg-orange-50 dark:bg-orange-950/40 rounded-xl border border-orange-200/60 dark:border-orange-900/40 text-xs font-bold text-orange-900 dark:text-orange-200">
                3. Explicar & Revisar
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 italic pt-1">
              A determinação entra como força que mantém a pessoa executando o processo mesmo depois que o entusiasmo inicial diminui.
            </p>
          </div>

          {/* CUIDADOS CRÍTICOS */}
          <div className="bg-amber-50 dark:bg-amber-950/40 p-5 rounded-2xl border border-amber-200 dark:border-amber-900/60 space-y-2">
            <h4 className="text-sm font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Cuidados Críticos
            </h4>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              Não apresentar como fato absoluto que qualquer ideia aplicada em sete dias será permanentemente lembrada, que toda pessoa aprende melhor por metas de tempo, ou que pensamentos negativos sejam responsáveis pela maioria absoluta dos problemas humanos.
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed font-semibold">
              Resultados também dependem de método, conhecimento, saúde, recursos, contexto, apoio e qualidade da prática.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
