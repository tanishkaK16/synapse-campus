import { useState } from 'react';

const CATEGORIES = ['All', 'Experience', 'Project', 'Tip', 'Resource'];

const INITIAL_POSTS = [
    {
        id: 1,
        author: 'Rahul Kulkarni',
        year: 'Super Senior (4th Year)',
        avatar: 'RK',
        gradient: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
        category: 'experience',
        title: 'My Journey to Google — Interview Tips & Preparation Strategy',
        content: "After securing an internship at Google, here's what worked: 1) Master DSA fundamentals — do at least 300 LeetCode problems. 2) Build real projects, not tutorials. 3) Practice mock interviews. 4) Focus on system design for final rounds. The key is consistency — study 3-4 hours daily for 6 months.",
        tags: ['placement', 'google', 'dsa'],
        likes: 47,
        comments: 12,
        time: '2 hours ago',
    },
    {
        id: 2,
        author: 'Priya Patel',
        year: 'Senior (3rd Year)',
        avatar: 'PP',
        gradient: 'linear-gradient(135deg, #ec4899, #f59e0b)',
        category: 'project',
        title: 'Built a Smart Campus App — Full Stack with React + Flask',
        content: "Just completed our campus management system! Tech stack: React frontend, Flask backend, SQLite DB. Features include QR attendance, AI doubt solver, and an equipment tracker. Open source on GitHub — DM me for the link! Happy to help juniors who want to learn full-stack development.",
        tags: ['fullstack', 'react', 'project'],
        likes: 32,
        comments: 8,
        time: '5 hours ago',
    },
    {
        id: 3,
        author: 'Vikram Joshi',
        year: 'Super Senior (4th Year)',
        avatar: 'VJ',
        gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
        category: 'tip',
        title: '5 VS Code Extensions Every CS Student NEEDS',
        content: "1) Prettier — auto-format code. 2) GitLens — see git blame inline. 3) Thunder Client — REST API testing. 4) Error Lens — inline error display. 5) GitHub Copilot — AI pair programmer. These saved me hundreds of hours. Also, learn keyboard shortcuts — Ctrl+Shift+P is your best friend!",
        tags: ['vscode', 'tools', 'productivity'],
        likes: 56,
        comments: 15,
        time: '1 day ago',
    },
    {
        id: 4,
        author: 'Ananya Mehta',
        year: 'Senior (3rd Year)',
        avatar: 'AM',
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        category: 'resource',
        title: 'Free Resources to Learn Machine Learning in 2026',
        content: "Curated list of free ML resources: 1) Andrew Ng's Stanford CS229 lectures on YouTube. 2) fast.ai — practical deep learning course. 3) Kaggle — learn by competing. 4) Papers With Code — latest research. 5) Hugging Face docs — NLP & transformers. Start with Python basics + NumPy/Pandas first!",
        tags: ['ml', 'resources', 'learning'],
        likes: 41,
        comments: 7,
        time: '1 day ago',
    },
    {
        id: 5,
        author: 'Arjun Verma',
        year: 'Senior (3rd Year)',
        avatar: 'AV',
        gradient: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        category: 'experience',
        title: 'How I Managed CGPA + Competitive Programming + Open Source',
        content: "Time management is key: 1) Use Pomodoro technique (25 min focus, 5 min break). 2) Solve 2 CP problems daily. 3) Contribute to 1 open source project per month. 4) Attend all lectures (saves revision time). 5) Sleep 7+ hours — no all-nighters! I maintained 9.2 CGPA while being active in coding communities.",
        tags: ['timemanagement', 'cp', 'opensource'],
        likes: 63,
        comments: 19,
        time: '2 days ago',
    },
    {
        id: 6,
        author: 'Sneha Deshmukh',
        year: 'Super Senior (4th Year)',
        avatar: 'SD',
        gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
        category: 'tip',
        title: 'Surviving First Year Engineering — Honest Advice',
        content: "First year can be overwhelming, but here's the truth: 1) Focus on understanding concepts, not marks. 2) Start coding early — even if it's not in syllabus. 3) Join at least one club/committee. 4) Make friends from all branches. 5) Don't compare with toppers. Your pace is valid. 6) Enjoy the journey — you'll miss these days!",
        tags: ['firstyear', 'advice', 'college'],
        likes: 78,
        comments: 24,
        time: '3 days ago',
    },
];

