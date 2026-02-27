import { useState, useEffect } from 'react';
import { getUsers, getAttendanceStats } from '../services/api';

const AVATAR_GRADIENTS = [
    'linear-gradient(135deg, #8b5cf6, #ec4899)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #10b981, #06b6d4)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #ec4899, #8b5cf6)',
    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    'linear-gradient(135deg, #ef4444, #f59e0b)',
    'linear-gradient(135deg, #06b6d4, #10b981)',
    'linear-gradient(135deg, #8b5cf6, #06b6d4)',
    'linear-gradient(135deg, #ec4899, #f59e0b)',
];

const SKILL_BADGES = [
    { label: 'DSA Pro', emoji: '🧠', color: '#8b5cf6' },
    { label: 'Full Stack', emoji: '🚀', color: '#06b6d4' },
    { label: 'ML Expert', emoji: '🤖', color: '#10b981' },
    { label: 'CP Rank', emoji: '⚔️', color: '#ef4444' },
    { label: 'Open Source', emoji: '🌐', color: '#f59e0b' },
];

export default function Leaderboard() {
    const [students, setStudents] = useState([]);
    const [activeTab, setActiveTab] = useState('overall');

    useEffect(() => {
        getUsers()
            .then((r) => {
                const studentsList = r.data.filter((u) => u.role === 'student');
                // Generate mock scores for each student
                const withScores = studentsList.map((s, i) => ({
                    ...s,
                    initials: s.name.split(' ').map((n) => n[0]).join(''),
                    gradient: AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length],
                    academic: Math.floor(70 + Math.random() * 30),
                    technical: Math.floor(50 + Math.random() * 50),
                    attendance: Math.floor(65 + Math.random() * 35),
                    contributions: Math.floor(Math.random() * 25),
                    badge: SKILL_BADGES[i % SKILL_BADGES.length],
                }));
                // Add overall score
                withScores.forEach((s) => {
                    s.overall = Math.round(s.academic * 0.4 + s.technical * 0.35 + s.attendance * 0.15 + s.contributions * 0.4);
                });
                // Sort by active tab
                withScores.sort((a, b) => b.overall - a.overall);
                setStudents(withScores);
            })
            .catch(() => { });
    }, []);

    const sortedStudents = [...students].sort((a, b) => b[activeTab] - a[activeTab]);

    const tabs = [
        { key: 'overall', label: '🏆 Overall', color: '#fbbf24' },
        { key: 'academic', label: '📚 Academic', color: '#8b5cf6' },
        { key: 'technical', label: '💻 Technical', color: '#06b6d4' },
        { key: 'attendance', label: '📋 Attendance', color: '#10b981' },
    ];

    const top3 = sortedStudents.slice(0, 3);
    const rest = sortedStudents.slice(3);

    const getScoreColor = (score) => {
        if (score >= 90) return '#10b981';
        if (score >= 75) return '#8b5cf6';
        if (score >= 60) return '#06b6d4';
        return '#f59e0b';
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">🏆 Leaderboard</h1>
                <p className="page-subtitle">Celebrating academic and technical excellence</p>
            </div>

            {/* Tab Selector */}
            <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        className={`timer-mode-btn ${activeTab === t.key ? 'active' : ''}`}
                        onClick={() => setActiveTab(t.key)}
                        style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Podium for Top 3 */}
            {top3.length >= 3 && (
                <div className="card animate-scale-in" style={{ marginBottom: '1.5rem', padding: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)', textAlign: 'center' }}>
                        ✨ Top Performers
                    </h3>
                    <div className="leaderboard-podium">
                        {/* 2nd place */}
                        <div className="podium-card silver animate-slide-up stagger-2">
                            <div className="podium-rank" style={{ color: '#94a3b8' }}>🥈</div>
                            <div className="podium-avatar" style={{ background: top3[1].gradient }}>
                                {top3[1].initials}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', textAlign: 'center' }}>
                                {top3[1].name}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#94a3b8', marginTop: '0.25rem' }}>
                                {top3[1][activeTab]}
                            </div>
                        </div>

                        {/* 1st place */}
                        <div className="podium-card gold animate-bounce-in stagger-1">
                            <div className="podium-rank" style={{ color: '#fbbf24' }}>🥇</div>
                            <div className="podium-avatar" style={{ background: top3[0].gradient, width: '64px', height: '64px', fontSize: '1.2rem' }}>
                                {top3[0].initials}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)', textAlign: 'center' }}>
                                {top3[0].name}
                            </div>
                            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#fbbf24', marginTop: '0.25rem' }}>
                                {top3[0][activeTab]}
                            </div>
                            <span className="badge badge-admin" style={{ marginTop: '0.35rem', fontSize: '0.6rem' }}>
                                {top3[0].badge.emoji} {top3[0].badge.label}
                            </span>
                        </div>

                        {/* 3rd place */}
                        <div className="podium-card bronze animate-slide-up stagger-3">
                            <div className="podium-rank" style={{ color: '#d97706' }}>🥉</div>
                            <div className="podium-avatar" style={{ background: top3[2].gradient }}>
                                {top3[2].initials}
                            </div>
                            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--text-primary)', textAlign: 'center' }}>
                                {top3[2].name}
                            </div>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#d97706', marginTop: '0.25rem' }}>
                                {top3[2][activeTab]}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Full Rankings */}
            <div className="card animate-slide-up">
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    📊 Full Rankings
                </h3>
                <div>
                    {sortedStudents.map((s, i) => (
                        <div
                            key={s.id}
                            className="leaderboard-row animate-slide-left"
                            style={{ animationDelay: `${i * 0.04}s`, animationFillMode: 'both' }}
                        >
                            <div className="leaderboard-rank" style={{
                                color: i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#d97706' : 'var(--text-muted)',
                            }}>
                                {i < 3 ? ['🥇', '🥈', '🥉'][i] : `#${i + 1}`}
                            </div>
                            <div className="leaderboard-avatar" style={{ background: s.gradient }}>
                                {s.initials}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                                        {s.name}
                                    </span>
                                    <span className={`knowledge-tag ${['experience', 'project', 'tip', 'resource', 'experience'][i % 5]}`}>
                                        {s.badge.emoji} {s.badge.label}
                                    </span>
                                </div>
                                <div className="score-bar" style={{ width: '100%', maxWidth: '200px' }}>
                                    <div
                                        className="score-bar-fill"
                                        style={{
                                            width: `${s[activeTab]}%`,
                                            background: `linear-gradient(90deg, ${getScoreColor(s[activeTab])}, ${getScoreColor(s[activeTab])}80)`,
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="leaderboard-score" style={{ color: getScoreColor(s[activeTab]) }}>
                                {s[activeTab]}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Scoring Info */}
            <div className="grid-4" style={{ marginTop: '1.5rem' }}>
                {[
                    { emoji: '📚', label: 'Academic', weight: '40%', desc: 'CGPA & exam scores', color: '#8b5cf6' },
                    { emoji: '💻', label: 'Technical', weight: '35%', desc: 'Projects, coding, skills', color: '#06b6d4' },
                    { emoji: '📋', label: 'Attendance', weight: '15%', desc: 'Class participation', color: '#10b981' },
                    { emoji: '🌐', label: 'Contributions', weight: '10%', desc: 'Open source, community', color: '#f59e0b' },
                ].map((item, i) => (
                    <div key={i} className={`card animate-slide-up stagger-${i + 5}`} style={{ textAlign: 'center', padding: '1.25rem' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: '0.35rem' }}>{item.emoji}</div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{item.label}</div>
                        <div style={{ fontSize: '1.1rem', fontWeight: 800, color: item.color, marginTop: '0.1rem' }}>{item.weight}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{item.desc}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
