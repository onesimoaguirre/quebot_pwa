// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
// Importamos las funciones (lo que se ejecuta)
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
// Importamos el TIPO (solo para chequeo de TypeScript)
import type { User } from 'firebase/auth';

import { auth } from '../config/firebase.ts';
export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    // Función para login anónimo (útil para empezar rápido sin formularios)
    const loginAnonymously = async () => {
        try {
            await signInAnonymously(auth);
        } catch (error) {
            console.error("Error en login anónimo", error);
        }
    };

    return { user, loading, loginAnonymously };
};