# 🚀 Guía de Instalación Rápida

## Instalación de dependencias

Antes de usar el panel de pruebas, debes instalar las dependencias del proyecto:

```bash
npm install
```

## Iniciar el servidor de desarrollo

```bash
npm run dev
```

El servidor estará disponible en `http://localhost:5173`

## Variables de entorno requeridas

Crea un archivo `.env` en la raíz del proyecto:

```env
# AI Provider (mock | vertex)
VITE_AI_PROVIDER=mock

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your_app_id

# Vertex API (solo si usas VITE_AI_PROVIDER=vertex)
VITE_API_URL=http://localhost:5001/your_project/us-central1/api/chat
```

## ¡Listo!

Ahora puedes acceder al panel de pruebas en tu navegador.
