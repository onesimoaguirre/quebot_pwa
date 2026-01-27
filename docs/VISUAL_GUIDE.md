# 🎨 Guía Visual de las Interfaces

## Vista General

```
┌─────────────────────────────────────────────┐
│  QueBot PWA - Testing Interfaces           │
│  ┌──────────┐ ┌──────────┐                 │
│  │ 💬 Chat  │ │ 🧪 Pruebas│  ← Toggle      │
│  └──────────┘ └──────────┘                 │
└─────────────────────────────────────────────┘
```

---

## 💬 Chat Tester

### Layout General

```
╔═══════════════════════════════════════════════════════════╗
║  💬 Chat Tester  [mock]    [Shopping ▼] [🗑️ Limpiar]    ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  ┌─────────────────────────────────────────┐             ║
║  │                                         │             ║
║  │    💬 ¡Bienvenido al Chat Tester!      │             ║
║  │                                         │             ║
║  │    Envía un mensaje para comenzar      │             ║
║  │                                         │             ║
║  │    [Hola, ¿puedes ayudarme?]          │             ║
║  │    [Muéstrame zapatillas]             │             ║
║  │    [¿Qué productos tienes?]           │             ║
║  │                                         │             ║
║  └─────────────────────────────────────────┘             ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  [Escribe tu mensaje...]               [📤]              ║
║  💬 0 mensajes | 🎯 Vertical: shopping                   ║
╚═══════════════════════════════════════════════════════════╝
```

### Con Mensajes

```
╔═══════════════════════════════════════════════════════════╗
║  💬 Chat Tester  [mock]    [Shopping ▼] [🗑️ Limpiar]    ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  👤  ┌──────────────────────────────┐                    ║
║      │ Hola, muéstrame zapatillas  │                    ║
║      │                      10:30 AM│                    ║
║      └──────────────────────────────┘                    ║
║                                                           ║
║      ┌──────────────────────────────────────┐  🤖        ║
║      │ Aquí tienes algunas zapatillas      │            ║
║      │                                      │            ║
║      │ [product_list]                       │            ║
║      │                                      │            ║
║      │ ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓    │            ║
║      │ ┃ Nike Air Mock      $99,990  ┃    │            ║
║      │ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛    │            ║
║      │ ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓    │            ║
║      │ ┃ Adidas Fake Boost  $85,000  ┃    │            ║
║      │ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛    │            ║
║      │                          10:30 AM│            ║
║      └──────────────────────────────────────┘            ║
║                                                           ║
╠═══════════════════════════════════════════════════════════╣
║  [Escribe tu mensaje...]               [📤]              ║
║  💬 2 mensajes | 🎯 Vertical: shopping                   ║
╚═══════════════════════════════════════════════════════════╝
```

### Indicador de Typing

```
║      ┌──────────────────────┐  🤖                        ║
║      │  ● ● ●              │                            ║
║      │  (escribiendo...)   │                            ║
║      └──────────────────────┘                            ║
```

---

## 🧪 Integration Tester

### Layout General

