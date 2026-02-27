import { useState, useEffect } from 'react';
import { getAllEquipment, checkoutEquipment, returnEquipment } from '../services/api';

export default function Equipment() {
    const [equipment, setEquipment] = useState([]);
    const [checkoutName, setCheckoutName] = useState('');
    const [checkoutId, setCheckoutId] = useState(null);
    const [message, setMessage] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        getAllEquipment()
            .then((r) => setEquipment(r.data))
            .catch(() => { });
    };

    const handleCheckout = async (id) => {
        if (!checkoutName.trim()) {
            setMessage('❌ Enter student name');
            return;
        }
        try {
            await checkoutEquipment(id, checkoutName);
            setMessage('✅ Equipment checked out!');
            setCheckoutName('');
            setCheckoutId(null);
            loadData();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('❌ ' + (err.response?.data?.error || 'Failed'));
        }
    };

    const handleReturn = async (id) => {
        try {
            await returnEquipment(id);
            setMessage('✅ Equipment returned!');
            loadData();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('❌ ' + (err.response?.data?.error || 'Failed'));
        }
    };

    const filtered = equipment.filter((e) =>
        e.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Equipment Tracker</h1>
                <p className="page-subtitle">Manage lab equipment checkout and returns</p>
            </div>

            {/* Stats */}
            <div className="grid-4" style={{ marginBottom: '1.5rem' }}>
                <div className="stat-card green">
                    <div className="stat-icon green">✓</div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {equipment.filter((e) => e.status === 'available').length}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Available</div>
                    </div>
                </div>
                <div className="stat-card orange">
                    <div className="stat-icon orange">⤴</div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {equipment.filter((e) => e.status === 'issued').length}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Issued</div>
                    </div>
                </div>
                <div className="stat-card purple">
                    <div className="stat-icon purple">∑</div>
                    <div>
                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {equipment.length}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Devices</div>
                    </div>
                </div>
            </div>

            {message && (
                <div
                    style={{
                        padding: '0.625rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1rem',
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

            {/* Equipment Table */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        Equipment Inventory
                    </h3>
                    <input
                        className="input"
                        style={{ width: '250px' }}
                        placeholder="Search devices..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Device</th>
                                <th>Status</th>
                                <th>Issued To</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((e, i) => (
                                <tr key={e.id}>
                                    <td>{i + 1}</td>
                                    <td style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{e.name}</td>
                                    <td>
                                        <span className={`badge ${e.status === 'available' ? 'badge-available' : 'badge-issued'}`}>
                                            {e.status}
                                        </span>
                                    </td>
                                    <td>{e.issued_to || '—'}</td>
                                    <td>
                                        {e.status === 'available' ? (
                                            checkoutId === e.id ? (
                                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                    <input
                                                        className="input"
                                                        style={{ width: '140px', padding: '0.375rem 0.75rem' }}
                                                        placeholder="Student name"
                                                        value={checkoutName}
                                                        onChange={(ev) => setCheckoutName(ev.target.value)}
                                                        onKeyDown={(ev) => ev.key === 'Enter' && handleCheckout(e.id)}
                                                    />
                                                    <button
                                                        className="btn btn-success"
                                                        style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                                                        onClick={() => handleCheckout(e.id)}
                                                    >
                                                        Confirm
                                                    </button>
                                                    <button
                                                        className="btn btn-secondary"
                                                        style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                                                        onClick={() => setCheckoutId(null)}
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                                                    onClick={() => setCheckoutId(e.id)}
                                                >
                                                    Checkout
                                                </button>
                                            )
                                        ) : (
                                            <button
                                                className="btn btn-danger"
                                                style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}
                                                onClick={() => handleReturn(e.id)}
                                            >
                                                Return
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
