// Importamos la instancia de la base de datos que configuraste en src/config/firebase.ts
// Asegúrate de que ese archivo exista.
import { db } from '../config/firebase';

// Importamos SOLO las funciones necesarias de la librería oficial de Firebase
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

// Definimos la interfaz (Tipos de datos)
export interface UserSession {
    uid: string;
    case_id: string | null;
    last_active: any;
    platform: 'web' | 'whatsapp';
}

/**
 * Crea o actualiza la sesión del usuario.
 * Usamos setDoc con { merge: true } para que funcione como un "guardar o actualizar"
 */
export const syncUserSession = async (uid: string, caseId: string | null) => {
    try {
        // Referencia al documento en la colección 'sessions' con el ID del usuario
        const sessionRef = doc(db, 'sessions', uid);

        await setDoc(sessionRef, {
            uid,
            case_id: caseId,
            last_active: serverTimestamp(),
            platform: 'web'
        }, { merge: true }); // <--- Esto actualiza si existe, o crea si no existe

        console.log(`✅ Sesión sincronizada para usuario ${uid}`);
    } catch (error) {
        console.error("Error sincronizando sesión:", error);
        throw error;
    }
};

/**
 * Recupera los datos de la sesión
 */
export const getUserSession = async (uid: string): Promise<UserSession | null> => {
    try {
        const sessionRef = doc(db, 'sessions', uid);
        const docSnap = await getDoc(sessionRef);

        if (docSnap.exists()) {
            return docSnap.data() as UserSession;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error recuperando sesión:", error);
        return null;
    }
};