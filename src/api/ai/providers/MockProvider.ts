// src/api/ai/providers/MockProvider.ts
import type { AIProvider, AIResponse, MessageContext } from '../types.ts';

// Datos mock para productos
interface MockProduct {
  id: number;
  name: string;
  price: number;
}

export class MockProvider implements AIProvider {
  
  async sendMessage(prompt: string, _context?: MessageContext[], _systemInstruction?: string): Promise<AIResponse> {
    // Los parámetros _context y _systemInstruction son ignorados intencionalmente en el mock
    console.log(`[MOCK AI] Recibido: ${prompt}`);

    // Simulamos un retraso de red (latencia realista)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Lógica tonta para pruebas
    if (prompt.toLowerCase().includes('zapatillas')) {
      const products: MockProduct[] = [
        { id: 1, name: "Nike Air Mock", price: 99990 },
        { id: 2, name: "Adidas Fake Boost", price: 85000 }
      ];

      return {
        text: "Aquí tienes algunas zapatillas que encontré.",
        type: 'product_list',
        data: products,
        metadata: { model: 'mock-v1', tokens_used: 0 }
      };
    }

    // Respuesta por defecto
    return {
      text: `Soy una IA simulada. Dijiste: "${prompt}". (Configura el proveedor real para inteligencia real).`,
      type: 'text',
      metadata: { model: 'mock-v1', tokens_used: 0 }
    };
  }
}