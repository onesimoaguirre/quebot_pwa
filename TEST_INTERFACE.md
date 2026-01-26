# 🤖 QueBot PWA - Interfaz de Prueba

## ✅ Implementación Completada

Se ha creado una interfaz completa de prueba en `src/App.tsx` que integra y valida todas las funcionalidades implementadas hasta ahora.

## 🎯 Características de la Interfaz de Prueba

### 1. **Autenticación (Firebase Auth)**
- ✅ Login anónimo con un clic
- ✅ Display del estado de autenticación en tiempo real
- ✅ Información del usuario (UID, email, provider)
- ✅ Hook `useAuth` funcionando correctamente

### 2. **Gestión de Sesiones (Firestore)**
- ✅ Sincronización de sesiones de usuario
- ✅ Persistencia en Firestore usando `sessionService`
- ✅ Campo opcional `case_id` para vincular casos
- ✅ Timestamp automático con `serverTimestamp()`
- ✅ Visualización de datos de sesión en JSON

### 3. **System Prompts (Firestore)**
- ✅ Carga dinámica de prompts según vertical
- ✅ Selector de verticales (Shopping / Tech Support)
- ✅ Visualización de configuración (version, temperature, text)
- ✅ Uso de constantes `APP_CONSTANTS.VERTICALS`
- ✅ Fallback automático si no existe el prompt

### 4. **AI Provider (Factory Pattern)**
- ✅ Proveedor seleccionable vía variable de entorno
- ✅ Mock Provider para desarrollo (respuestas simuladas)
- ✅ Vertex Provider listo para producción
- ✅ Display del proveedor activo y endpoint

### 5. **Chat Interactivo**
- ✅ Envío de mensajes a la IA
- ✅ Historial de conversación completo
- ✅ Soporte para diferentes tipos de respuesta (text, product_list)
- ✅ Render especial para listas de productos
- ✅ Metadata de respuestas (modelo usado, tokens)
- ✅ Enter para enviar, Shift+Enter para nueva línea

## 🚀 Cómo Usar la Interfaz

### **Paso 1: Iniciar el servidor de desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173/`

### **Paso 2: Autenticación**
1. Haz clic en "Iniciar sesión anónima"
2. Verás tu User ID y estado de autenticación

### **Paso 3: Probar Sesiones**
1. Opcionalmente ingresa un Case ID (ej: `CASE-2024-001`)
2. Haz clic en "Sincronizar Sesión"
3. Verás los datos de sesión guardados en Firestore

### **Paso 4: Probar System Prompts**
1. Selecciona un vertical (Shopping Assistant o Tech Support)
2. Haz clic en "Cargar Prompt"
3. Verás la configuración del prompt si existe en Firestore

### **Paso 5: Probar el Chat con IA**
1. Escribe un mensaje en el área de texto (prueba: "buscar zapatillas")
2. Presiona Enter o haz clic en "Enviar mensaje"
3. El Mock Provider responderá con datos simulados
4. Para productos, verás una lista formateada

## 🎨 Diseño de la Interfaz

- **Diseño responsive** con CSS Grid
- **Gradient background** moderno (púrpura/azul)
- **Cards blancas** con sombras para cada sección
- **Badges de estado** con colores semánticos
- **Botones interactivos** con hover effects
- **Chat messages** con estilos diferenciados (user/assistant)
- **Áreas de código** con fondo oscuro y fuente monospace

## 📋 Verificaciones Realizadas

✅ **TypeScript**: Compila sin errores
```bash
npx tsc --noEmit
```

✅ **ESLint**: Sin errores ni warnings
```bash
npm run lint
```

✅ **Servidor de desarrollo**: Corriendo en puerto 5173
```bash
npm run dev
```

## 🔧 Configuración Necesaria

### Variables de entorno (`.env`)
```env
# Firebase Config
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# AI Provider (opcional, default: mock)
VITE_AI_PROVIDER=mock  # o 'vertex' para producción
VITE_API_URL=http://localhost:5001/quebot/us-central1/api/chat
```

### Datos en Firestore (opcional)

Para probar los prompts, crea documentos en Firestore:

**Colección: `system_prompts`**

Documento ID: `shopping_assistant`
```json
{
  "text": "Eres un asistente de compras experto...",
  "version": "1.0.0",
  "temperature": 0.7
}
```

Documento ID: `tech_support`
```json
{
  "text": "Eres un agente de soporte técnico...",
  "version": "1.0.0",
  "temperature": 0.5
}
```

## 🧪 Pruebas Recomendadas

### Test 1: Flujo completo de autenticación
1. Iniciar sesión anónima
2. Verificar que aparece el User ID
3. Sincronizar sesión sin Case ID
4. Sincronizar sesión con Case ID
5. Recargar sesión y verificar persistencia

### Test 2: Cambio de verticales
1. Cargar prompt de Shopping Assistant
2. Cambiar a Tech Support
3. Cargar nuevo prompt
4. Verificar que el texto cambia

### Test 3: Chat con IA (Mock)
1. Escribir "buscar zapatillas"
2. Verificar que aparece lista de productos
3. Escribir otro mensaje cualquiera
4. Verificar respuesta de texto simple
5. Limpiar chat y empezar de nuevo

### Test 4: Integración completa
1. Autenticarse
2. Cargar prompt del vertical deseado
3. Enviar mensaje usando ese prompt como system instruction
4. Verificar que el contexto se mantiene

## 📊 Arquitectura Implementada

```
src/
├── App.tsx                      # ✅ Interfaz de prueba completa
├── App.css                      # ✅ Estilos modernos
├── hooks/
│   └── useAuth.ts              # ✅ Hook de autenticación
├── api/
│   ├── sessionService.ts       # ✅ Gestión de sesiones
│   ├── promptService.ts        # ✅ Carga de prompts
│   └── ai/
│       ├── types.ts            # ✅ Interfaces con tipos correctos
│       ├── aiFactory.ts        # ✅ Factory pattern
│       └── providers/
│           ├── MockProvider.ts # ✅ Provider de desarrollo
│           └── VertexProvider.ts # ✅ Provider de producción
└── config/
    ├── firebase.ts             # ✅ Configuración Firebase
    └── constants.ts            # ✅ Constantes de la app
```

## 🎯 Próximos Pasos Sugeridos

1. **Backend de Vertex AI**: Implementar el endpoint real en Firebase Functions
2. **Componentes A2UI**: Crear widgets visuales para los diferentes tipos de respuesta
3. **Gestión de conversaciones**: Persistir el historial de chat en Firestore
4. **Autenticación completa**: Agregar email/password, Google, etc.
5. **Tests unitarios**: Agregar Vitest y React Testing Library
6. **PWA completa**: Configurar service worker para offline support

## 🐛 Troubleshooting

**Problema**: "Error sincronizando sesión"
- **Solución**: Verifica que las variables de Firebase estén correctamente configuradas en `.env`

**Problema**: "Error cargando prompt"
- **Solución**: Los prompts no existen en Firestore. Usa el fallback o crea los documentos manualmente

**Problema**: El mock no responde a "zapatillas"
- **Solución**: Asegúrate de escribir la palabra exactamente o con mayúsculas (no case-sensitive)

---

**¿Necesitas ayuda?** Revisa los console logs en el navegador (F12) para más detalles de errores.
