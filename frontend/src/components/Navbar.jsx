import { HiOutlineBell, HiOutlineSearch, HiOutlineMoon, HiOutlineSun, HiOutlineLogout, HiOutlineCog } from 'react-icons/hi';
import { useState, useEffect, useRef } from 'react';

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return { text: 'Good Morning', emoji: '☀️' };
    if (h < 17) return { text: 'Good Afternoon', emoji: '🌤️' };
    if (h < 21) return { text: 'Good Evening', emoji: '🌙' };
    return { text: 'Good Night', emoji: '🌟' };
}

export default function Navbar() {
    const [theme, setTheme] = useState('dark');
    const [searchQuery, setSearchQuery] = useState('');
    const [showProfile, setShowProfile] = useState(false);
    const [bellAnimate, setBellAnimate] = useState(false);
    const profileRef = useRef(null);
    const greeting = getGreeting();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    useEffect(() => {
        const interval = setInterval(() => {
            setBellAnimate(true);
            setTimeout(() => setBellAnimate(false), 1000);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClick = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    return (
        <header
            style={{
                height: '70px',
                borderBottom: '1px solid var(--border-color)',
                background: 'var(--bg-secondary)',
                backdropFilter: 'blur(16px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 2rem',
                position: 'sticky',
                top: 0,
                zIndex: 40,
            }}
        >
            {/* Gradient accent line */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #06b6d4, #8b5cf6)',
                backgroundSize: '200% 100%',
                animation: 'gradientShift 4s linear infinite',
            }} />

            {/* Greeting */}
            <div className="animate-slide-left" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div>
                    <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {greeting.emoji} {greeting.text}, Student!
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Ready to learn something awesome today?
                    </div>
                </div>
            </div>

            {/* Search */}
            <div style={{ position: 'relative', width: '280px' }}>
                <HiOutlineSearch
                    style={{
                        position: 'absolute',
                        left: '0.85rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--text-muted)',
                        fontSize: '1rem',
                    }}
                />
                <input
                    className="input"
                    type="text"
                    placeholder="Search anything... 🔍"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ paddingLeft: '2.5rem', borderRadius: 'var(--radius-full)', fontSize: '0.82rem' }}
                />
            </div>

            {/* Right Section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        background: 'rgba(139, 92, 246, 0.06)',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        transition: 'all var(--transition-spring)',
                        fontFamily: 'inherit',
                    }}
                    title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? <HiOutlineSun /> : <HiOutlineMoon />}
                </button>

                {/* Notifications */}
                <button
                    className={bellAnimate ? 'animate-bell-shake' : ''}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        background: 'rgba(139, 92, 246, 0.06)',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        position: 'relative',
                        transition: 'all var(--transition-fast)',
                        fontFamily: 'inherit',
                    }}
                >
                    <HiOutlineBell />
                    <span
                        style={{
                            position: 'absolute',
                            top: '6px',
                            right: '6px',
                            width: '9px',
                            height: '9px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #ef4444, #ec4899)',
                            boxShadow: '0 0 8px rgba(239, 68, 68, 0.5)',
                        }}
                    />
                </button>

                {/* User Avatar */}
                <div ref={profileRef} style={{ position: 'relative' }}>
                    <div
                        onClick={() => setShowProfile(!showProfile)}
                        style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.85rem',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'all var(--transition-spring)',
                            boxShadow: '0 2px 10px rgba(139, 92, 246, 0.3)',
                        }}
                    >
                        AU
                    </div>

                    {showProfile && (
                        <div className="profile-dropdown">
                            <div style={{
                                padding: '0.75rem',
                                borderBottom: '1px solid var(--border-color)',
                                marginBottom: '0.5rem',
                            }}>
                                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>Admin User</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>admin@campus.edu</div>
                                <span className="badge badge-admin" style={{ marginTop: '0.35rem', fontSize: '0.6rem' }}>ADMIN</span>
                            </div>
                            <button className="profile-dropdown-item">
                                <HiOutlineCog /> Settings
                            </button>
                            <button className="profile-dropdown-item" style={{ color: '#f87171' }}>
                                <HiOutlineLogout /> Log Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
