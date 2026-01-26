// src/api/ai/aiFactory.ts
import type { AIProvider } from './types';
import { MockProvider } from './providers/MockProvider';
import { VertexProvider } from './providers/VertexProvider';

// Singleton para no instanciar el proveedor a cada rato
let instance: AIProvider | null = null;

export const getAIProvider = (): AIProvider => {
  if (instance) return instance;

  // Leemos la configuración del entorno
  // Define VITE_AI_PROVIDER=vertex en tu .env para producción
  // O borra la variable para usar el mock por defecto
  const providerType = import.meta.env.VITE_AI_PROVIDER || 'mock';

  console.log(`🏭 Inicializando IA con proveedor: ${providerType.toUpperCase()}`);

  switch (providerType) {
    case 'vertex':
      instance = new VertexProvider();
      break;
    case 'mock':
    default:
      instance = new MockProvider();
      break;
  }

  return instance;
};