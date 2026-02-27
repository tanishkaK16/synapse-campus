import { useState, useEffect } from 'react';
import {
    HiOutlineUserGroup,
    HiOutlineClipboardCheck,
    HiOutlineCube,
    HiOutlineSpeakerphone,
    HiOutlineSearch,
} from 'react-icons/hi';
import { getUsers, getAttendanceStats, getEquipmentStats, getAllEquipment } from '../services/api';
import { BarChart, DoughnutChart } from '../components/Chart';

export default function AdminPanel() {
    const [users, setUsers] = useState([]);
    const [attendanceStats, setAttendanceStats] = useState(null);
    const [equipmentStats, setEquipmentStats] = useState(null);
    const [equipment, setEquipment] = useState([]);
    const [searchUser, setSearchUser] = useState('');

    useEffect(() => {
        getUsers().then((r) => setUsers(r.data)).catch(() => { });
        getAttendanceStats().then((r) => setAttendanceStats(r.data)).catch(() => { });
        getEquipmentStats().then((r) => setEquipmentStats(r.data)).catch(() => { });
        getAllEquipment().then((r) => setEquipment(r.data)).catch(() => { });
    }, []);

    const students = users.filter((u) => u.role === 'student');
    const filteredStudents = students.filter((u) =>
        u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
        u.email.toLowerCase().includes(searchUser.toLowerCase())
    );

    const totalAttendance = attendanceStats?.total_records || 0;
    const subjectData = attendanceStats?.by_subject || {};

    const barData = {
        labels: Object.keys(subjectData).length > 0 ? Object.keys(subjectData) : ['DS', 'DBMS', 'OS', 'CN', 'ML'],
        datasets: [{
            label: 'Attendance Records',
            data: Object.keys(subjectData).length > 0 ? Object.values(subjectData) : [24, 22, 20, 18, 21],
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

    const equipDoughnut = {
        labels: ['Available', 'Issued'],
        datasets: [{
            data: [equipmentStats?.available || 10, equipmentStats?.issued || 5],
            backgroundColor: ['rgba(16, 185, 129, 0.8)', 'rgba(236, 72, 153, 0.8)'],
            borderColor: ['rgba(16, 185, 129, 1)', 'rgba(236, 72, 153, 1)'],
            borderWidth: 2,
        }],
    };

    return (
        <div>
            {/* Admin Header */}
            <div className="admin-header animate-slide-up">
                <h1 style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #a78bfa, #f472b6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '0.25rem',
                }}>
                    Admin Control Center
                </h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Manage students, track attendance, and oversee campus operations
                </p>
            </div>

            {/* Overview Stats */}
            <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                {[
                    { icon: <HiOutlineUserGroup />, label: 'Total Students', value: students.length, color: 'purple', emoji: '👥' },
                    { icon: <HiOutlineClipboardCheck />, label: 'Attendance Records', value: totalAttendance, color: 'cyan', emoji: '📋' },
                    { icon: <HiOutlineCube />, label: 'Equipment Items', value: equipment.length, color: 'green', emoji: '🔧' },
                    { icon: <HiOutlineSpeakerphone />, label: 'Active Notices', value: 3, color: 'pink', emoji: '📢' },
                ].map((s, i) => (
                    <div key={i} className={`stat-card ${s.color} animate-slide-up stagger-${i + 1}`}>
                        <div className={`stat-icon ${s.color}`} style={{ fontSize: '1.3rem' }}>{s.emoji}</div>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{s.value}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{s.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                <div className="card animate-slide-up">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        📊 Subject-wise Attendance
                    </h3>
                    <BarChart data={barData} height={240} />
                </div>
                <div className="card animate-slide-up">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        🔧 Equipment Utilization
                    </h3>
                    <DoughnutChart data={equipDoughnut} height={220} />
                </div>
            </div>

            {/* Student Management */}
            <div className="card animate-slide-up" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        👥 Student Directory
                    </h3>
                    <div style={{ position: 'relative', width: '260px' }}>
                        <HiOutlineSearch style={{
                            position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)',
                            color: 'var(--text-muted)', fontSize: '0.9rem'
                        }} />
                        <input
                            className="input"
                            placeholder="Search students..."
                            value={searchUser}
                            onChange={(e) => setSearchUser(e.target.value)}
                            style={{ paddingLeft: '2.25rem', fontSize: '0.82rem' }}
                        />
                    </div>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Student</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map((u, i) => (
                                <tr key={u.id} className="animate-slide-left" style={{ animationDelay: `${i * 0.03}s`, animationFillMode: 'both' }}>
                                    <td>{i + 1}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                            <div style={{
                                                width: '32px', height: '32px', borderRadius: '50%',
                                                background: `linear-gradient(135deg, ${['#8b5cf6', '#06b6d4', '#10b981', '#ec4899', '#f59e0b'][i % 5]}, ${['#ec4899', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981'][i % 5]})`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                fontSize: '0.7rem', fontWeight: 700, color: 'white', flexShrink: 0,
                                            }}>
                                                {u.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                                    <td><span className="badge badge-available">Student</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Equipment Overview */}
            <div className="card animate-slide-up">
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                    🔧 Equipment Inventory
                </h3>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Device</th>
                                <th>Status</th>
                                <th>Issued To</th>
                            </tr>
                        </thead>
                        <tbody>
                            {equipment.map((e, i) => (
                                <tr key={e.id}>
                                    <td>{i + 1}</td>
                                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{e.name}</td>
                                    <td>
                                        <span className={`badge ${e.status === 'available' ? 'badge-available' : 'badge-issued'}`}>
                                            {e.status === 'available' ? '✓ Available' : '⤴ Issued'}
                                        </span>
                                    </td>
                                    <td>{e.issued_to || '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
