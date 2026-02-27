import axios from 'axios';

const API = axios.create({
    baseURL: '/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// ============ Auth ============
export const login = (email, password) =>
    API.post('/auth/login', { email, password });

export const getUsers = () => API.get('/auth/users');

// ============ Attendance ============
export const markAttendance = (student_id, subject) =>
    API.post('/attendance/mark', { student_id, subject });

export const getAllAttendance = (subject) =>
    API.get('/attendance/all', { params: subject ? { subject } : {} });

export const getAttendanceStats = () => API.get('/attendance/stats');

// ============ Equipment ============
export const getAllEquipment = () => API.get('/equipment/all');

export const checkoutEquipment = (equipment_id, student) =>
    API.post('/equipment/checkout', { equipment_id, student });

export const returnEquipment = (equipment_id) =>
    API.post('/equipment/return', { equipment_id });

export const getEquipmentStats = () => API.get('/equipment/stats');

// ============ AI Doubt ============
export const askDoubt = (question) =>
    API.post('/ai/doubt', { question });

// ============ Timetable ============
export const getTimetable = (day) =>
    API.get('/timetable/all', { params: day ? { day } : {} });

export const generateTimetable = (subjects) =>
    API.post('/timetable/generate', { subjects });

// ============ Resources ============
export const searchResources = (query) =>
    API.get('/resources/search', { params: { name: query } });

// ============ Announcements ============
export const getAnnouncements = () => API.get('/admin/announcements');

export const createAnnouncement = (title, message, priority) =>
    API.post('/admin/announcements', { title, message, priority });

// ============ Admin ============
export const getAdminStats = () => API.get('/admin/stats');

export default API;
