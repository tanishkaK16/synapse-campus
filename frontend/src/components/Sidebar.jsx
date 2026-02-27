import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    HiOutlineViewGrid,
    HiOutlineClipboardCheck,
    HiOutlineCube,
    HiOutlineLocationMarker,
    HiOutlineChatAlt2,
    HiOutlineCalendar,
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
    HiOutlineShieldCheck,
    HiOutlineSpeakerphone,
    HiOutlineClock,
    HiOutlineLightBulb,
    HiOutlineTrendingUp,
} from 'react-icons/hi';

const studentNavItems = [
    { path: '/', label: 'Dashboard', icon: HiOutlineViewGrid, emoji: '📊' },
    { path: '/attendance', label: 'Attendance', icon: HiOutlineClipboardCheck, emoji: '📋' },
    { path: '/equipment', label: 'Equipment', icon: HiOutlineCube, emoji: '🔧' },
    { path: '/resources', label: 'Resource Finder', icon: HiOutlineLocationMarker, emoji: '📍' },
    { path: '/ai-doubt', label: 'AI Assistant', icon: HiOutlineChatAlt2, emoji: '🤖' },
    { path: '/timetable', label: 'Timetable', icon: HiOutlineCalendar, emoji: '🗓️' },
    { path: '/study-timer', label: 'Study Timer', icon: HiOutlineClock, emoji: '⏱️' },
];

const communityNavItems = [
    { path: '/knowledge-hub', label: 'Knowledge Hub', icon: HiOutlineLightBulb, emoji: '💡' },
    { path: '/leaderboard', label: 'Leaderboard', icon: HiOutlineTrendingUp, emoji: '🏆' },
];

const adminNavItems = [
    { path: '/admin', label: 'Admin Panel', icon: HiOutlineShieldCheck, emoji: '🔐' },
    { path: '/announcements', label: 'Announcements', icon: HiOutlineSpeakerphone, emoji: '📢' },
];

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);

    const renderNavItem = (item, index) => (
        <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className="animate-slide-left"
            style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: collapsed ? '0.75rem' : '0.7rem 1rem',
                borderRadius: 'var(--radius-lg)',
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontWeight: isActive ? 600 : 450,
                color: isActive ? '#a78bfa' : 'var(--text-secondary)',
                background: isActive
                    ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.12), rgba(236, 72, 153, 0.06))'
                    : 'transparent',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                justifyContent: collapsed ? 'center' : 'flex-start',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                borderLeft: isActive ? '3px solid #a78bfa' : '3px solid transparent',
                animationDelay: `${index * 0.03}s`,
                animationFillMode: 'both',
            })}
        >
            {collapsed ? (
                <span style={{ fontSize: '1.2rem' }}>{item.emoji}</span>
            ) : (
                <>
                    <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{item.emoji}</span>
                    <span>{item.label}</span>
                </>
            )}
        </NavLink>
    );

    return (
        <aside
            style={{
                width: collapsed ? '72px' : '260px',
                background: 'var(--gradient-sidebar)',
                borderRight: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'width 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                position: 'sticky',
                top: 0,
                height: '100vh',
                overflow: 'hidden',
                zIndex: 50,
            }}
        >
            {/* Logo */}
            <div
                style={{
                    padding: collapsed ? '1.25rem 0.75rem' : '1.25rem 1.5rem',
                    borderBottom: '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    minHeight: '70px',
                }}
            >
                <div
                    className="animate-glow-pulse"
                    style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'linear-gradient(135deg, #8b5cf6, #ec4899, #06b6d4)',
                        backgroundSize: '200% 200%',
                        animation: 'gradientShift 3s ease-in-out infinite, glowPulse 3s ease-in-out infinite',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.15rem',
                        fontWeight: 900,
                        color: 'white',
                        flexShrink: 0,
                    }}
                >
                    S
                </div>
                {!collapsed && (
                    <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                            Synapse
                        </div>
                        <div style={{
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            background: 'linear-gradient(90deg, #a78bfa, #f472b6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginTop: '-2px',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                        }}>
                            Campus OS
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation */}
            <nav style={{ flex: 1, padding: '0.75rem 0.65rem', display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto' }}>
                {/* Main Nav */}
                {!collapsed && <div className="sidebar-section-label">🎓 Student</div>}
                {studentNavItems.map((item, i) => renderNavItem(item, i))}

                {/* Community */}
                {!collapsed && <div className="sidebar-section-label" style={{ marginTop: '0.5rem' }}>🌐 Community</div>}
                {communityNavItems.map((item, i) => renderNavItem(item, i + studentNavItems.length))}

                {/* Admin Section */}
                {!collapsed && <div className="sidebar-section-label" style={{ marginTop: '0.5rem' }}>⚙️ Staff</div>}
                {adminNavItems.map((item, i) => renderNavItem(item, i + studentNavItems.length + communityNavItems.length))}
            </nav>

            {/* User Role + Collapse */}
            <div style={{ padding: '0.5rem 0.65rem', borderTop: '1px solid var(--border-color)' }}>
                {!collapsed && (
                    <div style={{
                        padding: '0.5rem 0.75rem',
                        marginBottom: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                    }}>
                        <div style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.65rem',
                            fontWeight: 700,
                            color: 'white',
                        }}>
                            AU
                        </div>
                        <div>
                            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                Admin User
                            </div>
                            <span className="badge badge-admin" style={{ fontSize: '0.6rem', padding: '0.1rem 0.4rem' }}>
                                ADMIN
                            </span>
                        </div>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    style={{
                        width: '100%',
                        padding: '0.6rem',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        background: 'rgba(139, 92, 246, 0.06)',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all var(--transition-fast)',
                        fontFamily: 'inherit',
                    }}
                >
                    {collapsed ? <HiOutlineChevronRight /> : <HiOutlineChevronLeft />}
                </button>
            </div>
        </aside>
    );
}
