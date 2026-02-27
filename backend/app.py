import os
import sqlite3
from flask import Flask, g
from flask_cors import CORS
from config import Config


def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(Config.DATABASE)
        g.db.row_factory = sqlite3.Row
        g.db.execute("PRAGMA foreign_keys = ON")
    return g.db


def close_db(e=None):
    db = g.pop('db', None)
    if db is not None:
        db.close()


def init_db(app):
    db_dir = os.path.dirname(Config.DATABASE)
    if db_dir:
        os.makedirs(db_dir, exist_ok=True)
    with app.app_context():
        db = get_db()
        db.executescript('''
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'student',
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS attendance (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                student_id INTEGER NOT NULL,
                subject TEXT NOT NULL,
                date TEXT NOT NULL,
                FOREIGN KEY (student_id) REFERENCES users(id)
            );

            CREATE TABLE IF NOT EXISTS equipment (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                status TEXT NOT NULL DEFAULT 'available',
                issued_to TEXT
            );

            CREATE TABLE IF NOT EXISTS resources (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                location TEXT NOT NULL,
                floor TEXT NOT NULL,
                description TEXT,
                timings TEXT
            );

            CREATE TABLE IF NOT EXISTS timetable (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                subject TEXT NOT NULL,
                slot TEXT NOT NULL,
                faculty TEXT NOT NULL,
                day TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS announcements (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                message TEXT NOT NULL,
                priority TEXT NOT NULL DEFAULT 'info',
                author TEXT NOT NULL DEFAULT 'Admin',
                created_at TEXT NOT NULL
            );
        ''')
        db.commit()

        # Auto-seed on Vercel cold starts when the DB is freshly created
        user_count = db.execute('SELECT COUNT(*) FROM users').fetchone()[0]
        if user_count == 0:
            _seed_demo_data(db)


