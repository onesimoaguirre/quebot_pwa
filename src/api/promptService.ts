import { doc, getDoc } from 'firebase/firestore';
import { db } from '../config/firebase.ts';
import { APP_CONSTANTS } from '../config/constants.ts';

export interface PromptConfig {
    text: string;
    version: string;
    temperature: number;
}

/**
 * Recupera el prompt del sistema según el vertical (ej: 'shopping', 'support').
 * Cumple con: "Carga en runtime según el vertical"
 */
export const getSystemPrompt = async (verticalId: string): Promise<PromptConfig | null> => {
    try {
        // Referencia a la colección 'system_prompts'
        const promptRef = doc(db, APP_CONSTANTS.COLLECTIONS.PROMPTS, verticalId);
        const snapshot = await getDoc(promptRef);

        if (snapshot.exists()) {
            return snapshot.data() as PromptConfig;
        } else {
            console.warn(`⚠️ No se encontró prompt para el vertical: ${verticalId}`);
            // Fallback de seguridad por si Firestore falla
            return {
                text: "Eres un asistente útil.",
                version: "fallback-default",
                temperature: 0.5
            };
        }
    } catch (error) {
        console.error("Error obteniendo prompt:", error);
        return null;
    }
};