# 💬 Chat Tester - Interfaz de Prueba

Una interfaz de chat moderna y fácil de usar para probar las integraciones de IA en tiempo real.

## ✨ Características

### 🎨 Interfaz Visual Atractiva
- Diseño moderno estilo aplicación de mensajería
- Gradiente morado/azul profesional
- Burbujas de chat diferenciadas para usuario y asistente
- Animaciones suaves y transiciones elegantes
- Responsive (funciona en desktop y móvil)

### 💬 Experiencia de Chat Real
- Conversación en tiempo real con la IA
- Historial de mensajes persistente
- Indicador de "escribiendo..." cuando la IA está procesando
- Auto-scroll al último mensaje
- Timestamps en cada mensaje

### 🤖 Integración Completa
- Cambio dinámico entre proveedores (Mock/Vertex)
- Selector de vertical (Shopping, Support, Delivery)
- Carga automática del system prompt según el vertical
- Contexto de conversación completo en cada mensaje

### 📦 Visualización de Datos
- Renderizado especial para `product_list` con tarjetas bonitas
- Badges para identificar tipos de respuesta
- Viewer JSON para data estructurada
- Metadata de la IA visible

## 🚀 Cómo Usar

### 1. Iniciar la aplicación

```bash
npm install
npm run dev
```

### 2. Acceder a la interfaz

1. Abre `http://localhost:5173` en tu navegador
2. Por defecto verás el **Chat Tester**
3. Usa el toggle superior derecho para cambiar entre:
   - **💬 Chat**: Interfaz de chat interactiva
   - **🧪 Pruebas**: Panel técnico de integraciones

### 3. Probar el chat

**Opción 1 - Mensajes de ejemplo:**
- Haz clic en cualquiera de los botones de ejemplo
- Los mensajes se llenan automáticamente en el input

**Opción 2 - Escribir tu propio mensaje:**
1. Escribe en el input inferior
2. Presiona Enter o clic en el botón de enviar 📤
3. Espera la respuesta de la IA
4. Continúa la conversación

### 4. Cambiar configuración

**Cambiar vertical:**
- Usa el selector en el header (Shopping/Support/Delivery)
- El system prompt se recarga automáticamente

**Limpiar chat:**
- Haz clic en "🗑️ Limpiar" para borrar el historial

## 🎯 Ejemplos de Prueba

### Probar con Mock Provider (por defecto)

**Mensaje:** "Hola, ¿puedes mostrarme zapatillas?"

**Respuesta esperada:**
- Lista de productos mock (Nike Air Mock, Adidas Fake Boost)
- Renderizado en tarjetas con precios
- Badge indicando tipo `product_list`

**Mensaje:** "¿Qué tal el clima?"

**Respuesta esperada:**
- Respuesta genérica del mock
- Tipo `text` simple

### Probar con Vertex Provider

1. Configura en `.env`:
   ```env
   VITE_AI_PROVIDER=vertex
   VITE_API_URL=http://localhost:5001/tu-proyecto/us-central1/api/chat
   ```

2. Reinicia el servidor

3. Envía mensajes reales y recibe respuestas inteligentes de Gemini

## 📱 Características de la Interfaz

### Header
- **Badge del proveedor**: Muestra qué IA estás usando (mock/vertex)
- **Selector de vertical**: Cambia el contexto del asistente
- **Botón limpiar**: Reinicia la conversación

### Área de mensajes
- **Estado vacío**: Guía visual con ejemplos de mensajes
- **Burbujas de usuario**: Moradas, alineadas a la derecha
- **Burbujas de asistente**: Blancas, alineadas a la izquierda
- **Avatares**: 👤 para usuario, 🤖 para asistente
- **Indicador de typing**: Animación de puntos cuando la IA procesa

### Input
- **Campo de texto**: Placeholder claro
- **Botón enviar**: 📤 cuando está listo, ⏳ cuando está procesando
- **Enter para enviar**: Presiona Enter para enviar rápidamente
- **Info bar**: Contador de mensajes y vertical actual

## 🎨 Visualización de Datos

### Product List
```typescript
// Si la IA devuelve:
{
  type: 'product_list',
  data: [
    { id: 1, name: "Nike Air Mock", price: 99990 },
    { id: 2, name: "Adidas Fake Boost", price: 85000 }
  ]
}

// Se renderiza como:
// Tarjetas con gradiente morado
// Nombre del producto a la izquierda
// Precio formateado a la derecha
// Hover effect con elevación
```

### Otros tipos
- **text**: Solo texto plano
- **chart**, **verification_request**, etc.: JSON expandible

## 🔧 Configuración

### Variables de entorno

```env
# Proveedor de IA
VITE_AI_PROVIDER=mock  # o 'vertex'

# Firebase (para system prompts)
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_PROJECT_ID=...
# ... resto de configuración

# Endpoint de Vertex (solo si usas vertex)
VITE_API_URL=http://localhost:5001/.../api/chat
```

### Estructura de datos esperada

**System Prompt en Firestore:**
```
Colección: system_prompts
Documento ID: shopping (o support, delivery, etc.)
Campos:
  - text: "Eres un asistente de compras..."
  - version: "v1.0"
  - temperature: 0.7
```

## 📊 Comparación de Interfaces

| Característica | Chat Tester 💬 | Integration Tester 🧪 |
|----------------|----------------|----------------------|
| **Propósito** | Experiencia de usuario | Testing técnico |
| **Interfaz** | Chat conversacional | Formularios y tabs |
| **Historial** | Contexto completo | Test individual |
| **Visualización** | Burbujas y widgets | JSON estructurado |
| **Ideal para** | Demos, UX testing | Debugging, QA |

## 🐛 Solución de Problemas

### La IA no responde
- Verifica que el proveedor esté configurado correctamente
- Revisa la consola del navegador para errores
- Si usas Vertex, asegúrate de que el backend esté corriendo

### No carga el system prompt
- Verifica que exista el documento en Firestore
- Revisa que el ID del vertical sea correcto (minúsculas)
- El componente tiene un fallback genérico si falla

### Los productos no se ven bonitos
- Asegúrate de que la respuesta tenga `type: 'product_list'`
- El data debe ser un array de objetos con `id`, `name`, `price`

## 🚀 Próximas Mejoras

- [ ] Export de conversación a JSON/PDF
- [ ] Búsqueda en historial
- [ ] Markdown support en mensajes
- [ ] Voice input
- [ ] Compartir conversación (link)
- [ ] Themes (modo oscuro)
- [ ] Más tipos de widgets (gráficos, tablas)

## 📁 Archivos

```
src/a2ui/components/
├── ChatTester.tsx          # Componente principal (9.5 KB)
├── ChatTester.css          # Estilos completos (10 KB)
├── IntegrationTester.tsx   # Panel técnico
└── IntegrationTester.css   # Estilos del panel
```

## 💡 Tips

1. **Testing rápido**: Usa los mensajes de ejemplo para probar diferentes flujos
2. **Debugging**: Abre las devtools para ver los logs de la IA
3. **Contexto**: El chat mantiene todo el historial, cada mensaje "sabe" de los anteriores
4. **Performance**: Si el chat se pone lento, usa "Limpiar" para reiniciar

---

**Creado:** Enero 2026  
**Última actualización:** Enero 2026  
**Licencia:** MIT