def _seed_demo_data(db):
    """Seed demo data into a fresh database (used on Vercel cold starts)."""
    import random
    random.seed(42)

    # Users
    users = [
        ('Aarav Sharma', 'student', 'aarav@campus.edu', 'password123'),
        ('Priya Patel', 'student', 'priya@campus.edu', 'password123'),
        ('Rahul Kulkarni', 'student', 'rahul@campus.edu', 'password123'),
        ('Sneha Deshmukh', 'student', 'sneha@campus.edu', 'password123'),
        ('Vikram Joshi', 'student', 'vikram@campus.edu', 'password123'),
        ('Ananya Mehta', 'student', 'ananya@campus.edu', 'password123'),
        ('Rohan Gupta', 'student', 'rohan@campus.edu', 'password123'),
        ('Kavya Singh', 'student', 'kavya@campus.edu', 'password123'),
        ('Arjun Verma', 'student', 'arjun@campus.edu', 'password123'),
        ('Tanvi Rao', 'student', 'tanvi@campus.edu', 'password123'),
        ('Admin User', 'admin', 'admin@campus.edu', 'admin123'),
    ]
    db.executemany('INSERT INTO users (name, role, email, password_hash) VALUES (?, ?, ?, ?)', users)

    # Attendance
    subjects = ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning']
    dates = [
        '2026-02-20 09:15:00', '2026-02-20 10:20:00', '2026-02-20 11:30:00',
        '2026-02-21 09:10:00', '2026-02-21 10:25:00', '2026-02-21 11:35:00',
        '2026-02-22 09:05:00', '2026-02-22 10:15:00',
        '2026-02-24 09:20:00', '2026-02-24 10:30:00', '2026-02-24 11:40:00',
        '2026-02-25 09:15:00', '2026-02-25 10:20:00',
        '2026-02-26 09:10:00', '2026-02-26 10:25:00', '2026-02-26 11:30:00',
    ]
    for date in dates:
        subject = random.choice(subjects)
        for student_id in range(1, 11):
            if random.random() > 0.25:
                db.execute('INSERT INTO attendance (student_id, subject, date) VALUES (?, ?, ?)',
                           (student_id, subject, date))

    # Equipment
    equipment = [
        ('Oscilloscope', 'available', None), ('Function Generator', 'issued', 'Rahul Kulkarni'),
        ('Multimeter', 'available', None), ('Logic Analyzer', 'available', None),
        ('Signal Generator', 'issued', 'Priya Patel'), ('Soldering Station', 'available', None),
        ('Power Supply Unit', 'available', None), ('Arduino Kit', 'issued', 'Aarav Sharma'),
        ('Raspberry Pi Kit', 'available', None), ('Spectrum Analyzer', 'available', None),
        ('Network Analyzer', 'issued', 'Sneha Deshmukh'), ('DSP Trainer Kit', 'available', None),
        ('Microprocessor Kit (8085)', 'available', None), ('Breadboard Kit', 'available', None),
        ('Digital Storage Oscilloscope', 'issued', 'Vikram Joshi'),
    ]
    db.executemany('INSERT INTO equipment (name, status, issued_to) VALUES (?, ?, ?)', equipment)

    # Resources
    resources = [
        ('Electronics Lab', 'Block A', '2nd Floor', 'Fully equipped electronics laboratory', '9:00 AM - 5:00 PM'),
        ('Computer Science Lab', 'Block B', '1st Floor', 'Modern CS lab with 50 systems', '8:00 AM - 8:00 PM'),
        ('Central Library', 'Main Building', 'Ground Floor', 'Over 50,000 books and digital resources', '7:00 AM - 10:00 PM'),
        ('Seminar Hall', 'Block C', '3rd Floor', 'Capacity 200, projector, sound system', '9:00 AM - 6:00 PM'),
        ('Physics Lab', 'Block A', '1st Floor', 'Optics, mechanics, modern physics equipment', '9:00 AM - 5:00 PM'),
        ('Workshop', 'Block D', 'Ground Floor', 'Machine shop, carpentry, welding sections', '9:00 AM - 4:00 PM'),
        ('Communication Lab', 'Block B', '2nd Floor', 'Antenna trainers, microwave bench', '9:00 AM - 5:00 PM'),
        ('Cafeteria', 'Student Center', 'Ground Floor', 'Multi-cuisine food court', '7:30 AM - 9:00 PM'),
        ('Sports Complex', 'Campus South', 'Ground Floor', 'Indoor badminton, TT, gym', '6:00 AM - 8:00 PM'),
        ('Auditorium', 'Main Building', '1st Floor', 'Capacity 500, full AV setup', 'By reservation'),
    ]
    db.executemany('INSERT INTO resources (name, location, floor, description, timings) VALUES (?, ?, ?, ?, ?)', resources)

    # Timetable
    timetable = [
        ('Data Structures', '9:00-10:00', 'Dr. Sharma', 'Monday'),
        ('DBMS', '10:00-11:00', 'Prof. Patel', 'Monday'),
        ('Operating Systems', '11:00-12:00', 'Dr. Kulkarni', 'Monday'),
        ('Computer Networks', '2:00-3:00', 'Prof. Deshmukh', 'Monday'),
        ('Machine Learning', '3:00-4:00', 'Dr. Joshi', 'Monday'),
        ('DBMS', '9:00-10:00', 'Prof. Patel', 'Tuesday'),
        ('Data Structures', '10:00-11:00', 'Dr. Sharma', 'Tuesday'),
        ('Machine Learning', '11:00-12:00', 'Dr. Joshi', 'Tuesday'),
        ('Operating Systems', '2:00-3:00', 'Dr. Kulkarni', 'Tuesday'),
        ('Computer Networks', '9:00-10:00', 'Prof. Deshmukh', 'Wednesday'),
        ('Operating Systems', '10:00-11:00', 'Dr. Kulkarni', 'Wednesday'),
        ('Data Structures', '11:00-12:00', 'Dr. Sharma', 'Wednesday'),
        ('DBMS', '2:00-3:00', 'Prof. Patel', 'Wednesday'),
        ('Machine Learning', '3:00-4:00', 'Dr. Joshi', 'Wednesday'),
        ('Machine Learning', '9:00-10:00', 'Dr. Joshi', 'Thursday'),
        ('Computer Networks', '10:00-11:00', 'Prof. Deshmukh', 'Thursday'),
        ('DBMS', '11:00-12:00', 'Prof. Patel', 'Thursday'),
        ('Data Structures', '2:00-3:00', 'Dr. Sharma', 'Thursday'),
        ('Operating Systems', '9:00-10:00', 'Dr. Kulkarni', 'Friday'),
        ('Machine Learning', '10:00-11:00', 'Dr. Joshi', 'Friday'),
        ('Computer Networks', '11:00-12:00', 'Prof. Deshmukh', 'Friday'),
        ('Data Structures', '2:00-3:00', 'Dr. Sharma', 'Friday'),
        ('DBMS', '3:00-4:00', 'Prof. Patel', 'Friday'),
    ]
    db.executemany('INSERT INTO timetable (subject, slot, faculty, day) VALUES (?, ?, ?, ?)', timetable)

    db.commit()


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    app.teardown_appcontext(close_db)
    init_db(app)

    from routes.auth_routes import auth_bp
    from routes.attendance_routes import attendance_bp
    from routes.equipment_routes import equipment_bp
    from routes.ai_routes import ai_bp
    from routes.timetable_routes import timetable_bp
    from routes.admin_routes import admin_bp

    app.register_blueprint(auth_bp, url_prefix='/api/v1/auth')
    app.register_blueprint(attendance_bp, url_prefix='/api/v1/attendance')
    app.register_blueprint(equipment_bp, url_prefix='/api/v1/equipment')
    app.register_blueprint(ai_bp, url_prefix='/api/v1/ai')
    app.register_blueprint(timetable_bp, url_prefix='/api/v1')
    app.register_blueprint(admin_bp, url_prefix='/api/v1/admin')

    @app.route('/api/v1/health')
    def health():
        return {'status': 'ok', 'message': 'Synapse Campus API is running'}

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5001)
