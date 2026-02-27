import { useState, useRef, useEffect } from 'react';
import { HiOutlinePaperAirplane } from 'react-icons/hi';
import { askDoubt } from '../services/api';

const SUGGESTIONS = [
    "Explain Ohm's Law",
    'What are Data Structures?',
    'Explain DBMS normalization',
    'What is Machine Learning?',
    'Explain Operating System scheduling',
];

export default function AIDoubt() {
    const [messages, setMessages] = useState([
        {
            role: 'ai',
            content:
                "👋 Hello! I'm your **Synapse AI Assistant**. Ask me any academic question — from Data Structures to Machine Learning, I'm here to help!\n\nTry one of the suggestions below, or type your own question.",
        },
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = async (text) => {
        const question = text || input.trim();
        if (!question || loading) return;

        setMessages((prev) => [...prev, { role: 'user', content: question }]);
        setInput('');
        setLoading(true);

        try {
            const r = await askDoubt(question);
            setMessages((prev) => [...prev, { role: 'ai', content: r.data.answer }]);
        } catch {
            setMessages((prev) => [
                ...prev,
                { role: 'ai', content: "I'm having trouble connecting right now. Please try again!" },
            ]);
        }
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    // Simple markdown-like rendering for bold text
    const renderContent = (text) => {
        const parts = text.split(/(\*\*[^*]+\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <strong key={i} style={{ color: 'inherit', fontWeight: 600 }}>
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            return part;
        });
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">AI Doubt Solver</h1>
                <p className="page-subtitle">Your intelligent academic assistant</p>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div className="chat-container">
                    {/* Messages */}
                    <div className="chat-messages">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`chat-bubble ${msg.role === 'user' ? 'user' : 'ai'}`}
                            >
                                {msg.content.split('\n').map((line, j) => (
                                    <span key={j}>
                                        {renderContent(line)}
                                        {j < msg.content.split('\n').length - 1 && <br />}
                                    </span>
                                ))}
                            </div>
                        ))}

                        {loading && (
                            <div className="chat-bubble ai" style={{ display: 'flex', gap: '4px', padding: '1rem 1.25rem' }}>
                                <span style={{ animation: 'pulse-glow 1.5s infinite', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                                <span style={{ animation: 'pulse-glow 1.5s infinite 0.2s', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                                <span style={{ animation: 'pulse-glow 1.5s infinite 0.4s', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }} />
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions */}
                    {messages.length <= 1 && (
                        <div
                            style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.5rem',
                                padding: '0 1.5rem 1rem',
                            }}
                        >
                            {SUGGESTIONS.map((s, i) => (
                                <button
                                    key={i}
                                    className="btn btn-secondary"
                                    style={{ fontSize: '0.8rem', padding: '0.5rem 0.875rem' }}
                                    onClick={() => sendMessage(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input Bar */}
                    <div className="chat-input-bar">
                        <input
                            className="input"
                            type="text"
                            placeholder="Ask your academic doubt..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            disabled={loading}
                            style={{ flex: 1 }}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => sendMessage()}
                            disabled={loading || !input.trim()}
                            style={{ padding: '0.625rem 1rem' }}
                        >
                            <HiOutlinePaperAirplane style={{ fontSize: '1.1rem', transform: 'rotate(90deg)' }} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
