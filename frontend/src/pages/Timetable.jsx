import { useState, useEffect } from 'react';
import { getTimetable, generateTimetable } from '../services/api';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SLOTS = ['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '2:00-3:00', '3:00-4:00', '4:00-5:00'];
const SUBJECT_COLORS = {
    'Data Structures': '#6366f1',
    'DBMS': '#06b6d4',
    'Operating Systems': '#10b981',
    'Computer Networks': '#f59e0b',
    'Machine Learning': '#ec4899',
};

const DEFAULT_SUBJECTS = ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning'];

export default function Timetable() {
    const [timetable, setTimetable] = useState([]);
    const [subjects, setSubjects] = useState(DEFAULT_SUBJECTS.join(', '));
    const [generating, setGenerating] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        getTimetable()
            .then((r) => setTimetable(r.data))
            .catch(() => { });
    }, []);

    const handleGenerate = async () => {
        const subList = subjects.split(',').map((s) => s.trim()).filter(Boolean);
        if (subList.length === 0) {
            setMessage('❌ Enter at least one subject');
            return;
        }
        setGenerating(true);
        try {
            const r = await generateTimetable(subList);
            setTimetable(r.data.schedule);
            setMessage('✅ Timetable generated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch {
            setMessage('❌ Failed to generate timetable');
        }
        setGenerating(false);
    };

    // Build grid data
    const getEntry = (day, slot) => {
        return timetable.find((t) => t.day === day && t.slot === slot);
    };

    const getColor = (subject) => {
        if (SUBJECT_COLORS[subject]) return SUBJECT_COLORS[subject];
        const colors = Object.values(SUBJECT_COLORS);
        const hash = subject.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
        return colors[hash % colors.length];
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Timetable Optimizer</h1>
                <p className="page-subtitle">AI-generated optimized class schedules</p>
            </div>

            {/* Generator */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    Generate New Timetable
                </h3>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                            Subjects (comma-separated)
                        </label>
                        <input
                            className="input"
                            value={subjects}
                            onChange={(e) => setSubjects(e.target.value)}
                            placeholder="e.g. Data Structures, DBMS, OS"
                        />
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={handleGenerate}
                        disabled={generating}
                        style={{ height: '42px', whiteSpace: 'nowrap' }}
                    >
                        {generating ? 'Generating...' : '⚡ Generate'}
                    </button>
                </div>
                {message && (
                    <div
                        style={{
                            marginTop: '0.75rem',
                            padding: '0.5rem 1rem',
                            borderRadius: 'var(--radius-md)',
                            background: message.includes('✅')
                                ? 'rgba(16, 185, 129, 0.1)'
                                : 'rgba(239, 68, 68, 0.1)',
                            color: message.includes('✅') ? 'var(--success)' : 'var(--danger)',
                            fontSize: '0.85rem',
                        }}
                    >
                        {message}
                    </div>
                )}
            </div>

            {/* Timetable Grid */}
            <div className="card" style={{ overflow: 'auto' }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    Weekly Schedule
                </h3>
                <div className="timetable-grid">
                    {/* Header Row */}
                    <div className="timetable-cell timetable-header">Time</div>
                    {DAYS.map((day) => (
                        <div key={day} className="timetable-cell timetable-header">
                            {day}
                        </div>
                    ))}

                    {/* Data Rows */}
                    {SLOTS.map((slot) => (
                        <>
                            <div key={`slot-${slot}`} className="timetable-cell timetable-slot">
                                {slot}
                            </div>
                            {DAYS.map((day) => {
                                const entry = getEntry(day, slot);
                                return (
                                    <div
                                        key={`${day}-${slot}`}
                                        className="timetable-cell"
                                        style={entry ? {
                                            background: `${getColor(entry.subject)}10`,
                                            borderLeft: `3px solid ${getColor(entry.subject)}`,
                                        } : {}}
                                    >
                                        {entry ? (
                                            <>
                                                <span className="timetable-subject" style={{ color: getColor(entry.subject) }}>
                                                    {entry.subject}
                                                </span>
                                                <span className="timetable-faculty">{entry.faculty}</span>
                                            </>
                                        ) : (
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>—</span>
                                        )}
                                    </div>
                                );
                            })}
                        </>
                    ))}
                </div>

                {/* Legend */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                    {[...new Set(timetable.map((t) => t.subject))].map((sub) => (
                        <div key={sub} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: getColor(sub) }} />
                            <span style={{ color: 'var(--text-secondary)' }}>{sub}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
