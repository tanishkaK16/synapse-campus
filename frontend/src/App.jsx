import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Equipment from './pages/Equipment';
import ResourceFinder from './pages/ResourceFinder';
import AIDoubt from './pages/AIDoubt';
import Timetable from './pages/Timetable';
import AdminPanel from './pages/AdminPanel';
import Announcements from './pages/Announcements';
import StudyTimer from './pages/StudyTimer';
import KnowledgeHub from './pages/KnowledgeHub';
import Leaderboard from './pages/Leaderboard';

export default function App() {
  return (
    <Router>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <Navbar />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/attendance" element={<Attendance />} />
              <Route path="/equipment" element={<Equipment />} />
              <Route path="/resources" element={<ResourceFinder />} />
              <Route path="/ai-doubt" element={<AIDoubt />} />
              <Route path="/timetable" element={<Timetable />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/announcements" element={<Announcements />} />
              <Route path="/study-timer" element={<StudyTimer />} />
              <Route path="/knowledge-hub" element={<KnowledgeHub />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}
