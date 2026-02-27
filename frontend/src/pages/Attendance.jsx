import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { markAttendance, getAllAttendance, getUsers } from '../services/api';

const SUBJECTS = ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning'];

export default function Attendance() {
    const [records, setRecords] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0]);
    const [selectedStudent, setSelectedStudent] = useState('');
    const [filterSubject, setFilterSubject] = useState('');
    const [qrData, setQrData] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadData();
        getUsers()
            .then((r) => setUsers(r.data.filter((u) => u.role === 'student')))
            .catch(() => { });
    }, []);

    const loadData = () => {
        getAllAttendance(filterSubject)
            .then((r) => setRecords(r.data))
            .catch(() => { });
    };

    useEffect(() => {
        loadData();
    }, [filterSubject]);

    const handleMark = async () => {
        if (!selectedStudent) {
            setMessage('Please select a student');
            return;
        }
        try {
            await markAttendance(parseInt(selectedStudent), selectedSubject);
            setMessage('✅ Attendance marked successfully!');
            setQrData(`SYNAPSE-ATT|${selectedStudent}|${selectedSubject}|${new Date().toISOString()}`);
            loadData();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('❌ Failed to mark attendance');
        }
    };

    const generateQR = () => {
        const data = `SYNAPSE-CAMPUS|ATTENDANCE|${selectedSubject}|${new Date().toISOString()}`;
        setQrData(data);
    };

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Smart Attendance</h1>
                <p className="page-subtitle">QR-based attendance tracking with real-time updates</p>
            </div>

            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                {/* Mark Attendance */}
                <div className="card">
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                        Mark Attendance
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                                Subject
                            </label>
                            <select
                                className="input"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                            >
                                {SUBJECTS.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>
                                Student
                            </label>
                            <select
                                className="input"
                                value={selectedStudent}
                                onChange={(e) => setSelectedStudent(e.target.value)}
                            >
                                <option value="">Select student...</option>
                                {users.map((u) => (
                                    <option key={u.id} value={u.id}>{u.name}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <button className="btn btn-primary" onClick={handleMark}>
                                Mark Present
                            </button>
                            <button className="btn btn-secondary" onClick={generateQR}>
                                Generate QR
                            </button>
                        </div>

                        {message && (
                            <div
                                style={{
                                    padding: '0.625rem 1rem',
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
                </div>

                {/* QR Code */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)', alignSelf: 'flex-start' }}>
                        Attendance QR Code
                    </h3>
                    {qrData ? (
                        <div className="qr-container">
                            <QRCodeSVG value={qrData} size={180} level="H" />
                        </div>
                    ) : (
                        <div
                            style={{
                                height: '200px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--text-muted)',
                                fontSize: '0.85rem',
                            }}
                        >
                            Click &quot;Generate QR&quot; to create an attendance code
                        </div>
                    )}
                    {qrData && (
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>
                            Scan this code to mark attendance for <strong>{selectedSubject}</strong>
                        </p>
                    )}
                </div>
            </div>

            {/* Attendance Records Table */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        Attendance Records
                    </h3>
                    <select
                        className="input"
                        style={{ width: '200px' }}
                        value={filterSubject}
                        onChange={(e) => setFilterSubject(e.target.value)}
                    >
                        <option value="">All Subjects</option>
                        {SUBJECTS.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Student</th>
                                <th>Subject</th>
                                <th>Date & Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.slice(0, 20).map((r, i) => (
                                <tr key={r.id || i}>
                                    <td>{i + 1}</td>
                                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{r.student_name}</td>
                                    <td>
                                        <span className="badge badge-available">{r.subject}</span>
                                    </td>
                                    <td>{new Date(r.date).toLocaleString()}</td>
                                </tr>
                            ))}
                            {records.length === 0 && (
                                <tr>
                                    <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                                        No attendance records found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
