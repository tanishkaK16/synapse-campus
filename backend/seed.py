"""
Seed script — populates the database with realistic demo data.
Run: python seed.py
"""

import os
import sys
import sqlite3

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
DB_PATH = os.path.join(BASE_DIR, 'database', 'db.sqlite3')


def seed():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)

    # Create tables first by importing app
    from app import create_app
    app = create_app()

    with app.app_context():
        from app import get_db
        db = get_db()

        # Clear existing data
        db.executescript('''
            DELETE FROM timetable;
            DELETE FROM resources;
            DELETE FROM equipment;
            DELETE FROM attendance;
            DELETE FROM users;
        ''')

        # --- USERS ---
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
        db.executemany(
            'INSERT INTO users (name, role, email, password_hash) VALUES (?, ?, ?, ?)',
            users
        )

        # --- ATTENDANCE ---
        subjects = ['Data Structures', 'DBMS', 'Operating Systems', 'Computer Networks', 'Machine Learning']
        dates = [
            '2026-02-20 09:15:00', '2026-02-20 10:20:00', '2026-02-20 11:30:00',
            '2026-02-21 09:10:00', '2026-02-21 10:25:00', '2026-02-21 11:35:00',
            '2026-02-22 09:05:00', '2026-02-22 10:15:00',
            '2026-02-24 09:20:00', '2026-02-24 10:30:00', '2026-02-24 11:40:00',
            '2026-02-25 09:15:00', '2026-02-25 10:20:00',
            '2026-02-26 09:10:00', '2026-02-26 10:25:00', '2026-02-26 11:30:00',
        ]
        attendance_records = []
        import random
        random.seed(42)
        for date in dates:
            subject = random.choice(subjects)
            # Random subset of students attended
            for student_id in range(1, 11):
                if random.random() > 0.25:  # 75% attendance rate
                    attendance_records.append((student_id, subject, date))

        db.executemany(
            'INSERT INTO attendance (student_id, subject, date) VALUES (?, ?, ?)',
            attendance_records
        )

        # --- EQUIPMENT ---
        equipment = [
            ('Oscilloscope', 'available', None),
            ('Function Generator', 'issued', 'Rahul Kulkarni'),
            ('Multimeter', 'available', None),
            ('Logic Analyzer', 'available', None),
            ('Signal Generator', 'issued', 'Priya Patel'),
            ('Soldering Station', 'available', None),
            ('Power Supply Unit', 'available', None),
            ('Arduino Kit', 'issued', 'Aarav Sharma'),
            ('Raspberry Pi Kit', 'available', None),
            ('Spectrum Analyzer', 'available', None),
            ('Network Analyzer', 'issued', 'Sneha Deshmukh'),
            ('DSP Trainer Kit', 'available', None),
            ('Microprocessor Kit (8085)', 'available', None),
            ('Breadboard Kit', 'available', None),
            ('Digital Storage Oscilloscope', 'issued', 'Vikram Joshi'),
        ]
        db.executemany(
            'INSERT INTO equipment (name, status, issued_to) VALUES (?, ?, ?)',
            equipment
        )

        # --- RESOURCES ---
        resources = [
            ('Electronics Lab', 'Block A', '2nd Floor', 'Fully equipped electronics laboratory with 30 workstations', '9:00 AM - 5:00 PM'),
            ('Computer Science Lab', 'Block B', '1st Floor', 'Modern CS lab with 50 systems running Ubuntu & Windows', '8:00 AM - 8:00 PM'),
            ('Central Library', 'Main Building', 'Ground Floor', 'Over 50,000 books, journals, and digital resources', '7:00 AM - 10:00 PM'),
            ('Seminar Hall', 'Block C', '3rd Floor', 'Capacity 200, projector, sound system, AC', '9:00 AM - 6:00 PM'),
            ('Physics Lab', 'Block A', '1st Floor', 'Optics, mechanics, and modern physics equipment', '9:00 AM - 5:00 PM'),
            ('Workshop', 'Block D', 'Ground Floor', 'Machine shop, carpentry, and welding sections', '9:00 AM - 4:00 PM'),
            ('Communication Lab', 'Block B', '2nd Floor', 'Antenna trainers, microwave bench, fiber optics', '9:00 AM - 5:00 PM'),
            ('Cafeteria', 'Student Center', 'Ground Floor', 'Multi-cuisine food court with 300 seating capacity', '7:30 AM - 9:00 PM'),
            ('Sports Complex', 'Campus South', 'Ground Floor', 'Indoor badminton, TT, gym, and outdoor cricket ground', '6:00 AM - 8:00 PM'),
            ('Auditorium', 'Main Building', '1st Floor', 'Capacity 500, stage, green room, full AV setup', 'By reservation'),
        ]
        db.executemany(
            'INSERT INTO resources (name, location, floor, description, timings) VALUES (?, ?, ?, ?, ?)',
            resources
        )

        # --- TIMETABLE ---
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
        db.executemany(
            'INSERT INTO timetable (subject, slot, faculty, day) VALUES (?, ?, ?, ?)',
            timetable
        )

        db.commit()
        print("✅ Database seeded successfully!")
        print(f"   → {len(users)} users")
        print(f"   → {len(attendance_records)} attendance records")
        print(f"   → {len(equipment)} equipment items")
        print(f"   → {len(resources)} campus resources")
        print(f"   → {len(timetable)} timetable entries")


if __name__ == '__main__':
    seed()
