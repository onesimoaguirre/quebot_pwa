# 🧪 Testing Interfaces - README

**Interfaces completas de prueba para QueBot PWA**

Este proyecto incluye dos interfaces de prueba profesionales para testear todas las integraciones:

## 🎯 Interfaces Disponibles

### 1. 💬 Chat Tester (Vista por defecto)
Interfaz conversacional moderna para probar la IA

- Chat en tiempo real con historial completo
- Visualización de widgets (productos, datos estructurados)
- Cambio de vertical dinámico
- Experiencia tipo WhatsApp/Telegram
- **Ideal para:** Demos, testing de UX, flujos conversacionales

### 2. 🧪 Integration Tester
Panel técnico para testing detallado

- Pruebas de AI Provider (Mock/Vertex)
- Pruebas de Session Service (Firestore)
- Pruebas de Prompt Service
- Visualización JSON estructurada
- **Ideal para:** Debugging, QA, testing técnico

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Configurar .env
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Iniciar servidor
npm run dev
```

**Acceso:** `http://localhost:5173`

## 🎮 Uso

### Cambiar entre interfaces

Usa los botones en la esquina superior derecha:
- **💬 Chat**: Interfaz de chat interactiva
- **🧪 Pruebas**: Panel técnico de integraciones

### Chat Tester

1. Escribe un mensaje o usa los ejemplos
2. Presiona Enter o clic en 📤
3. Ve la respuesta en tiempo real
4. Cambia el vertical si quieres
5. Limpia el chat cuando quieras reiniciar

### Integration Tester

1. Selecciona una pestaña (AI/Session/Prompt)
2. Completa los formularios
3. Ejecuta las pruebas
4. Revisa resultados en JSON

## 📊 Comparación

| Característica | Chat 💬 | Integration 🧪 |
|---------------|---------|----------------|
| Interfaz | Conversacional | Formularios |
| Historial | Sí | No |
| Visualización | Widgets | JSON |
| Uso | Demos/UX | Dev/QA |

## 📚 Documentación Completa

- [Chat Tester - Guía completa](./docs/CHAT_TESTER.md)
- [Integration Tester - Guía completa](./docs/INTEGRATION_TESTER.md)
- [Instalación rápida](./INSTALL.md)

## 🤖 Proveedores

**Mock (por defecto):**
- No requiere configuración
- Respuestas instantáneas
- Ideal para desarrollo local

**Vertex:**
- Requiere backend + VITE_API_URL
- IA real (Gemini)
- Para testing realista

```env
VITE_AI_PROVIDER=mock  # o 'vertex'
```

---

Para más información, revisa la documentación completa en `/docs` o abre un issue.
