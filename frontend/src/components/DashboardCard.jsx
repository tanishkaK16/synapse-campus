import { useEffect, useRef, useState } from 'react';

export default function DashboardCard({ icon, label, value, trend, color = 'purple' }) {
    const [displayValue, setDisplayValue] = useState(0);
    const cardRef = useRef(null);
    const isNumber = typeof value === 'number' || (!isNaN(parseInt(value)) && typeof value !== 'string');

    useEffect(() => {
        const numVal = parseInt(value);
        if (!isNaN(numVal) && numVal > 0) {
            let start = 0;
            const duration = 1200;
            const step = Math.max(1, Math.floor(numVal / 40));
            const interval = duration / (numVal / step);
            const timer = setInterval(() => {
                start += step;
                if (start >= numVal) {
                    setDisplayValue(numVal);
                    clearInterval(timer);
                } else {
                    setDisplayValue(start);
                }
            }, interval);
            return () => clearInterval(timer);
        } else {
            setDisplayValue(value);
        }
    }, [value]);

    const formatValue = () => {
        if (typeof value === 'string' && value.includes('%')) {
            return `${displayValue}%`;
        }
        return displayValue;
    };

    return (
        <div className={`stat-card ${color}`} ref={cardRef}>
            <div className={`stat-icon ${color}`}>{icon}</div>
            <div>
                <div
                    className="animate-count-up"
                    style={{
                        fontSize: '1.65rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)',
                        lineHeight: 1.2,
                        fontVariantNumeric: 'tabular-nums',
                    }}
                >
                    {formatValue()}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '3px', fontWeight: 500 }}>
                    {label}
                </div>
                {trend && (
                    <div
                        style={{
                            fontSize: '0.7rem',
                            color: trend.startsWith('+') ? '#34d399' : trend.startsWith('-') ? '#f87171' : 'var(--text-muted)',
                            marginTop: '2px',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                        }}
                    >
                        {trend.startsWith('+') && '↑'}{trend.startsWith('-') && '↓'} {trend}
                    </div>
                )}
            </div>
        </div>
    );
}
