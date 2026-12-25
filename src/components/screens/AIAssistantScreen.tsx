import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  Copy,
  Check,
  Sparkles,
  AlertCircle,
  Cpu,
  User,
  RefreshCw,
  RotateCcw,
  Download,
  X,
  CheckCircle2
} from 'lucide-react';
import { AIProviderType, AIMessage, StoredAIMessage } from '../../types/ai';
import { aiService } from '../../services/aiService';

const STORAGE_KEY = 'alta-performance-ai-history';

const loadMessagesFromStorage = (): AIMessage[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: StoredAIMessage[] = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(-50).map((item) => ({
          id: item.id || `msg_${Math.random()}`,
          sender: item.role === 'user' ? 'user' : 'assistant',
          content: item.content || '',
          timestamp: item.createdAt
            ? new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          providerUsed: item.provider,
          modelName: item.model,
          createdAt: item.createdAt
        }));
      }
    }
  } catch (err) {
    console.error('Erro ao carregar histórico do localStorage:', err);
  }

  const initialIso = new Date().toISOString();
  return [
    {
      id: `welcome_${Date.now()}`,
      sender: 'assistant',
      content: 'Olá! Sou o seu tutor de estudos. Vamos aprofundar a leitura, praticar a memória ou treinar a comunicação?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      providerUsed: 'auto',
      modelName: 'Assistente Inicial',
      createdAt: initialIso
    }
  ];
};

