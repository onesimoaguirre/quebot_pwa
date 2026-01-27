import { useState, useRef, useEffect } from 'react'
import { getAIProvider } from '../../api/ai/aiFactory.ts'
import { getSystemPrompt } from '../../api/promptService.ts'
import type { AIResponse, MessageContext } from '../../api/ai/types.ts'
import './ChatTester.css'

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    type?: 'text' | 'product_list' | 'chart' | 'verification_request';
    data?: unknown;
    timestamp: number;
}

function ChatTester() {
    const [messages, setMessages] = useState<Message[]>([])
    const [inputValue, setInputValue] = useState<string>('')
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [systemPrompt, setSystemPrompt] = useState<string>('')
    const [vertical, setVertical] = useState<string>('shopping')
    const messagesEndRef = useRef<HTMLDivElement>(null)

    // Cargar el system prompt al inicio
    useEffect(() => {
        loadSystemPrompt()
    }, [vertical])

    // Auto-scroll al final cuando hay nuevos mensajes
    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const loadSystemPrompt = async () => {
        try {
            const prompt = await getSystemPrompt(vertical)
            if (prompt) {
                setSystemPrompt(prompt.text)
            }
        } catch (error) {
            console.error('Error cargando prompt:', error)
        }
    }

    const handleSendMessage = async () => {
        if (!inputValue.trim() || isLoading) return

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputValue,
            timestamp: Date.now()
        }

        setMessages(prev => [...prev, userMessage])
        setInputValue('')
        setIsLoading(true)

        try {
            // Preparar el contexto de la conversación
            const context: MessageContext[] = messages.map(msg => ({
                role: msg.role,
                content: msg.content,
                timestamp: msg.timestamp
            }))

            // Enviar mensaje a la IA
            const provider = getAIProvider()
            const response: AIResponse = await provider.sendMessage(
                inputValue,
                context,
                systemPrompt || undefined
            )

            // Agregar respuesta de la IA
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: response.text,
                type: response.type,
                data: response.data,
                timestamp: Date.now()
            }

            setMessages(prev => [...prev, assistantMessage])
        } catch (error) {
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: `Error: ${error instanceof Error ? error.message : 'Error desconocido'}`,
                timestamp: Date.now()
            }
            setMessages(prev => [...prev, errorMessage])
        } finally {
            setIsLoading(false)
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    const clearChat = () => {
        setMessages([])
    }

    const renderMessageData = (data: unknown, type: string) => {
        if (!data) return null

        switch (type) {
            case 'product_list':
                return (
                    <div className="product-list">
                        {Array.isArray(data) && data.map((product: any) => (
                            <div key={product.id} className="product-card">
                                <div className="product-name">{product.name}</div>
                                <div className="product-price">
                                    ${product.price.toLocaleString('es-CL')}
                                </div>
                            </div>
                        ))}
                    </div>
                )
            default:
                return (
                    <details className="data-details">
                        <summary>Ver datos JSON</summary>
                        <pre>{JSON.stringify(data, null, 2)}</pre>
                    </details>
                )
        }
    }

    return (
        <div className="chat-tester">
            {/* Header */}
            <div className="chat-header">
                <div className="chat-header-left">
                    <h1>💬 Chat Tester</h1>
                    <span className="provider-badge">
                        {import.meta.env.VITE_AI_PROVIDER || 'mock'}
                    </span>
                </div>
                <div className="chat-header-right">
                    <select 
                        value={vertical} 
                        onChange={(e) => setVertical(e.target.value)}
                        className="vertical-select"
                    >
                        <option value="shopping">Shopping</option>
                        <option value="support">Support</option>
                        <option value="delivery">Delivery</option>
                    </select>
                    <button onClick={clearChat} className="btn-clear">
                        🗑️ Limpiar
                    </button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="chat-messages">
                {messages.length === 0 ? (
                    <div className="chat-empty">
                        <div className="empty-icon">💬</div>
                        <h2>¡Bienvenido al Chat Tester!</h2>
                        <p>Envía un mensaje para comenzar a probar la IA</p>
                        <div className="example-messages">
                            <strong>Ejemplos:</strong>
                            <button 
                                onClick={() => setInputValue('Hola, ¿puedes ayudarme?')}
                                className="example-btn"
                            >
                                Hola, ¿puedes ayudarme?
                            </button>
                            <button 
                                onClick={() => setInputValue('Muéstrame zapatillas')}
                                className="example-btn"
                            >
                                Muéstrame zapatillas
                            </button>
                            <button 
                                onClick={() => setInputValue('¿Qué productos tienes?')}
                                className="example-btn"
                            >
                                ¿Qué productos tienes?
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        {messages.map((message) => (
                            <div 
                                key={message.id} 
                                className={`message ${message.role}`}
                            >
                                <div className="message-avatar">
                                    {message.role === 'user' ? '👤' : '🤖'}
                                </div>
                                <div className="message-content">
                                    <div className="message-text">
                                        {message.content}
                                    </div>
                                    {message.type && message.type !== 'text' && (
                                        <div className="message-type-badge">
                                            {message.type}
                                        </div>
                                    )}
                                    {message.data && renderMessageData(message.data, message.type || 'text')}
                                    <div className="message-timestamp">
                                        {new Date(message.timestamp).toLocaleTimeString('es-CL', {
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="message assistant">
                                <div className="message-avatar">🤖</div>
                                <div className="message-content">
                                    <div className="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </>
                )}
            </div>

            {/* Input Area */}
            <div className="chat-input-container">
                <div className="chat-input-wrapper">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Escribe tu mensaje..."
                        className="chat-input"
                        disabled={isLoading}
                    />
                    <button 
                        onClick={handleSendMessage}
                        disabled={!inputValue.trim() || isLoading}
                        className="btn-send"
                    >
                        {isLoading ? '⏳' : '📤'}
                    </button>
                </div>
                <div className="chat-info">
                    <span className="info-item">
                        💬 {messages.length} mensajes
                    </span>
                    <span className="info-item">
                        🎯 Vertical: {vertical}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default ChatTester