export default function KnowledgeHub() {
    const [posts, setPosts] = useState(INITIAL_POSTS);
    const [activeCategory, setActiveCategory] = useState('All');
    const [showForm, setShowForm] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newContent, setNewContent] = useState('');
    const [newCategory, setNewCategory] = useState('tip');
    const [likedPosts, setLikedPosts] = useState(new Set());

    const filteredPosts = activeCategory === 'All'
        ? posts
        : posts.filter((p) => p.category.toLowerCase() === activeCategory.toLowerCase());

    const toggleLike = (id) => {
        setLikedPosts((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
                setPosts((p) => p.map((post) => post.id === id ? { ...post, likes: post.likes - 1 } : post));
            } else {
                next.add(id);
                setPosts((p) => p.map((post) => post.id === id ? { ...post, likes: post.likes + 1 } : post));
            }
            return next;
        });
    };

    const handlePost = () => {
        if (!newTitle.trim() || !newContent.trim()) return;
        const newPost = {
            id: Date.now(),
            author: 'You',
            year: 'Student',
            avatar: 'YO',
            gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
            category: newCategory,
            title: newTitle,
            content: newContent,
            tags: [],
            likes: 0,
            comments: 0,
            time: 'Just now',
        };
        setPosts([newPost, ...posts]);
        setNewTitle('');
        setNewContent('');
        setShowForm(false);
    };

    const CATEGORY_EMOJI = {
        experience: '💼',
        project: '🚀',
        tip: '💡',
        resource: '📚',
    };

    return (
        <div>
            <div className="page-header">
                <h1 className="page-title">💡 Knowledge Hub</h1>
                <p className="page-subtitle">Seniors share wisdom, juniors level up — learn from each other</p>
            </div>

            {/* Top bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {CATEGORIES.map((c) => (
                        <button
                            key={c}
                            className={`timer-mode-btn ${activeCategory === c ? 'active' : ''}`}
                            onClick={() => setActiveCategory(c)}
                            style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                        >
                            {c}
                        </button>
                    ))}
                </div>
                <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? '✕ Cancel' : '✍️ Share Knowledge'}
                </button>
            </div>

            {/* Create Form */}
            {showForm && (
                <div className="card animate-slide-up" style={{ marginBottom: '1.25rem' }}>
                    <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                        ✍️ Share Your Knowledge
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        <input className="input" placeholder="Title of your post..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                        <textarea
                            className="input"
                            placeholder="Share your experience, project, tip, or resource..."
                            value={newContent}
                            onChange={(e) => setNewContent(e.target.value)}
                            rows={4}
                            style={{ resize: 'vertical' }}
                        />
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <select className="input" style={{ width: '160px' }} value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                                <option value="experience">💼 Experience</option>
                                <option value="project">🚀 Project</option>
                                <option value="tip">💡 Tip</option>
                                <option value="resource">📚 Resource</option>
                            </select>
                            <button className="btn btn-success" onClick={handlePost}>📤 Post</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Posts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredPosts.map((post, i) => (
                    <div
                        key={post.id}
                        className="knowledge-card animate-slide-up"
                        style={{ animationDelay: `${i * 0.06}s`, animationFillMode: 'both' }}
                    >
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                            <div className="knowledge-avatar" style={{ background: post.gradient }}>
                                {post.avatar}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                        {post.author}
                                    </span>
                                    <span className={`knowledge-tag ${post.category}`}>
                                        {CATEGORY_EMOJI[post.category]} {post.category}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    {post.year} • {post.time}
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                            {post.title}
                        </h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                            {post.content}
                        </p>

                        {/* Tags */}
                        {post.tags.length > 0 && (
                            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        style={{
                                            fontSize: '0.7rem',
                                            padding: '0.15rem 0.5rem',
                                            borderRadius: 'var(--radius-full)',
                                            background: 'rgba(139, 92, 246, 0.08)',
                                            color: 'var(--text-muted)',
                                            fontWeight: 500,
                                        }}
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Actions */}
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                            <button
                                className={`like-btn ${likedPosts.has(post.id) ? 'liked' : ''}`}
                                onClick={() => toggleLike(post.id)}
                            >
                                {likedPosts.has(post.id) ? '❤️' : '🤍'} {post.likes}
                            </button>
                            <button className="like-btn">
                                💬 {post.comments}
                            </button>
                            <button className="like-btn">
                                🔗 Share
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
