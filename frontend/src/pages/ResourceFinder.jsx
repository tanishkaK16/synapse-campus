import { useState, useEffect } from 'react';
import { HiOutlineSearch, HiOutlineLocationMarker, HiOutlineClock, HiOutlineOfficeBuilding } from 'react-icons/hi';
import { searchResources } from '../services/api';

export default function ResourceFinder() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Load all resources on mount
        searchResources('')
            .then((r) => setResults(r.data))
            .catch(() => { });
    }, []);

    const handleSearch = async () => {
        setLoading(true);
        try {
            const r = await searchResources(query);
            setResults(r.data);
        } catch {
            setResults([]);
        }
        setLoading(false);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSearch();
    };

    const iconColors = [
        '#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ef4444',
        '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#6366f1',
    ];

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1 className="page-title">Resource Finder</h1>
                <p className="page-subtitle">Search campus labs, facilities, and locations</p>
            </div>

            {/* Search Bar */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <HiOutlineSearch
                            style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--text-muted)',
                                fontSize: '1.1rem',
                            }}
                        />
                        <input
                            className="input"
                            type="text"
                            placeholder="Search for labs, libraries, cafeteria..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={handleKeyDown}
                            style={{ paddingLeft: '2.75rem', height: '48px', fontSize: '0.95rem' }}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={handleSearch} style={{ height: '48px', padding: '0 1.5rem' }}>
                        Search
                    </button>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    Searching...
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
                    {results.map((r, i) => (
                        <div key={r.id || i} className="resource-card">
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <div
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: 'var(--radius-lg)',
                                        background: `${iconColors[i % iconColors.length]}15`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}
                                >
                                    <HiOutlineOfficeBuilding style={{ fontSize: '1.25rem', color: iconColors[i % iconColors.length] }} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                                        {r.name}
                                    </h3>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                            <HiOutlineLocationMarker style={{ flexShrink: 0 }} />
                                            <span>{r.location} — {r.floor}</span>
                                        </div>
                                        {r.timings && (
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                <HiOutlineClock style={{ flexShrink: 0 }} />
                                                <span>{r.timings}</span>
                                            </div>
                                        )}
                                    </div>
                                    {r.description && (
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
                                            {r.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {results.length === 0 && (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                            No resources found. Try a different search term.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
