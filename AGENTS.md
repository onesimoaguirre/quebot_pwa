# AGENTS.md - Coding Guidelines for QueBot PWA

## Project Overview

This is a Progressive Web Application (PWA) built with:
- **React 19.2.0** with React Hooks
- **TypeScript 5.9.3** with strict mode enabled
- **Vite 7.2.4** as build tool with SWC plugin
- **Firebase** for authentication and Firestore database
- **Target**: Modern browsers supporting ES2022

This is an early-stage project with a service-based architecture and planned component library (a2ui).

---

## Build, Lint, and Test Commands

### Development
```bash
npm run dev          # Start development server with HMR
```

### Build
```bash
npm run build        # Type-check and build for production (runs: tsc -b && vite build)
npx tsc --noEmit     # Type-check only without building
npx tsc -b           # Build TypeScript project references
```

### Linting
```bash
npm run lint         # Run ESLint on all .ts and .tsx files
```

### Preview
```bash
npm run preview      # Preview production build locally
```

### Testing
**Note**: No test framework is currently configured. When adding tests, consider:
- Vitest for unit tests
- React Testing Library for component tests
- Running single test: `npx vitest run path/to/test.spec.ts` (after setup)

---

## Code Style Guidelines

### 1. Import Conventions

**CRITICAL**: Always include `.ts` or `.tsx` extensions for local imports.

```typescript
// ✅ Correct
import App from './App.tsx'
import { getSystemPrompt } from '../api/promptService.ts'
import type { User } from 'firebase/auth'

// ❌ Wrong
import App from './App'
import { getSystemPrompt } from '../api/promptService'
```

**Import patterns**:
- Use **type-only imports** for better tree-shaking: `import type { Type } from 'module'`
- **Named imports** for external libraries: `import { doc, getDoc } from 'firebase/firestore'`
- **Default imports** for components: `import Component from './Component.tsx'`
- Use **relative paths** only (no path aliases configured)

**Import order** (recommended):
1. External dependencies
2. Local modules (services, hooks, config)
3. Types (with `import type`)

### 2. Naming Conventions

**Files**:
- Components: `PascalCase.tsx` (e.g., `ReloadPrompt.tsx`, `App.tsx`)
- Services: `camelCase.ts` (e.g., `sessionService.ts`, `promptService.ts`)
- Config: `camelCase.ts` (e.g., `firebase.ts`, `constants.ts`)
- Hooks: `useCamelCase.ts` (e.g., `useAuth.ts`)

**Functions and Variables**:
- Components: `PascalCase` (e.g., `function ReloadPrompt()`, `const App = ()`)
- Functions/Services: `camelCase` (e.g., `getSystemPrompt`, `syncUserSession`)
- Hooks: `useCamelCase` (e.g., `useAuth`)
- Regular variables: `camelCase` (e.g., `user`, `loading`, `firebaseConfig`)
- Constants: `SCREAMING_SNAKE_CASE` inside objects (e.g., `APP_CONSTANTS.COLLECTIONS.SESSIONS`)
- Constant objects: `PascalCase` (e.g., `APP_CONSTANTS`)

**Interfaces and Types**:
- Always `PascalCase` (e.g., `interface UserSession`, `type PromptConfig`)

### 3. TypeScript Usage

**Strict mode is enabled** - respect these rules:
- `strict: true` with `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- Always use explicit types, especially for function return values

```typescript
// ✅ Correct
async function getSystemPrompt(): Promise<PromptConfig | null> {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
}

// ❌ Avoid
async function getSystemPrompt() {  // No return type
  const user = useState(null)  // No generic type
}
```

**Type patterns**:
- Use `import type` for type-only imports (optimizes bundle size)
- Define **interfaces** for data models/object shapes
- Use **type aliases** for unions, intersections, or complex types
- Avoid `any` type (only acceptable for Firebase `serverTimestamp()` and similar edge cases)
- Use **union types** for literal values: `platform: 'web' | 'whatsapp'`
- Type assertions when necessary: `as UserSession`, `as PromptConfig`

### 4. Component Patterns

**100% functional components** - No class components allowed.

```typescript
// ✅ Preferred for complex components
function ReloadPrompt() {
  const [needRefresh, setNeedRefresh] = useState(false)
  
  useEffect(() => {
    // effect logic
    return () => cleanup()  // Always cleanup
  }, [])
  
  if (!needRefresh) return null  // Early returns OK
  
  return <div>...</div>
}

export default ReloadPrompt

// ✅ Acceptable for simple components
const SimpleComponent = () => {
  return <div>Simple content</div>
}

