export type AIProviderType = 'openai' | 'gemini' | 'auto';

export interface AIMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  providerUsed?: AIProviderType;
  modelName?: string;
  isError?: boolean;
  createdAt?: string;
}

export interface StoredAIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  provider?: AIProviderType;
  model?: string;
  createdAt: string;
}

export interface AIServiceResponse {
  text: string;
  providerUsed: AIProviderType;
  modelName: string;
}

export interface AIHistoryMessage {
  sender: 'user' | 'assistant';
  content: string;
}

export interface AIProvider {
  sendMessage(
    provider: AIProviderType,
    message: string,
    history?: AIHistoryMessage[]
  ): Promise<AIServiceResponse>;
}
