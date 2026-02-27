import { useState, useEffect, useRef, useCallback } from 'react';

const MODES = [
    { label: 'Focus', minutes: 25, color: '#8b5cf6' },
    { label: 'Short Break', minutes: 5, color: '#10b981' },
    { label: 'Long Break', minutes: 15, color: '#06b6d4' },
];

const MOTIVATIONAL = [
    "You're doing great! Keep going! 💪",
    "One step at a time, you've got this! 🌟",
    "Focus is your superpower! 🧠",
    "Every minute counts, make it matter! ⏳",
    "Consistency beats intensity! 🔥",
    "You're building something amazing! 🚀",
    "Stay curious, stay focused! 💡",
    "Great things take time! ⭐",
];

export default function StudyTimer() {
    const [modeIndex, setModeIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(MODES[0].minutes * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [sessions, setSessions] = useState(0);
    const [motivation, setMotivation] = useState(MOTIVATIONAL[0]);
    const intervalRef = useRef(null);
    const mode = MODES[modeIndex];
    const totalSeconds = mode.minutes * 60;
    const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const tick = useCallback(() => {
        setTimeLeft((prev) => {
            if (prev <= 1) {
                setIsRunning(false);
                if (modeIndex === 0) {
                    setSessions((s) => s + 1);
                    setMotivation(MOTIVATIONAL[Math.floor(Math.random() * MOTIVATIONAL.length)]);
                }
                return 0;
            }
            return prev - 1;
        });
    }, [modeIndex]);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(tick, 1000);
        } else {
            clearInterval(intervalRef.current);
        }
        return () => clearInterval(intervalRef.current);
    }, [isRunning, tick]);

    const switchMode = (idx) => {
        setModeIndex(idx);
        setTimeLeft(MODES[idx].minutes * 60);
        setIsRunning(false);
    };

    const reset = () => {
        setTimeLeft(mode.minutes * 60);
        setIsRunning(false);
    };

    const circumference = 2 * Math.PI * 120;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">⏱️ Study Timer</h1>
                <p className="page-subtitle">Pomodoro-style focus sessions to boost your productivity</p>
            </div>

            <div className="card animate-scale-in">
                <div className="timer-container">
                    {/* Mode Selector */}
                    <div className="timer-modes animate-slide-up stagger-1">
                        {MODES.map((m, i) => (
                            <button
                                key={i}
                                className={`timer-mode-btn ${modeIndex === i ? 'active' : ''}`}
                                onClick={() => switchMode(i)}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    {/* Timer Circle */}
                    <div className="timer-circle animate-scale-in stagger-2">
                        <svg width="280" height="280">
                            {/* Background circle */}
                            <circle
                                cx="140" cy="140" r="120"
                                fill="none"
                                stroke="var(--bg-input)"
                                strokeWidth="8"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="140" cy="140" r="120"
                                fill="none"
                                stroke={mode.color}
                                strokeWidth="8"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                style={{
                                    transition: 'stroke-dashoffset 0.5s ease-out',
                                    filter: `drop-shadow(0 0 8px ${mode.color}50)`,
                                }}
                            />
                            {/* Glow dot at progress tip */}
                            {progress > 0 && (
                                <circle
                                    cx={140 + 120 * Math.cos(((progress / 100) * 360 - 90) * Math.PI / 180)}
                                    cy={140 + 120 * Math.sin(((progress / 100) * 360 - 90) * Math.PI / 180)}
                                    r="6"
                                    fill={mode.color}
                                    style={{ filter: `drop-shadow(0 0 10px ${mode.color})` }}
                                />
                            )}
                        </svg>
                        <div className="timer-text">
                            <div className="time">{formatTime(timeLeft)}</div>
                            <div className="label">{mode.label}</div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="timer-controls animate-slide-up stagger-3">
                        <button className="timer-control-btn secondary" onClick={reset} title="Reset">
                            ↺
                        </button>
                        <button
                            className="timer-control-btn play"
                            onClick={() => setIsRunning(!isRunning)}
                        >
                            {isRunning ? '⏸' : '▶'}
                        </button>
                        <button
                            className="timer-control-btn secondary"
                            onClick={() => switchMode((modeIndex + 1) % MODES.length)}
                            title="Next Mode"
                        >
                            ⏭
                        </button>
                    </div>

                    {/* Session Counter */}
                    <div className="animate-slide-up stagger-4" style={{ textAlign: 'center' }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            justifyContent: 'center',
                            marginBottom: '0.75rem',
                        }}>
                            {[...Array(Math.min(sessions, 8))].map((_, i) => (
                                <div key={i} style={{
                                    width: '12px', height: '12px', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                                    animation: 'sparkle 2s ease-in-out infinite',
                                    animationDelay: `${i * 0.2}s`,
                                }} />
                            ))}
                            {sessions === 0 && (
                                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                    No sessions completed yet
                                </span>
                            )}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                            🔥 {sessions} session{sessions !== 1 ? 's' : ''} completed
                        </div>
                    </div>

                    {/* Motivational Message */}
                    <div className="animate-fade-in" style={{
                        padding: '1rem 1.5rem',
                        borderRadius: 'var(--radius-xl)',
                        background: 'rgba(139, 92, 246, 0.08)',
                        border: '1px solid rgba(139, 92, 246, 0.12)',
                        textAlign: 'center',
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary)',
                        fontWeight: 500,
                        maxWidth: '400px',
                    }}>
                        {motivation}
                    </div>
                </div>
            </div>

            {/* Tips Section */}
            <div className="grid-3" style={{ marginTop: '1.5rem' }}>
                {[
                    { emoji: '🎯', title: 'Stay Focused', tip: "Remove distractions. Put your phone in another room during focus sessions." },
                    { emoji: '💧', title: 'Stay Hydrated', tip: 'Drink water during breaks. A hydrated brain learns 14% better!' },
                    { emoji: '🧘', title: 'Take Real Breaks', tip: 'Stand up, stretch, or walk during breaks. Avoid screens.' },
                ].map((t, i) => (
                    <div key={i} className={`card animate-slide-up stagger-${i + 5}`} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{t.emoji}</div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>{t.title}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{t.tip}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