export const AIAssistantScreen: React.FC = () => {
  const [provider, setProvider] = useState<AIProviderType>('auto');
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState<AIMessage[]>(loadMessagesFromStorage);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Salvar automaticamente cada alteração do histórico no localStorage (máximo 50 mensagens)
  useEffect(() => {
    if (messages && messages.length > 0) {
      try {
        const recentMessages = messages.slice(-50);
        const storedData: StoredAIMessage[] = recentMessages.map((m) => ({
          id: m.id,
          role: m.sender === 'user' ? 'user' : 'assistant',
          content: m.content,
          provider: m.providerUsed,
          model: m.modelName,
          createdAt: m.createdAt || new Date().toISOString()
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(storedData));
      } catch (err) {
        console.error('Erro ao salvar histórico no localStorage:', err);
      }
    }
  }, [messages]);

  // Auto-dismiss do aviso discreto após 3 segundos
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const trimmed = inputMessage.trim();
    if (!trimmed) {
      setErrorMessage('Por favor, digite uma mensagem antes de enviar.');
      return;
    }

    setErrorMessage(null);

    const nowIso = new Date().toISOString();
    const userMessage: AIMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      createdAt: nowIso
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Envia ao backend somente as 10 mensagens mais recentes
      const historyPayload = messages
        .filter((m) => !m.isError)
        .slice(-10)
        .map((m) => ({
          sender: m.sender,
          content: m.content
        }));

      const response = await aiService.sendMessage(provider, trimmed, historyPayload);

      const assistantMessage: AIMessage = {
        id: `assistant_${Date.now()}`,
        sender: 'assistant',
        content: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        providerUsed: response.providerUsed,
        modelName: response.modelName,
        createdAt: new Date().toISOString()
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Erro ao chamar o serviço de IA:', err);
      const errText = err?.message || 'Ocorreu um erro ao processar sua requisição.';
      setErrorMessage(errText);

      const errorAssistantMsg: AIMessage = {
        id: `err_${Date.now()}`,
        sender: 'assistant',
        content: `Falha ao obter resposta: ${errText}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
        createdAt: new Date().toISOString()
      };

      setMessages((prev) => [...prev, errorAssistantMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedId(id);
        setTimeout(() => {
          setCopiedId(null);
        }, 2000);
      })
      .catch((err) => {
        console.error('Falha ao copiar texto:', err);
      });
  };

  const handleConfirmNewConversation = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      console.error('Erro ao remover histórico do localStorage:', err);
    }

    const nowIso = new Date().toISOString();
    const freshWelcomeMsg: AIMessage = {
      id: `welcome_${Date.now()}`,
      sender: 'assistant',
      content: 'Nova conversa iniciada. Como posso ajudar com seus estudos, tarefas ou planos hoje?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      providerUsed: provider,
      modelName: 'Assistente Inicial',
      createdAt: nowIso
    };

    setMessages([freshWelcomeMsg]);
    setErrorMessage(null);
    setShowConfirmModal(false);
    setToastMessage({ type: 'success', text: 'Nova conversa iniciada. Histórico local limpo.' });
  };

  const handleExportConversation = () => {
    if (!messages || messages.length === 0) {
      setToastMessage({ type: 'error', text: 'Não há mensagens para exportar.' });
      return;
    }

    const exportDate = new Date().toLocaleString('pt-BR');
    let contentText = `==================================================\n`;
    contentText += `HISTÓRICO DE CONVERSA - ASSISTENTE IA (ALTA PERFORMANCE)\n`;
    contentText += `Data da Exportação: ${exportDate}\n`;
    contentText += `Total de Mensagens: ${messages.length}\n`;
    contentText += `==================================================\n\n`;

    messages.forEach((msg) => {
      const isUser = msg.sender === 'user';
      const msgDate = msg.createdAt
        ? new Date(msg.createdAt).toLocaleString('pt-BR')
        : msg.timestamp;

      if (isUser) {
        contentText += `[${msgDate}] USUÁRIO:\n${msg.content}\n\n`;
      } else {
        const providerLabel = msg.providerUsed
          ? msg.providerUsed.toUpperCase()
          : 'IA';
        const modelLabel = msg.modelName ? ` (${msg.modelName})` : '';
        contentText += `[${msgDate}] ASSISTENTE [Provedor: ${providerLabel}${modelLabel}]:\n${msg.content}\n\n`;
      }
      contentText += `--------------------------------------------------\n\n`;
    });

    const blob = new Blob([contentText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `historico-assistente-ia-${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setToastMessage({ type: 'success', text: 'Conversa exportada com sucesso em arquivo .txt!' });
  };

  const handleSuggestionClick = (suggestionText: string) => {
    setInputMessage(suggestionText);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8.5rem)] max-w-5xl mx-auto space-y-4 relative">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
              Assistente IA
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Apoio inteligente para estudos e tomada de decisão
            </p>
          </div>
        </div>

        {/* CONTROLS (PROVIDER SELECTOR, EXPORT & NEW CHAT) */}
        <div className="flex items-center gap-2 self-end sm:self-auto flex-wrap">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200 dark:border-slate-700/60 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 ml-1" />
            <button
              type="button"
              onClick={() => setProvider('openai')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                provider === 'openai'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              GPT
            </button>
            <button
              type="button"
              onClick={() => setProvider('gemini')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                provider === 'gemini'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs font-bold'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Gemini
            </button>
            <button
              type="button"
              onClick={() => setProvider('auto')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                provider === 'auto'
                  ? 'bg-orange-500 text-white font-bold shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Auto
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportConversation}
            title="Exportar conversa (.txt)"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold transition-colors cursor-pointer border border-slate-200 dark:border-slate-700/60"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Exportar</span>
          </button>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            title="Nova conversa (Limpar histórico)"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-500/10 hover:bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-semibold transition-colors cursor-pointer border border-orange-500/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Nova conversa</span>
          </button>
        </div>
      </div>

      {/* DISCRETE TOAST BANNER */}
      {toastMessage && (
        <div
          className={`p-3 rounded-xl border flex items-center justify-between text-xs font-medium shrink-0 transition-all ${
            toastMessage.type === 'success'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900/60 text-red-800 dark:text-red-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="font-bold opacity-70 hover:opacity-100 cursor-pointer ml-2"
          >
            ✕
          </button>
        </div>
      )}

      {/* ERROR BANNER */}
      {errorMessage && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-xl p-3 flex items-center justify-between text-xs text-red-700 dark:text-red-400 shrink-0">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            onClick={() => setErrorMessage(null)}
            className="text-red-500 hover:text-red-800 dark:hover:text-red-300 font-bold ml-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* CHAT MESSAGES CONTAINER */}
      <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 overflow-y-auto space-y-4 shadow-xs">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-orange-400 flex items-center justify-center shrink-0 shadow-xs border border-slate-800 dark:border-slate-700">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                {/* MESSAGE METADATA (Model Name & Timestamp) */}
                <div className={`flex items-center gap-2 text-[11px] text-slate-400 dark:text-slate-500 ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <span>{isUser ? 'Você' : (msg.modelName || 'Assistente IA')}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* MESSAGE BUBBLE */}
                <div
                  className={`p-3.5 sm:p-4 rounded-2xl text-sm leading-relaxed relative group ${
                    isUser
                      ? 'bg-slate-900 dark:bg-slate-800 text-white rounded-tr-xs'
                      : msg.isError
                      ? 'bg-red-50 dark:bg-red-950/30 text-red-800 dark:text-red-300 border border-red-200 dark:border-red-900/50 rounded-tl-xs'
                      : 'bg-slate-100 dark:bg-slate-800/60 text-slate-900 dark:text-slate-100 border border-slate-200/60 dark:border-slate-700/50 rounded-tl-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">{msg.content}</div>

                  {/* MODEL TAG & COPY BUTTON FOR ASSISTANT RESPONSES */}
                  {!isUser && !msg.isError && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between text-[11px] gap-2">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-500 dark:text-slate-400 bg-slate-200/60 dark:bg-slate-700/60 px-2 py-0.5 rounded-md">
                        <Sparkles className="w-3 h-3 text-orange-500" />
                        {msg.modelName || (msg.providerUsed === 'openai' ? 'GPT-4o' : 'Gemini 3.6 Flash')}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleCopyText(msg.id, msg.content)}
                        className="flex items-center gap-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors font-medium cursor-pointer"
                        title="Copiar resposta"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* LOADING INDICATOR */}
        {isLoading && (
          <div className="flex gap-3 justify-start items-center">
            <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-slate-800 text-orange-400 flex items-center justify-center shrink-0 shadow-xs border border-slate-800 dark:border-slate-700">
              <Bot className="w-4 h-4 animate-bounce" />
            </div>
            <div className="bg-slate-100 dark:bg-slate-800/60 p-3.5 rounded-2xl rounded-tl-xs border border-slate-200/60 dark:border-slate-700/50 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-orange-500" />
              <span>
                {provider === 'openai'
                  ? 'GPT está respondendo...'
                  : provider === 'gemini'
                  ? 'Gemini está respondendo...'
                  : 'Pensando na resposta...'}
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* SUGGESTION CHIPS (Show when history is short) */}
      {messages.length <= 2 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 text-xs">
          <span className="text-slate-400 font-medium shrink-0">Sugestões:</span>
          <button
            onClick={() => handleSuggestionClick('Como estruturar um plano de estudos eficiente?')}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 shrink-0 transition-colors cursor-pointer"
          >
            Plano de estudos
          </button>
          <button
            onClick={() => handleSuggestionClick('Resuma as melhores práticas de comunicação clara.')}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 shrink-0 transition-colors cursor-pointer"
          >
            Comunicação Clara
          </button>
          <button
            onClick={() => handleSuggestionClick('Como manter consistência nos meus hábitos diários?')}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 shrink-0 transition-colors cursor-pointer"
          >
            Hábitos Diários
          </button>
        </div>
      )}

      {/* MESSAGE INPUT FORM */}
      <form onSubmit={handleSendMessage} className="bg-white dark:bg-slate-900 p-2.5 sm:p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Digite sua mensagem para o Assistente IA..."
          disabled={isLoading}
          className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden disabled:opacity-50"
        />

        <button
          type="submit"
          disabled={isLoading || !inputMessage.trim()}
          className="px-4 py-2.5 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 shadow-xs disabled:cursor-not-allowed cursor-pointer shrink-0"
        >
          <span>Enviar</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* MODAL DE CONFIRMAÇÃO PARA NOVA CONVERSA */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-xl space-y-4">
            <div className="flex items-center gap-3 text-orange-600 dark:text-orange-400">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Iniciar nova conversa?
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Esta ação limpará o histórico atual de mensagens do Assistente IA salvo neste dispositivo.
              A memória de contexto do projeto e outras configurações do aplicativo continuarão intactas.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmNewConversation}
                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
              >
                Confirmar e Limpar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