export default SimpleComponent
```

**Component structure**:
1. Imports
2. Component definition
3. Hooks (useState, useEffect, custom hooks in that order)
4. Helper functions
5. Conditional logic / early returns
6. JSX return
7. Default export at bottom

**Hooks usage**:
- Always use hooks at the top level (not inside conditionals)
- Clean up effects with return functions
- Custom hooks must start with `use` prefix

### 5. Error Handling

**Consistent error handling pattern**:

```typescript
// ✅ Correct pattern
async function getUserSession(uid: string): Promise<UserSession | null> {
  try {
    const docRef = doc(db, 'sessions', uid)
    const snapshot = await getDoc(docRef)
    
    if (!snapshot.exists()) {
      console.warn('⚠️ Session not found for user:', uid)
      return null
    }
    
    return snapshot.data() as UserSession
  } catch (error) {
    console.error('Error fetching user session:', error)
    return null  // Return null for recoverable errors
    // OR throw error  // Throw for critical errors that should bubble up
  }
}
```

**Error handling rules**:
- **Always** wrap async operations in try-catch
- Log errors with **descriptive context**: `console.error("What failed:", error)`
- **Return `null`** for recoverable errors (allows graceful degradation)
- **Throw errors** when critical and should stop execution
- Use `console.warn()` for non-critical issues
- **Validate** environment variables at app startup with informative messages
- Add **guard checks** before operations: `if (snapshot.exists())`

### 6. Firebase Patterns

```typescript
// ✅ Use modular SDK v9+ syntax
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'

// ✅ Use serverTimestamp() for consistent timestamps
await setDoc(docRef, {
  last_active: serverTimestamp(),
  // ...other fields
})

// ✅ Use { merge: true } for upserts
await setDoc(docRef, data, { merge: true })

// ✅ Keep Firebase logic in api/ services
// Don't scatter Firebase calls throughout components
```

**Firebase architecture**:
- Export singleton instances: `export const db = getFirestore(app)`
- Keep all Firebase operations in `src/api/` service files
- Components should call service functions, not Firebase directly

### 7. Code Formatting

- **Indentation**: 4 spaces (not tabs)
- **Semicolons**: Used (present throughout codebase)
- **Quotes**: Single quotes preferred for imports; double quotes acceptable for strings
- **Comments**: Spanish comments are acceptable and used throughout the codebase
- **Template literals**: Use for string interpolation: `` `Hello ${name}` ``
- **Trailing commas**: Not enforced (generally omitted in objects)

---

## Project Structure

```
src/
├── api/                    # Service layer for data operations
│   ├── promptService.ts    # System prompt management
│   ├── sessionService.ts   # User session management
│   └── mocks/              # Mock data (planned)
├── a2ui/                   # UI component library (in progress)
│   ├── components/         # Reusable UI components
│   └── widgets/            # Widget components (planned)
├── config/                 # App configuration
│   ├── constants.ts        # App-wide constants
│   └── firebase.ts         # Firebase initialization
├── hooks/                  # Custom React hooks
│   └── useAuth.ts          # Authentication hook
├── assets/                 # Static assets (images, fonts, etc.)
├── App.tsx                 # Root application component
├── main.tsx                # Application entry point
└── vite-env.d.ts           # Vite environment types
```

**Where to place new files**:
- **API/data logic** → `src/api/`
- **Custom hooks** → `src/hooks/`
- **UI components** → `src/a2ui/components/`
- **Configuration** → `src/config/`
- **Utilities** → Create `src/utils/` if needed

---

## Additional Notes

### Environment Variables
- Use `VITE_` prefix for all environment variables
- Access via `import.meta.env.VITE_VARIABLE_NAME`
- Validate required variables at app startup in `src/config/firebase.ts`

### PWA Configuration
- PWA settings in `vite.config.ts`
- Service worker auto-updates enabled
- Workbox handles caching strategies

### State Management
- Currently uses React hooks only (useState, useEffect)
- No external state management library (Redux, Zustand, etc.)
- Custom hooks for shared logic (see `src/hooks/useAuth.ts`)

### ESLint Configuration
- ESLint flat config format (`eslint.config.js`)
- Standard config extended with TypeScript rules
- React Hooks and React Refresh plugins enabled

### No Cursor/Copilot Rules Found
- No `.cursorrules` or `.cursor/rules/` files present
- No `.github/copilot-instructions.md` file present

---

**Last Updated**: January 2026
**For Questions**: Review existing code in `src/` for practical examples of these conventions.
