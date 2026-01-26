// src/api/ai/types.ts

// Estructura de mensajes en el contexto de la conversación
export interface MessageContext {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: number;
}

// 1. Estructura de la respuesta A2UI (Lo que la IA nos debe devolver siempre)
export interface AIResponse {
  text: string;           // El mensaje "hablado"
  type: 'text' | 'product_list' | 'chart' | 'verification_request'; // El tipo de widget a renderizar
  data?: unknown;         // Los datos crudos para el widget (JSON) - usar unknown para type safety
  metadata?: {            // Tokens, modelo usado, latencia
    model: string;
    tokens_used: number;
  };
}

// 2. El Contrato (Interface)
// Cualquier proveedor de IA (Gemini, OpenAI, Mock) DEBE cumplir estas reglas.
export interface AIProvider {
  sendMessage(
    prompt: string, 
    context?: MessageContext[], 
    systemInstruction?: string
  ): Promise<AIResponse>;
}