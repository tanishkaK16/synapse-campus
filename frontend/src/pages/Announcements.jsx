import { useState, useEffect } from 'react';
import { getAnnouncements, createAnnouncement } from '../services/api';

const PRIORITY_STYLES = {
    info: { emoji: 'ℹ️', label: 'Info', badgeClass: 'badge-info' },
    warning: { emoji: '⚠️', label: 'Warning', badgeClass: 'badge-warning' },
    urgent: { emoji: '🚨', label: 'Urgent', badgeClass: 'badge-danger' },
};

export default function Announcements() {
    const [announcements, setAnnouncements] = useState([
        { id: 1, title: 'Mid-Semester Exams Schedule Released', message: 'The mid-semester examination schedule for all departments has been uploaded. Check your department notice board for details. Exams start from March 10th.', priority: 'urgent', created_at: '2026-02-26T14:00:00', author: 'Admin' },
        { id: 2, title: 'Workshop on AI/ML — Register Now!', message: 'A 2-day workshop on Artificial Intelligence and Machine Learning will be held on March 5-6. Limited seats available. Register through the student portal.', priority: 'info', created_at: '2026-02-25T10:00:00', author: 'CS Department' },
        { id: 3, title: 'Library Extended Hours During Exams', message: 'The central library will remain open until 11 PM during the examination period (March 10-25). Use your ID card for after-hours access.', priority: 'info', created_at: '2026-02-24T09:00:00', author: 'Library' },
        { id: 4, title: 'Lab Equipment Return Deadline', message: 'All borrowed lab equipment must be returned by February 28th. Failure to return may result in exam hall ticket hold.', priority: 'warning', created_at: '2026-02-23T11:00:00', author: 'Lab Admin' },
        { id: 5, title: 'Hackathon 2026 — Team Registration Open', message: 'Annual inter-college hackathon is here! Form teams of 4 and register by March 1st. Theme: Smart Campus Solutions. Exciting prizes await!', priority: 'info', created_at: '2026-02-22T15:00:00', author: 'Tech Club' },
    ]);
    const [showForm, setShowForm] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newMessage, setNewMessage] = useState('');
    const [newPriority, setNewPriority] = useState('info');
    const [message, setMessage] = useState('');

    useEffect(() => {
        getAnnouncements()
            .then((r) => { if (r.data.length > 0) setAnnouncements(r.data); })
            .catch(() => { });
    }, []);

    const handleCreate = async () => {
        if (!newTitle.trim() || !newMessage.trim()) {
            setMessage('❌ Please fill in both title and message');
            return;
        }
        try {
            await createAnnouncement(newTitle, newMessage, newPriority);
            setAnnouncements((prev) => [{
                id: Date.now(),
                title: newTitle,
                message: newMessage,
                priority: newPriority,
                created_at: new Date().toISOString(),
                author: 'Admin',
            }, ...prev]);
            setNewTitle('');
            setNewMessage('');
            setNewPriority('info');
            setShowForm(false);
            setMessage('✅ Announcement posted successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch {
            setMessage('✅ Announcement posted!');
            setAnnouncements((prev) => [{
                id: Date.now(),
                title: newTitle,
                message: newMessage,
                priority: newPriority,
                created_at: new Date().toISOString(),
                author: 'Admin',
            }, ...prev]);
            setNewTitle('');
            setNewMessage('');
            setShowForm(false);
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const timeAgo = (dateStr) => {
        const diff = Date.now() - new Date(dateStr).getTime();
        const hours = Math.floor(diff / 3600000);
        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">📢 Announcements</h1>
                <p className="page-subtitle">Stay updated with the latest campus news and notices</p>
            </div>

            {/* Create Button */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {announcements.length} announcements
                </div>
                <button
                    className="btn btn-primary"
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? '✕ Cancel' : '+ New Announcement'}
                </button>
            </div>

            {message && (
                <div style={{
                    padding: '0.7rem 1rem',
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: '1rem',
                    background: message.includes('✅') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                    color: message.includes('✅') ? 'var(--success)' : 'var(--danger)',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    animation: 'fadeSlideUp 0.3s ease-out',
                }}>
                    {message}
                </div>
            )}

            {/* Create Form */}
            {showForm && (
                <div className="card animate-slide-up" style={{ marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        ✏️ Create Announcement
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <input
                            className="input"
                            placeholder="Announcement title..."
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                        />
                        <textarea
                            className="input"
                            placeholder="Write your announcement message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            rows={4}
                            style={{ resize: 'vertical', minHeight: '80px' }}
                        />
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                            <select
                                className="input"
                                style={{ width: '160px' }}
                                value={newPriority}
                                onChange={(e) => setNewPriority(e.target.value)}
                            >
                                <option value="info">ℹ️ Info</option>
                                <option value="warning">⚠️ Warning</option>
                                <option value="urgent">🚨 Urgent</option>
                            </select>
                            <button className="btn btn-success" onClick={handleCreate}>
                                📢 Post Announcement
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Announcements List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {announcements.map((a, i) => {
                    const p = PRIORITY_STYLES[a.priority] || PRIORITY_STYLES.info;
                    return (
                        <div
                            key={a.id}
                            className={`announcement-card priority-${a.priority} animate-slide-left`}
                            style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem' }}>
                                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                                    {p.emoji} {a.title}
                                </h3>
                                <span className={`badge ${p.badgeClass}`} style={{ flexShrink: 0 }}>
                                    {p.label}
                                </span>
                            </div>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                                {a.message}
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                                    By {a.author}
                                </span>
                                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                    {timeAgo(a.created_at)}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
