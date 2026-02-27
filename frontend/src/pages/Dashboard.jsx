import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    HiOutlineUserGroup,
    HiOutlineClipboardCheck,
    HiOutlineCube,
    HiOutlineAcademicCap,
} from 'react-icons/hi';
import DashboardCard from '../components/DashboardCard';
import { LineChart, BarChart, DoughnutChart } from '../components/Chart';
import { getAttendanceStats, getEquipmentStats } from '../services/api';

const QUOTES = [
    "Education is the passport to the future 🚀",
    "The expert in anything was once a beginner 💪",
    "Study hard, dream big, never give up 🌟",
    "Knowledge is power. Information is liberating 📚",
    "Believe you can and you're halfway there ✨",
];

export default function Dashboard() {
    const [attendanceStats, setAttendanceStats] = useState(null);
    const [equipmentStats, setEquipmentStats] = useState(null);

    useEffect(() => {
        getAttendanceStats().then((r) => setAttendanceStats(r.data)).catch(() => { });
        getEquipmentStats().then((r) => setEquipmentStats(r.data)).catch(() => { });
    }, []);

    const totalStudents = attendanceStats?.total_students || 10;
    const attendancePercent = attendanceStats
        ? Math.round((attendanceStats.total_records / (totalStudents * 16)) * 100)
        : 75;
    const activeEquipment = equipmentStats?.issued || 5;
    const pendingAssignments = 8;
    const quote = QUOTES[new Date().getDate() % QUOTES.length];

    const lineData = {
        labels: ['Feb 20', 'Feb 21', 'Feb 22', 'Feb 24', 'Feb 25', 'Feb 26'],
        datasets: [{
            label: 'Attendance',
            data: [78, 82, 71, 88, 85, attendancePercent],
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#8b5cf6',
            pointBorderColor: '#fff',
            pointBorderWidth: 2,
            pointRadius: 5,
        }],
    };

    const subjectData = attendanceStats?.by_subject || {};
    const barData = {
        labels: Object.keys(subjectData).length > 0
            ? Object.keys(subjectData)
            : ['Data Structures', 'DBMS', 'OS', 'Networks', 'ML'],
        datasets: [{
            label: 'Records',
            data: Object.keys(subjectData).length > 0
                ? Object.values(subjectData)
                : [24, 22, 20, 18, 21],
            backgroundColor: [
                'rgba(139, 92, 246, 0.75)',
                'rgba(6, 182, 212, 0.75)',
                'rgba(16, 185, 129, 0.75)',
                'rgba(236, 72, 153, 0.75)',
                'rgba(245, 158, 11, 0.75)',
            ],
            borderRadius: 8,
        }],
    };

    const doughnutData = {
        labels: ['Available', 'Issued'],
        datasets: [{
            data: [equipmentStats?.available || 10, equipmentStats?.issued || 5],
            backgroundColor: ['rgba(16, 185, 129, 0.8)', 'rgba(236, 72, 153, 0.8)'],
            borderColor: ['rgba(16, 185, 129, 1)', 'rgba(236, 72, 153, 1)'],
            borderWidth: 2,
        }],
    };

    const notifications = [
        { text: 'DBMS Assignment due tomorrow', type: 'warning', time: '2h ago' },
        { text: 'Data Structures lecture at 10:00 AM', type: 'info', time: '5h ago' },
        { text: 'Return Oscilloscope by Friday', type: 'danger', time: '1d ago' },
        { text: 'New ML lab worksheet uploaded', type: 'info', time: '1d ago' },
        { text: 'Timetable updated for next week', type: 'success', time: '2d ago' },
    ];

    const quickActions = [
        { label: 'Mark Attendance', emoji: '📋', path: '/attendance', color: '#8b5cf6' },
        { label: 'Ask AI', emoji: '🤖', path: '/ai-doubt', color: '#06b6d4' },
        { label: 'View Timetable', emoji: '🗓️', path: '/timetable', color: '#10b981' },
        { label: 'Find Resource', emoji: '📍', path: '/resources', color: '#ec4899' },
        { label: 'Study Timer', emoji: '⏱️', path: '/study-timer', color: '#f59e0b' },
        { label: 'Leaderboard', emoji: '🏆', path: '/leaderboard', color: '#ef4444' },
    ];

    return (
        <div>
            {/* Welcome Banner */}
            <div className="welcome-banner animate-slide-up stagger-1" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                            Welcome back! 👋
                        </h1>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            "{quote}"
                        </p>
                    </div>
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.25rem',
                    }}>
                        <div style={{
                            width: '72px',
                            height: '72px',
                            borderRadius: '50%',
                            background: `conic-gradient(#8b5cf6 ${attendancePercent * 3.6}deg, rgba(139, 92, 246, 0.15) 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <div style={{
                                width: '58px',
                                height: '58px',
                                borderRadius: '50%',
                                background: 'var(--bg-primary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 800,
                                fontSize: '1rem',
                                color: '#a78bfa',
                            }}>
                                {attendancePercent}%
                            </div>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Attendance</span>
                    </div>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                <div className="animate-slide-up stagger-2">
                    <DashboardCard
                        icon={<HiOutlineUserGroup />}
                        label="Total Students"
                        value={totalStudents}
                        trend="+12% this month"
                        color="purple"
                    />
                </div>
                <div className="animate-slide-up stagger-3">
                    <DashboardCard
                        icon={<HiOutlineClipboardCheck />}
                        label="Attendance %"
                        value={`${attendancePercent}%`}
                        trend="+3% vs last week"
                        color="cyan"
                    />
                </div>
                <div className="animate-slide-up stagger-4">
                    <DashboardCard
                        icon={<HiOutlineCube />}
                        label="Active Equipment"
                        value={activeEquipment}
                        trend={`${equipmentStats?.total || 15} total devices`}
                        color="green"
                    />
                </div>
                <div className="animate-slide-up stagger-5">
                    <DashboardCard
                        icon={<HiOutlineAcademicCap />}
                        label="Pending Tasks"
                        value={pendingAssignments}
                        trend="-2 from yesterday"
                        color="pink"
                    />
                </div>
            </div>

            {/* Quick Actions */}
            <div className="animate-slide-up stagger-6" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                    ⚡ Quick Actions
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem' }}>
                    {quickActions.map((a, i) => (
                        <Link key={i} to={a.path} className="quick-action-btn">
                            <span className="action-icon">{a.emoji}</span>
                            <span>{a.label}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                <div className="card animate-slide-up stagger-7">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        📈 Attendance Trend
                    </h3>
                    <LineChart data={lineData} height={260} />
                </div>
                <div className="card animate-slide-up stagger-8">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        📊 Subject-wise Attendance
                    </h3>
                    <BarChart data={barData} height={260} />
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid-2">
                <div className="card animate-slide-up">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        🔧 Equipment Status
                    </h3>
                    <DoughnutChart data={doughnutData} height={220} />
                </div>
                <div className="card animate-slide-up">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        🔔 Recent Notifications
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {notifications.map((n, i) => (
                            <div
                                key={i}
                                className={`notification-item type-${n.type} animate-slide-left`}
                                style={{ animationDelay: `${i * 0.05}s`, animationFillMode: 'both' }}
                            >
                                <span style={{ color: 'var(--text-secondary)' }}>{n.text}</span>
                                <span style={{ color: 'var(--text-muted)', fontSize: '0.72rem', flexShrink: 0, marginLeft: '1rem', fontWeight: 500 }}>
                                    {n.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
