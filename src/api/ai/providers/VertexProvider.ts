// src/api/ai/providers/VertexProvider.ts
import type { AIProvider, AIResponse, MessageContext } from '../types.ts';

export class VertexProvider implements AIProvider {
  private endpoint: string;

  constructor() {
    // Idealmente esto viene de tus variables de entorno
    this.endpoint = import.meta.env.VITE_API_URL || 'http://localhost:5001/quebot/us-central1/api/chat';
  }

  async sendMessage(prompt: string, context?: MessageContext[], systemInstruction?: string): Promise<AIResponse> {
    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Aquí iría el token de autenticación del usuario si es necesario
        },
        body: JSON.stringify({ prompt, context, system_instruction: systemInstruction })
      });

      if (!response.ok) {
        throw new Error(`Error en Vertex API: ${response.statusText}`);
      }

      const data = await response.json();
      
      // Asumimos que tu backend ya devuelve el formato AIResponse
      return data as AIResponse;

    } catch (error) {
      console.error("Fallo al conectar con Vertex:", error);
      throw error;
    }
  }
}