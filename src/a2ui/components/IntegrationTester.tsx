import { useState } from 'react'
import { getAIProvider } from '../../api/ai/aiFactory.ts'
import { syncUserSession, getUserSession } from '../../api/sessionService.ts'
import { getSystemPrompt } from '../../api/promptService.ts'
import type { AIResponse, MessageContext } from '../../api/ai/types.ts'
import type { UserSession } from '../../api/sessionService.ts'
import type { PromptConfig } from '../../api/promptService.ts'
import './IntegrationTester.css'

interface TestResult {
    success: boolean;
    message: string;
    data?: unknown;
    error?: string;
}

function IntegrationTester() {
    // Estados para AI Provider
    const [aiPrompt, setAiPrompt] = useState<string>('Hola, ¿puedes mostrarme zapatillas?')
    const [aiResponse, setAiResponse] = useState<AIResponse | null>(null)
    const [aiLoading, setAiLoading] = useState<boolean>(false)
    const [aiError, setAiError] = useState<string>('')

    // Estados para Session Service
    const [sessionUid, setSessionUid] = useState<string>('test-user-123')
    const [sessionCaseId, setSessionCaseId] = useState<string>('case-456')
    const [sessionResult, setSessionResult] = useState<TestResult | null>(null)
    const [retrievedSession, setRetrievedSession] = useState<UserSession | null>(null)

    // Estados para Prompt Service
    const [verticalId, setVerticalId] = useState<string>('shopping')
    const [promptResult, setPromptResult] = useState<PromptConfig | null>(null)
    const [promptLoading, setPromptLoading] = useState<boolean>(false)

    // Estado para mostrar/ocultar secciones
    const [activeSection, setActiveSection] = useState<string>('ai')

    // ==================== AI PROVIDER TESTS ====================
    const testAIProvider = async () => {
        setAiLoading(true)
        setAiError('')
        setAiResponse(null)

        try {
            const provider = getAIProvider()
            const context: MessageContext[] = [
                { role: 'user', content: 'Hola', timestamp: Date.now() }
            ]
            
            const response = await provider.sendMessage(
                aiPrompt,
                context,
                'Eres un asistente de compras útil.'
            )
            
            setAiResponse(response)
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
            setAiError(errorMessage)
        } finally {
            setAiLoading(false)
        }
    }

    // ==================== SESSION SERVICE TESTS ====================
    const testCreateSession = async () => {
        try {
            await syncUserSession(sessionUid, sessionCaseId)
            setSessionResult({
                success: true,
                message: `Sesión creada/actualizada para UID: ${sessionUid}`
            })
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
            setSessionResult({
                success: false,
                message: 'Error al crear sesión',
                error: errorMessage
            })
        }
    }

    const testGetSession = async () => {
        try {
            const session = await getUserSession(sessionUid)
            if (session) {
                setRetrievedSession(session)
                setSessionResult({
                    success: true,
                    message: 'Sesión recuperada exitosamente',
                    data: session
                })
            } else {
                setSessionResult({
                    success: false,
                    message: 'No se encontró la sesión',
                    error: 'La sesión no existe en Firestore'
                })
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error desconocido'
            setSessionResult({
                success: false,
                message: 'Error al obtener sesión',
                error: errorMessage
            })
        }
    }

    // ==================== PROMPT SERVICE TESTS ====================
    const testGetPrompt = async () => {
        setPromptLoading(true)
        setPromptResult(null)

        try {
            const prompt = await getSystemPrompt(verticalId)
            setPromptResult(prompt)
        } catch (error) {
            console.error('Error al obtener prompt:', error)
        } finally {
            setPromptLoading(false)
        }
    }

    // ==================== RENDER ====================
    return (
        <div className="integration-tester">
            <h1>🧪 Panel de Pruebas de Integraciones</h1>
            <p className="subtitle">Prueba todas las integraciones del proyecto en un solo lugar</p>

            {/* Navegación por pestañas */}
            <div className="tabs">
                <button 
                    className={activeSection === 'ai' ? 'tab active' : 'tab'}
                    onClick={() => setActiveSection('ai')}
                >
                    🤖 AI Provider
                </button>
                <button 
                    className={activeSection === 'session' ? 'tab active' : 'tab'}
                    onClick={() => setActiveSection('session')}
                >
                    📝 Session Service
                </button>
                <button 
                    className={activeSection === 'prompt' ? 'tab active' : 'tab'}
                    onClick={() => setActiveSection('prompt')}
                >
                    💬 Prompt Service
                </button>
            </div>

            {/* ==================== AI PROVIDER SECTION ==================== */}
            {activeSection === 'ai' && (
                <div className="test-section">
                    <h2>🤖 AI Provider Test</h2>
                    <p className="info">
                        Proveedor actual: <strong>{import.meta.env.VITE_AI_PROVIDER || 'mock'}</strong>
                        <br />
                        <small>Cambia con VITE_AI_PROVIDER en .env (mock | vertex)</small>
                    </p>

                    <div className="test-form">
                        <label>
                            Mensaje a enviar:
                            <textarea
                                value={aiPrompt}
                                onChange={(e) => setAiPrompt(e.target.value)}
                                rows={3}
                                placeholder="Escribe tu mensaje aquí..."
                            />
                        </label>

                        <button 
                            onClick={testAIProvider} 
                            disabled={aiLoading}
                            className="btn-primary"
                        >
                            {aiLoading ? 'Enviando...' : 'Enviar Mensaje'}
                        </button>
                    </div>

                    {aiError && (
                        <div className="result error">
                            <strong>❌ Error:</strong> {aiError}
                        </div>
                    )}

                    {aiResponse && (
                        <div className="result success">
                            <h3>✅ Respuesta de IA:</h3>
                            <div className="response-details">
                                <p><strong>Texto:</strong> {aiResponse.text}</p>
                                <p><strong>Tipo:</strong> <code>{aiResponse.type}</code></p>
                                {aiResponse.metadata && (
                                    <div>
                                        <p><strong>Modelo:</strong> {aiResponse.metadata.model}</p>
                                        <p><strong>Tokens usados:</strong> {aiResponse.metadata.tokens_used}</p>
                                    </div>
                                )}
                                {aiResponse.data && (
                                    <details>
                                        <summary><strong>Data (JSON):</strong></summary>
                                        <pre>{JSON.stringify(aiResponse.data, null, 2)}</pre>
                                    </details>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ==================== SESSION SERVICE SECTION ==================== */}
            {activeSection === 'session' && (
                <div className="test-section">
                    <h2>📝 Session Service Test</h2>
                    <p className="info">
                        Prueba la creación y recuperación de sesiones en Firestore
                    </p>

                    <div className="test-form">
                        <label>
                            User ID (uid):
                            <input
                                type="text"
                                value={sessionUid}
                                onChange={(e) => setSessionUid(e.target.value)}
                                placeholder="test-user-123"
                            />
                        </label>

                        <label>
                            Case ID:
                            <input
                                type="text"
                                value={sessionCaseId}
                                onChange={(e) => setSessionCaseId(e.target.value)}
                                placeholder="case-456"
                            />
                        </label>

                        <div className="button-group">
                            <button onClick={testCreateSession} className="btn-primary">
                                Crear/Actualizar Sesión
                            </button>
                            <button onClick={testGetSession} className="btn-secondary">
                                Obtener Sesión
                            </button>
                        </div>
                    </div>

                    {sessionResult && (
                        <div className={`result ${sessionResult.success ? 'success' : 'error'}`}>
                            <h3>{sessionResult.success ? '✅' : '❌'} {sessionResult.message}</h3>
                            {sessionResult.error && (
                                <p className="error-detail"><strong>Error:</strong> {sessionResult.error}</p>
                            )}
                            {sessionResult.data && (
                                <details>
                                    <summary><strong>Datos de la sesión:</strong></summary>
                                    <pre>{JSON.stringify(sessionResult.data, null, 2)}</pre>
                                </details>
                            )}
                        </div>
                    )}

                    {retrievedSession && (
                        <div className="session-display">
                            <h3>📋 Sesión Recuperada:</h3>
                            <table>
                                <tbody>
                                    <tr>
                                        <td><strong>UID:</strong></td>
                                        <td>{retrievedSession.uid}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Case ID:</strong></td>
                                        <td>{retrievedSession.case_id || 'null'}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Platform:</strong></td>
                                        <td>{retrievedSession.platform}</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Last Active:</strong></td>
                                        <td>{retrievedSession.last_active?.toDate().toLocaleString() || 'null'}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* ==================== PROMPT SERVICE SECTION ==================== */}
            {activeSection === 'prompt' && (
                <div className="test-section">
                    <h2>💬 Prompt Service Test</h2>
                    <p className="info">
                        Recupera el system prompt configurado en Firestore según el vertical
                    </p>

                    <div className="test-form">
                        <label>
                            Vertical ID:
                            <input
                                type="text"
                                value={verticalId}
                                onChange={(e) => setVerticalId(e.target.value)}
                                placeholder="shopping"
                            />
                            <small>Ejemplos: shopping, support, delivery</small>
                        </label>

                        <button 
                            onClick={testGetPrompt} 
                            disabled={promptLoading}
                            className="btn-primary"
                        >
                            {promptLoading ? 'Cargando...' : 'Obtener Prompt'}
                        </button>
                    </div>

                    {promptResult && (
                        <div className="result success">
                            <h3>✅ Prompt Recuperado:</h3>
                            <div className="prompt-details">
                                <p><strong>Versión:</strong> {promptResult.version}</p>
                                <p><strong>Temperature:</strong> {promptResult.temperature}</p>
                                <div className="prompt-text">
                                    <strong>Texto del prompt:</strong>
                                    <pre>{promptResult.text}</pre>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default IntegrationTester