```
╔═══════════════════════════════════════════════════════════╗
║  🧪 Panel de Pruebas de Integraciones                    ║
║  Prueba todas las integraciones del proyecto             ║
╠═══════════════════════════════════════════════════════════╣
║  [🤖 AI Provider] [📝 Session Service] [💬 Prompt]      ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  🤖 AI Provider Test                                     ║
║  ┌─────────────────────────────────────────────────┐     ║
║  │ ℹ️  Proveedor actual: mock                      │     ║
║  │    Cambia con VITE_AI_PROVIDER en .env         │     ║
║  └─────────────────────────────────────────────────┘     ║
║                                                           ║
║  Mensaje a enviar:                                       ║
║  ┌─────────────────────────────────────────────────┐     ║
║  │ Hola, ¿puedes mostrarme zapatillas?            │     ║
║  │                                                 │     ║
║  └─────────────────────────────────────────────────┘     ║
║                                                           ║
║  [Enviar Mensaje]                                        ║
║                                                           ║
║  ┌─────────────────────────────────────────────────┐     ║
║  │ ✅ Respuesta de IA:                            │     ║
║  │                                                 │     ║
║  │ Texto: Aquí tienes algunas zapatillas...       │     ║
║  │ Tipo: product_list                             │     ║
║  │ Modelo: mock-v1                                │     ║
║  │                                                 │     ║
║  │ ▼ Data (JSON):                                 │     ║
║  │   [                                             │     ║
║  │     { "id": 1, "name": "Nike...", ... }        │     ║
║  │   ]                                             │     ║
║  └─────────────────────────────────────────────────┘     ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

### Pestaña Session Service

```
╔═══════════════════════════════════════════════════════════╗
║  [🤖 AI Provider] [📝 Session Service] [💬 Prompt]      ║
║                     ︿ activa                             ║
╠═══════════════════════════════════════════════════════════╣
║                                                           ║
║  📝 Session Service Test                                 ║
║  ┌─────────────────────────────────────────────────┐     ║
║  │ ℹ️  Prueba la creación y recuperación de        │     ║
║  │    sesiones en Firestore                        │     ║
║  └─────────────────────────────────────────────────┘     ║
║                                                           ║
║  User ID (uid):                                          ║
║  [test-user-123                           ]              ║
║                                                           ║
║  Case ID:                                                ║
║  [case-456                                ]              ║
║                                                           ║
║  [Crear/Actualizar Sesión] [Obtener Sesión]            ║
║                                                           ║
║  ┌─────────────────────────────────────────────────┐     ║
║  │ ✅ Sesión recuperada exitosamente              │     ║
║  │                                                 │     ║
║  │ 📋 Sesión Recuperada:                          │     ║
║  │ ┌───────────────┬─────────────────────────┐    │     ║
║  │ │ UID:          │ test-user-123           │    │     ║
║  │ │ Case ID:      │ case-456                │    │     ║
║  │ │ Platform:     │ web                     │    │     ║
║  │ │ Last Active:  │ 27/01/2026 10:30:45     │    │     ║
║  │ └───────────────┴─────────────────────────┘    │     ║
║  └─────────────────────────────────────────────────┘     ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

---

## 🎨 Colores y Estilos

### Chat Tester

**Header:**
- Gradiente: `#667eea → #764ba2` (morado/azul)
- Texto: Blanco

**Mensajes Usuario:**
- Fondo: Gradiente morado
- Texto: Blanco
- Alineación: Derecha

**Mensajes Asistente:**
- Fondo: Blanco
- Texto: Negro
- Alineación: Izquierda
- Sombra: Sutil

**Productos:**
- Fondo: Gradiente morado
- Texto: Blanco
- Hover: Elevación
- Border radius: 12px

### Integration Tester

**Success:**
- Fondo: `#f0fdf4` (verde claro)
- Border: `#22c55e` (verde)

**Error:**
- Fondo: `#fef2f2` (rojo claro)
- Border: `#ef4444` (rojo)

**Info:**
- Fondo: `#f0f9ff` (azul claro)
- Border: `#3b82f6` (azul)

**Tabs:**
- Activa: `#2563eb` (azul)
- Inactiva: `#666` (gris)

---

## 📱 Responsive Design

### Desktop (> 768px)
```
┌─────────────────────────────────┐
│  Header con logo y controles   │
├─────────────────────────────────┤
│                                 │
│     Mensajes / Formularios      │
│                                 │
│         (flexible)              │
│                                 │
├─────────────────────────────────┤
│  Input / Actions                │
└─────────────────────────────────┘
```

### Mobile (< 768px)
```
┌───────────────┐
│   Header      │
│  (stacked)    │
├───────────────┤
│               │
│   Messages    │
│   (90% wide)  │
│               │
├───────────────┤
│ Input (full)  │
└───────────────┘
```

---

## 🔄 Estados Interactivos

### Botones

**Normal:**
```
┌─────────────────┐
│  Enviar Mensaje │
└─────────────────┘
```

**Hover:**
```
┌─────────────────┐
│  Enviar Mensaje │ ← Sombra + elevación
└─────────────────┘
```

**Loading:**
```
┌─────────────────┐
│  Enviando...    │ ← Deshabilitado
└─────────────────┘
```

### Inputs

**Normal:**
```
┌────────────────────────────┐
│ Escribe tu mensaje...      │
└────────────────────────────┘
```

**Focus:**
```
┌────────────────────────────┐
│ Escribe tu mensaje...│     │ ← Border azul + glow
└────────────────────────────┘
```

---

## 💡 Elementos Clave

### Badges

```
[mock]  [shopping]  [product_list]
```

### Avatares

```
👤  (Usuario)    🤖  (Asistente)
```

### Botones de Acción

```
📤  (Enviar)    🗑️  (Limpiar)    ⏳  (Cargando)
```

### Iconos de Estado

```
✅  (Éxito)     ❌  (Error)     ⚠️  (Advertencia)
```

---

**Nota:** Los diagramas son representaciones aproximadas. Las interfaces reales tienen más detalles visuales, animaciones y efectos hover.
