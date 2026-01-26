# QueBot PWA

A Progressive Web Application (PWA) for QueBot - an AI-powered chatbot interface built with React, TypeScript, and Firebase.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Firebase project (for authentication and Firestore database)
- Modern browser with ES2022 support

### Installation

1. **Clone the repository and install dependencies**
   ```bash
   npm install
   ```

2. **Configure Firebase**
   
   Copy the environment template:
   ```bash
   cp .env.example .env
   ```
   
   Then fill in your Firebase credentials in `.env`:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Select your project or create a new one
   - Navigate to Project Settings (gear icon) > General tab
   - Scroll to "Your apps" section and select/create a Web app
   - Copy the configuration values to your `.env` file

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

## 📋 Available Commands

```bash
npm run dev          # Start development server with HMR
npm run build        # Type-check and build for production
npm run lint         # Run ESLint on all .ts and .tsx files
npm run preview      # Preview production build locally
npx tsc --noEmit     # Type-check only without building
```

## 🏗️ Project Structure

```
src/
├── a2ui/                   # UI component library
│   └── components/         # Reusable UI components (ReloadPrompt)
├── api/                    # Service layer for data operations
│   ├── ai/                 # AI provider abstraction
│   │   ├── types.ts        # AI provider interfaces
│   │   ├── aiFactory.ts    # Provider factory
│   │   └── providers/      # Provider implementations
│   ├── sessionService.ts   # User session management
│   └── promptService.ts    # System prompt management
├── config/                 # App configuration
│   ├── firebase.ts         # Firebase initialization
│   └── constants.ts        # App-wide constants
├── hooks/                  # Custom React hooks
│   └── useAuth.ts          # Authentication hook
├── App.tsx                 # Root application component
└── main.tsx                # Application entry point
```

## 🛠️ Tech Stack

- **React** 19.2.0 - Functional components with hooks
- **TypeScript** 5.9.3 - Strict mode enabled
- **Vite** 7.2.4 - Build tool with SWC plugin for fast refresh
- **Firebase** 12.8.0 - Authentication + Cloud Firestore
- **PWA** - vite-plugin-pwa with Workbox for offline support

## 📐 Architecture

- **Frontend-only rendering**: No business logic in the frontend (A2UI pattern)
- **Service layer**: All Firebase operations abstracted in `src/api/` services
- **Singleton pattern**: Firebase instances exported from single config file
- **Modular SDK**: Tree-shaking optimized Firebase imports (v9+)
- **TypeScript strict mode**: All types explicitly defined

## 🔧 Development Guidelines

For detailed coding standards, naming conventions, and best practices, see [AGENTS.md](./AGENTS.md).

Key highlights:
- Always include `.ts` or `.tsx` extensions in local imports
- Use functional components only (no class components)
- Follow service-based architecture (keep Firebase logic in `src/api/`)
- Use type-only imports for better tree-shaking: `import type { Type } from 'module'`
- 4 spaces indentation, strict TypeScript mode

## 🔐 Environment Variables

All environment variables must be prefixed with `VITE_` and are accessed via `import.meta.env`:

```typescript
// Example from src/config/firebase.ts
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    // ...
}
```

Required variables (see `.env.example`):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## 📱 PWA Features

- **Auto-update detection**: Prompts users when new version is available
- **Offline support**: Service worker with Workbox caching strategies
- **App icons**: 192x192 and 512x512 icons in `public/icons/`
- **Installable**: Can be installed as standalone app on mobile and desktop

## 🧪 Testing

Testing framework not yet configured. Recommended setup:
- **Vitest** for unit tests
- **React Testing Library** for component tests

## 🔥 Firebase Setup

### Required Firebase Services

1. **Authentication**
   - Enable desired auth providers in Firebase Console
   - Currently supports anonymous authentication

2. **Cloud Firestore**
   - Database structure:
     ```
     /sessions/{userId}          # User session data
     /system_prompts/default     # System prompt configuration
     ```

### Security Rules (recommended)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /sessions/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /system_prompts/{document=**} {
      allow read: if request.auth != null;
    }
  }
}
```

## 📄 License

[Add your license here]

## 🤝 Contributing

[Add contribution guidelines here]

---

**For questions or issues**, please refer to the [project documentation](https://www.notion.so/QueBot-2eecfa9e914d80568c5dff071da6430d) or open an issue in the repository.
