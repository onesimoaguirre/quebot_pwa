import { useState } from 'react'
import ReloadPrompt from './a2ui/components/ReloadPrompt.tsx'
import IntegrationTester from './a2ui/components/IntegrationTester.tsx'
import ChatTester from './a2ui/components/ChatTester.tsx'
import './App.css'

const App = () => {
  const [activeView, setActiveView] = useState<'chat' | 'integration'>('chat')

  return (
    <>
      {/* Selector de vista */}
      <div style={{ 
        position: 'fixed', 
        top: '10px', 
        right: '10px', 
        zIndex: 1000,
        display: 'flex',
        gap: '8px',
        backgroundColor: 'white',
        padding: '8px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <button 
          onClick={() => setActiveView('chat')}
          style={{
            padding: '8px 16px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500',
            backgroundColor: activeView === 'chat' ? '#667eea' : '#f5f5f5',
            color: activeView === 'chat' ? 'white' : '#666',
            transition: 'all 0.2s ease'
          }}
        >
          💬 Chat
        </button>
        <button 
          onClick={() => setActiveView('integration')}
          style={{
            padding: '8px 16px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500',
            backgroundColor: activeView === 'integration' ? '#667eea' : '#f5f5f5',
            color: activeView === 'integration' ? 'white' : '#666',
            transition: 'all 0.2s ease'
          }}
        >
          🧪 Pruebas
        </button>
      </div>

      {/* Renderizar vista activa */}
      {activeView === 'chat' ? <ChatTester /> : <IntegrationTester />}

      {/* El prompt se renderiza "flotando" sobre tu app */}
      <ReloadPrompt />
    </>
  )
}

export default App
