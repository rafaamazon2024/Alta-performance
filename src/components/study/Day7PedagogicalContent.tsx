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
  ArrowRight,
  Gauge,
  AlertTriangle,
  Target,
  FileCheck2,
  CreditCard,
  RefreshCw,
  Scale
} from 'lucide-react';

export const Day7PedagogicalContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    | 'visao_geral'
    | 'resumo_paginas'
    | 'mapa_dieta_mental'
    | 'quatro_causas'
    | 'perfeccionismo_altos_padroes'
    | 'cartoes_desejo'
    | 'fidelidade_cuidados'
  >('visao_geral');

  const [expandedPage, setExpandedPage] = useState<number | null>(null);

  const pagesData = [
    {
      num: 71,
      title: 'A DIETA MENTAL',
      text: 'Sweetland orienta o leitor a iniciar o estudo num estado emocional favorável. Antes de continuar, ele recomenda recordar: benefícios já percebidos, mudanças realizadas, pequenas evidências, resultados obtidos e motivos para continuar. Essa preparação não serve apenas para "ficar feliz", mas para impedir que o conteúdo seja recebido por uma mente completamente fechada ou dominada pela expectativa de que nada funcionará.\n\nO autor apresenta a ideia de uma dieta mental: assim como o corpo recebe alimentos, a mente recebe pensamentos, imagens, conversas, interpretações, notícias, lembranças, expectativas e palavras de outras pessoas. Nem tudo que entra permanece, mas aquilo que é repetido, aceito e emocionalmente alimentado tende a ocupar mais espaço.\n\nSweetland compara a mente ao painel de um carro. O veículo possui indicadores que alertam sobre combustível, temperatura e possíveis falhas. O motorista responsável observa os sinais e não cobre a luz de alerta. Da mesma forma, a pessoa deveria aprender a perceber quando seus pensamentos começam a seguir continuamente para o lado destrutivo.',
      centralIdea: 'O primeiro passo para modificar um pensamento não é expulsá-lo. É percebê-lo.',
      caution: 'A dieta mental não deve ser interpretada como obrigação de eliminar qualquer emoção difícil. Tristeza, medo, raiva e preocupação podem carregar informações importantes. O objetivo é observar se elas conduzem a diagnóstico, preparação, decisão e ação — ou apenas a repetição improdutiva.'
    },
    {
      num: 72,
      title: 'PREOCUPAÇÃO, MEDO E FALTA DE CONFIANÇA',
      text: 'O autor procura identificar algumas fontes dos pensamentos negativos. Ele aponta principalmente: preocupação, medo, falta de confiança, antecipação de problemas e sentimento de incapacidade.\n\nA preocupação é tratada como sinal de que a pessoa perdeu confiança na própria capacidade de enfrentar uma situação. O problema não é reconhecer que existe risco. O problema é imaginar repetidamente o pior cenário sem produzir uma resposta útil.\n\nO ciclo funciona assim: 1. A pessoa percebe uma ameaça → 2. Imagina consequências negativas → 3. Repete internamente essas imagens → 4. O corpo responde com tensão → 5. A tensão confirma que o risco é ainda maior → 6. A pessoa se sente menos capaz → 7. Adia ou abandona a ação → 8. O adiamento aumenta a preocupação. Assim, a preocupação se alimenta de si mesma.',
      centralIdea: 'Pensar num problema é útil quando produz plano. Pensar repetidamente no mesmo problema sem produzir ação pode transformar-se em paralisia.',
      caution: 'Não reduzir quadros de ansiedade a simples falta de disciplina mental. Preocupação intensa, persistente e incapacitante pode exigir apoio profissional.'
    },
    {
      num: 73,
      title: 'O MEDIDOR DE PENSAMENTOS',
      text: 'Sweetland transforma a metáfora do painel numa ferramenta prática. O leitor deve imaginar um instrumento com um ponteiro. Quando pensamentos destrutivos são aceitos e alimentados, o ponteiro caminha para o lado negativo. Quando a pessoa recupera uma direção mais construtiva, o ponteiro retorna ao outro lado.\n\nEsse "medidor de pensamentos" funciona como lembrete de autoconsciência com a pergunta: "Para qual lado meu pensamento está caminhando agora?".\n\nQuando o ponteiro estiver no negativo, não basta dizer: "Não posso pensar nisso." Sweetland quer que a pessoa redirecione a mente através de perguntas: Que parte dessa situação está sob meu controle? Qual fato real estou ignorando? Qual risco precisa de preparação? Qual é a próxima ação? Que interpretação mais equilibrada é possível? Estou descrevendo o problema ou atacando minha identidade?\n\nExemplo: Pensamento automático ("Tudo vai dar errado") → Redirecionamento ("Que parte pode dar errado e como posso me preparar?").',
      centralIdea: 'Redirecionar não é negar. É transformar pensamento em resposta.'
    },
    {
      num: 74,
      title: 'POR QUE AS PESSOAS SABEM E NÃO FAZEM?',
      text: 'Joel Jota apresenta uma pergunta direta: Por que alguém sabe exatamente o que precisa fazer e, mesmo assim, continua sem fazer? Ele propõe quatro causas:\n\n1. IGNORÂNCIA: A pessoa não sabe o que precisa fazer, ou não percebe claramente o problema, a causa, a consequência, o método ou o próximo passo. Falta conhecimento ou consciência.\n2. ARROGÂNCIA: A pessoa acredita que já sabe o suficiente. Por isso rejeita ajuda, orientação, feedback, estudo, correção ou comparação honesta com resultados melhores.\n3. EGOÍSMO: A pessoa considera apenas o próprio conforto. Ela não percebe ou não valoriza que sua omissão afeta família, equipe, parceiros ou clientes.\n4. IRRESPONSABILIDADE: Apresentada como a pior das quatro. A pessoa sabe o que precisa fazer, entende a consequência e possui condições mínimas, mas não assume a execução.',
      centralIdea: 'Antes de buscar mais conhecimento, a pessoa precisa descobrir se o problema realmente é falta de conhecimento ou ausência de responsabilidade.',
      caution: 'Não utilizar as quatro categorias como condenação moral simplista. Depressão, TDAH, ansiedade, exaustão, medo, falta de recursos ou ambiente também interferem na execução.'
    },
    {
      num: 75,
      title: 'EFEITO DUNNING-KRUGER',
      text: 'O livro relaciona parte desse fenômeno ao efeito Dunning-Kruger, apresentado como a tendência que faz pessoas com baixa habilidade acreditarem que são excelentes no que fazem.\n\nSegundo o texto, três comportamentos podem surgir: 1. Acreditar que não precisa aprender; 2. Acreditar que é melhor que seus pares; 3. Ter dificuldade em reconhecer quando outra pessoa evoluiu e ela não.\n\nO problema não é apenas não saber. O problema mais perigoso é não saber e acreditar que já sabe. Quando essa avaliação distorcida se instala, qualquer correção é interpretada como inveja, perseguição, desrespeito, ataque ou tentativa de diminuí-la. Em vez de utilizar o feedback para crescer, ela usa sua confiança exagerada como proteção contra a realidade.',
      centralIdea: 'Competência precisa ser comparada com evidência, resultado, critério, feedback e desempenho observável — não apenas com sensação interna.',
      caution: 'O conceito aparece no livro de forma resumida e popular. Não diagnosticar o usuário nem terceiros. A aplicação correta é a autoavaliação.'
    },
    {
      num: 76,
      title: 'O OUTRO EXTREMO: SÍNDROME DO IMPOSTOR',
      text: 'Depois de apresentar quem superestima a própria habilidade, o texto mostra o movimento contrário: pessoas capacitadas que acham que sabem pouco, desvalorizam conquistas, consideram o sucesso sorte ou sentem que serão "descobertas".\n\nO livro aproxima esse padrão da síndrome do impostor. A pessoa raramente se sente satisfeita com o que realiza porque o resultado nunca parece suficiente. Ela atribui suas conquistas à sorte, ajuda externa ou facilidade da tarefa, enquanto atribui seus erros à própria incapacidade.\n\nO texto conecta a síndrome do impostor ao perfeccionismo: a pessoa tenta compensar sua insegurança buscando controle absoluto, ausência de erros, aprovação de todos e desempenho máximo constante.',
      centralIdea: 'Tanto a superestimação quanto a subestimação distorcem a percepção da capacidade.',
      caution: 'Nem toda insegurança significa síndrome do impostor. O app não deve diagnosticar, mas ajudar a comparar percepção e evidência.'
    },
    {
      num: 77,
      title: 'PERFEIÇÃO E PERFECCIONISMO',
      text: 'O livro distingue perfeição de perfeccionismo.\n\nPERFEIÇÃO: Descrita como um estado concluído, terminado, sem falhas e sem possibilidade de melhoria — condição que não pertence aos seres humanos.\n\nPERFECCIONISMO: Não é necessariamente ruim quando significa fazer o melhor possível com os recursos existentes dentro do prazo estipulado. O problema ocorre quando a pessoa adia o projeto porque ele ainda não parece perfeito.\n\nNesse momento, o perfeccionismo passa a significar adiamento, medo, paralisia, excesso de revisão, incapacidade de entregar e fuga da exposição. Frases como "Ainda não está bom" ou "Só falta mais um ajuste" escondem medo de crítica, julgamento ou fracasso.',
      centralIdea: 'Excelência entrega, recebe feedback e melhora. Perfeccionismo paralisante espera uma segurança que nunca chega.'
    },
    {
      num: 78,
      title: 'PADRÕES PERFECCIONISTAS RÍGIDOS',
      text: 'O livro apresenta padrões mentais rígidos que precisam ser observados:\n1. "Eu não posso falhar em nenhuma tarefa do meu dia."\n2. "Eu não posso cometer nenhum erro."\n3. "Eu tenho que parecer forte e no controle o tempo todo."\n4. "Eu farei tudo que for necessário para obter aprovação."\n5. "Eu não devo desapontar ninguém."\n6. "Atingir o melhor resultado em todas as tarefas é a coisa mais importante."\n\nEsses pensamentos utilizam exigências absolutas (sempre, nunca, tudo, nada, preciso, não posso). Uma preferência saudável ("Quero diminuir meus erros") torna-se uma lei impossível ("Não posso cometer nenhum erro"), gerando medo, rigidez, vergonha e paralisia. Qualquer falha passa a parecer prova de incapacidade pessoal.',
      centralIdea: 'O problema não é desejar qualidade. É transformar qualidade numa exigência impossível para o próprio valor pessoal.'
    },
    {
      num: 79,
      title: 'ALTOS PADRÕES DE EXCELÊNCIA',
      text: 'O livro propõe substituir os padrões perfeccionistas por altos padrões. As novas formulações preservam ambição, responsabilidade, disciplina, esforço e compromisso com a melhoria, mas retiram condenação, rigidez, dependência de aprovação e perfeição impossível.\n\nSubstituições do texto:\n• "Não posso cometer erros" → "Vou diminuir meus erros e aprender com cada um deles."\n• "Tenho que parecer forte o tempo todo" → "Demonstrar emoções adequadamente pode fortalecer meus relacionamentos."\n• "Não devo desapontar ninguém" → "Tratarei todos com respeito, mas não poderei agradar a todos ao mesmo tempo."\n• "Entregar o melhor resultado em tudo" → "Colocarei meu esforço máximo em cada tarefa. Melhoria contínua é o mais importante."',
      centralIdea: 'Alto padrão não reduz exigência; substitui uma exigência impossível por responsabilidade prática.'
    },
    {
      num: 80,
      title: 'O DESEJO COMO FORÇA DA AÇÃO',
      text: 'O livro inicia o Padrão Habitual n.º 5 (Claude Bristol), afirmando que foi o desejo que trouxe o progresso ao mundo. O autor diferencia vontade passageira ("Seria bom ter isso") de desejo definido ("Quero isso, sei por que quero e estou disposto a agir").\n\nBristol propõe o exercício dos cartões: 1. Identificar o que mais deseja; 2. Reduzir esse desejo a uma palavra ou pequena expressão; 3. Escrever em vários cartões; 4. Colocá-los em locais visíveis (carteira, espelho, mesa, cabeceira); 5. Olhar frequentemente para eles, concentrando-se antes de dormir e ao acordar.\n\nOs cartões funcionam como gatilhos para manter o desejo visível, ativo e lembrado. Ideias relacionadas ao objetivo devem ser anotadas imediatamente no caderno.',
      centralIdea: 'Desejo sem definição é fantasia. Desejo ligado a clareza, repetição e ação começa a funcionar como direção.',
      caution: 'Desejo intenso não garante resultado sozinho. Ele aumenta foco, atenção e esforço, mas resultados também dependem de competência, recursos e execução.'
    }
  ];

  return (
    <div className="bg-slate-900 text-slate-100 rounded-3xl p-4 sm:p-6 border border-slate-800 shadow-xl space-y-6">
      {/* HEADER DO CONTEÚDO */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
          <BookOpen className="w-4 h-4" />
          <span>ESTUDO GUIADO • PÁGINAS 71 A 80</span>
        </div>
        <h3 className="text-lg sm:text-xl font-black text-white">
          Dieta mental, autoavaliação, perfeccionismo e desejo definido
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 italic mt-1 font-medium bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/60">
          “Vigiar o pensamento evita a autossabotagem, aceitar o erro permite a execução e definir o desejo transforma vontade em direção.”
        </p>
      </div>

      {/* TABS DE NAVEGAÇÃO */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
        <button
          onClick={() => setActiveTab('visao_geral')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'visao_geral'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Compass className="w-3.5 h-3.5" /> 1. Visão Geral
        </button>

        <button
          onClick={() => setActiveTab('resumo_paginas')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'resumo_paginas'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Layers className="w-3.5 h-3.5" /> 2. Páginas 71-80
        </button>

        <button
          onClick={() => setActiveTab('mapa_dieta_mental')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'mapa_dieta_mental'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Gauge className="w-3.5 h-3.5" /> 3. Medidor Mental
        </button>

        <button
          onClick={() => setActiveTab('quatro_causas')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'quatro_causas'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" /> 4. As 4 Causas
        </button>

        <button
          onClick={() => setActiveTab('perfeccionismo_altos_padroes')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'perfeccionismo_altos_padroes'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <Scale className="w-3.5 h-3.5" /> 5. Altos Padrões
        </button>

        <button
          onClick={() => setActiveTab('cartoes_desejo')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'cartoes_desejo'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" /> 6. Cartões de Desejo
        </button>

        <button
          onClick={() => setActiveTab('fidelidade_cuidados')}
          className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
            activeTab === 'fidelidade_cuidados'
              ? 'bg-amber-500 text-slate-950 font-black shadow-md'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" /> 7. Cuidados
        </button>
      </div>

      {/* CONTEÚDO DAS TABS */}
      {/* TAB 1: VISÃO GERAL */}
      {activeTab === 'visao_geral' && (
        <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed animate-in fade-in duration-200">
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-3">
            <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> INTRODUÇÃO DAS PÁGINAS 71 A 80
            </h4>
            <p>
              As páginas 71 a 80 continuam o Texto n.º 3, “Imagens são padrões”, e mostram como pensamentos repetidos podem construir estados e comportamentos habituais.
            </p>
            <p>
              Sweetland propõe uma <strong>dieta mental</strong>: assim como uma pessoa observa aquilo que consome fisicamente, ela deveria observar o tipo de pensamento que aceita, repete e fortalece. O autor utiliza a imagem do painel do automóvel com um <strong>“medidor de pensamentos”</strong> para alertar quando a mente estiver caminhando continuamente para o lado negativo.
            </p>
            <p>
              Em seguida, Joel Jota faz a pergunta provocativa: <em>“Por que as pessoas sabem o que têm que fazer e mesmo assim não fazem?”</em> Ele apresenta quatro causas principais: <strong>ignorância, arrogância, egoísmo e irresponsabilidade</strong>.
            </p>
            <p>
              O texto relaciona esse fenômeno ao <strong>efeito Dunning-Kruger</strong> e ao seu extremo oposto, a <strong>síndrome do impostor</strong>, conduzindo à distinção entre perfeição (estado inacessível e encerrado) e perfeccionismo (prejudicial quando gera adiamento e paralisia). O bloco propõe substituir padrões perfeccionistas por <strong>altos padrões humanos</strong> de melhoria contínua e introduz o Padrão Habitual n.º 5 sobre o <strong>desejo definido e os cartões visíveis</strong> de Claude Bristol.
            </p>
          </div>

          {/* SÍNTESE DA CONSTRUÇÃO LÓGICA */}
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-2">
            <h5 className="text-xs font-black uppercase text-slate-400 tracking-wider">
              Sequência Lógica do Dia 7:
            </h5>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-300">
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">1</span>
                Pensamentos precisam ser observados (Dieta Mental).
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">2</span>
                Preocupação sem ação gera paralisia.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">3</span>
                Medidor mental aponta a direção do pensamento.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">4</span>
                Saber não garante fazer (As 4 Causas).
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">5</span>
                Irresponsabilidade é a pior causa quando há condição de agir.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">6</span>
                Dunning-Kruger vs. Síndrome do Impostor.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">7</span>
                Perfeccionismo paralisante adia a entrega.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 font-bold flex items-center justify-center shrink-0">8</span>
                Altos Padrões aceitam o erro e aprendem.
              </li>
              <li className="bg-slate-800/60 p-2.5 rounded-xl border border-slate-700/50 flex items-center gap-2 col-span-1 sm:col-span-2">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center shrink-0">9</span>
                Desejo definido + Cartões visíveis criam direção contínua para a ação.
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* TAB 2: RESUMO POR PÁGINA */}
      {activeTab === 'resumo_paginas' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <p className="text-xs text-slate-400 mb-2">
            Clique em cada página para ver o detalhamento profundo:
          </p>
          {pagesData.map(p => {
            const isExpanded = expandedPage === p.num;
            return (
              <div
                key={p.num}
                className="bg-slate-800/70 border border-slate-700/80 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedPage(isExpanded ? null : p.num)}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2.5 py-1 rounded-xl text-xs font-black shrink-0">
                      Pág. {p.num}
                    </span>
                    <h5 className="text-xs sm:text-sm font-extrabold text-white">
                      {p.title}
                    </h5>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-4 bg-slate-900/90 border-t border-slate-800 space-y-3 text-xs sm:text-sm text-slate-300">
                    <p className="whitespace-pre-line leading-relaxed">{p.text}</p>

                    <div className="bg-amber-950/40 p-3 rounded-xl border border-amber-500/30 text-amber-200 text-xs font-medium">
                      <strong>Ideia Central:</strong> {p.centralIdea}
                    </div>

                    {p.caution && (
                      <div className="bg-rose-950/30 p-3 rounded-xl border border-rose-500/30 text-rose-200 text-xs font-medium">
                        <strong>Cuidado Crítico:</strong> {p.caution}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: MEDIDOR MENTAL */}
      {activeTab === 'mapa_dieta_mental' && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-slate-300">
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-3">
            <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
              <Gauge className="w-4 h-4" /> MAPA DA DIETA MENTAL & MEDIDOR DE PENSAMENTOS
            </h4>
            <p>
              Sweetland propõe que a mente é como o painel de um carro. O medidor de pensamentos serve para identificar instantaneamente para qual lado o ponteiro está apontando e efetuar o redirecionamento prático.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-rose-950/30 border border-rose-800/50 p-4 rounded-2xl space-y-2">
              <span className="text-xs font-black uppercase text-rose-400 tracking-wider block">
                Ponteiro no Lado Negativo (Paralisante)
              </span>
              <ul className="space-y-1.5 text-xs text-rose-200">
                <li>• Preocupação constante sem ação</li>
                <li>• Imaginar repetidamente o pior cenário</li>
                <li>• Atacar a própria identidade ("Sou um fracasso")</li>
                <li>• Exigência de perfeição absoluta antes de tentar</li>
              </ul>
            </div>

            <div className="bg-emerald-950/30 border border-emerald-800/50 p-4 rounded-2xl space-y-2">
              <span className="text-xs font-black uppercase text-emerald-400 tracking-wider block">
                Ponteiro no Lado Construtivo (Ação / Resposta)
              </span>
              <ul className="space-y-1.5 text-xs text-emerald-200">
                <li>• Qual parte da situação está sob meu controle?</li>
                <li>• Qual risco real precisa de preparação?</li>
                <li>• Qual é a próxima ação mínima responsável?</li>
                <li>• Entregar com qualidade suficiente e melhorar depois.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AS 4 CAUSAS */}
      {activeTab === 'quatro_causas' && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-slate-300">
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2">
            <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> DIAGNÓSTICO: "POR QUE SEI E NÃO FAÇO?"
            </h4>
            <p>
              Joel Jota sintetiza quatro motivos principais para a omissão na execução de algo já conhecido:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700 space-y-1">
              <span className="text-xs font-black text-amber-400 uppercase">1. Ignorância</span>
              <p className="text-xs text-slate-300">Falta saber o método, a causa ou o próximo passo. Falta conhecimento claro.</p>
            </div>
            <div className="bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700 space-y-1">
              <span className="text-xs font-black text-amber-400 uppercase">2. Arrogância</span>
              <p className="text-xs text-slate-300">Acredita que já sabe o suficiente e rejeita ajuda, feedback ou estudo.</p>
            </div>
            <div className="bg-slate-800/60 p-3.5 rounded-2xl border border-slate-700 space-y-1">
              <span className="text-xs font-black text-amber-400 uppercase">3. Egoísmo</span>
              <p className="text-xs text-slate-300">Prioriza apenas o próprio conforto imediato, ignorando o impacto sobre terceiros.</p>
            </div>
            <div className="bg-rose-950/40 p-3.5 rounded-2xl border border-rose-800/60 space-y-1">
              <span className="text-xs font-black text-rose-400 uppercase">4. Irresponsabilidade (A Pior)</span>
              <p className="text-xs text-rose-200">Sabe o que fazer, entende a consequência, tem condição mínima e mesmo assim adia.</p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: ALTOS PADRÕES */}
      {activeTab === 'perfeccionismo_altos_padroes' && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-slate-300">
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2">
            <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
              <Scale className="w-4 h-4" /> PADRÃO PERFECCIONISTA RÍGIDO VS. ALTO PADRÃO
            </h4>
            <p>
              O livro propõe trocar a exigência impossível de ausência de erros por uma exigência elevada, porém humana:
            </p>
          </div>

          <div className="space-y-2">
            <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-rose-400 block">Regra Perfeccionista Rígida</span>
                <p className="text-xs font-bold text-slate-200">"Não posso cometer nenhum erro."</p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-700 pt-2 md:pt-0 md:pl-3">
                <span className="text-[10px] font-black uppercase text-emerald-400 block">Alto Padrão Humano</span>
                <p className="text-xs font-bold text-slate-200">"Vou diminuir erros, aprender com cada um e corrigir rapidamente."</p>
              </div>
            </div>

            <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-rose-400 block">Regra Perfeccionista Rígida</span>
                <p className="text-xs font-bold text-slate-200">"Tenho que parecer forte e no controle o tempo todo."</p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-700 pt-2 md:pt-0 md:pl-3">
                <span className="text-[10px] font-black uppercase text-emerald-400 block">Alto Padrão Humano</span>
                <p className="text-xs font-bold text-slate-200">"Demonstrar emoções adequadamente fortalece meus relacionamentos."</p>
              </div>
            </div>

            <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-rose-400 block">Regra Perfeccionista Rígida</span>
                <p className="text-xs font-bold text-slate-200">"Não posso desapontar ninguém."</p>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-slate-700 pt-2 md:pt-0 md:pl-3">
                <span className="text-[10px] font-black uppercase text-emerald-400 block">Alto Padrão Humano</span>
                <p className="text-xs font-bold text-slate-200">"Agirei com respeito, mas não conseguirei agradar a todos ao mesmo tempo."</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CARTÕES DE DESEJO */}
      {activeTab === 'cartoes_desejo' && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-slate-300">
          <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2">
            <h4 className="text-sm font-black text-amber-400 flex items-center gap-2">
              <CreditCard className="w-4 h-4" /> EXERCÍCIO DOS CARTÕES DE DESEJO ("DESEJO VISÍVEL")
            </h4>
            <p>
              Claude Bristol ensina que o desejo definido orienta o progresso. A técnica dos cartões exige:
            </p>
            <ol className="list-decimal list-inside space-y-1 text-xs text-slate-300 pt-1">
              <li>Identificar o que mais deseja e reduzir a uma expressão curta.</li>
              <li>Escrever a expressão em cartões físicos.</li>
              <li>Posicionar os cartões em locais visíveis (carteira, espelho, mesa, cabeceira).</li>
              <li>Olhar para os cartões ao acordar e antes de dormir.</li>
              <li>Ao ver o cartão, recuperar imediatamente a decisão e a ação associada.</li>
            </ol>
          </div>
        </div>
      )}

      {/* TAB 7: CUIDADOS CRÍTICOS */}
      {activeTab === 'fidelidade_cuidados' && (
        <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-slate-300">
          <div className="bg-rose-950/30 p-4 rounded-2xl border border-rose-800/50 space-y-2">
            <h4 className="text-sm font-black text-rose-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> CUIDADOS CRÍTICOS DE INTERPRETAÇÃO
            </h4>
            <ul className="space-y-2 text-xs text-rose-200">
              <li>• Não diagnosticar o usuário com Dunning-Kruger ou Síndrome do Impostor. São conceitos de autoavaliação.</li>
              <li>• Não tratar ansiedade ou medo como simples falta de disciplina mental.</li>
              <li>• Não usar as quatro causas para condenação moral simplista.</li>
              <li>• "Feito é melhor que perfeito" não justifica trabalho desleixado ou irresponsável; exige-se um critério mínimo de qualidade responsável.</li>
              <li>• Cartões visíveis não geram milagres sozinhos; são gatilhos para ação, competência e disciplina.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};
