from app import get_db
from datetime import datetime


def mark_attendance(student_id, subject):
    db = get_db()
    date = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    db.execute(
        'INSERT INTO attendance (student_id, subject, date) VALUES (?, ?, ?)',
        (student_id, subject, date)
    )
    db.commit()
    return {'student_id': student_id, 'subject': subject, 'date': date}


def get_all_attendance():
    db = get_db()
    rows = db.execute('''
        SELECT a.id, a.student_id, u.name as student_name, a.subject, a.date
        FROM attendance a
        JOIN users u ON a.student_id = u.id
        ORDER BY a.date DESC
    ''').fetchall()
    return [dict(row) for row in rows]


def get_attendance_by_subject(subject):
    db = get_db()
    rows = db.execute('''
        SELECT a.id, a.student_id, u.name as student_name, a.subject, a.date
        FROM attendance a
        JOIN users u ON a.student_id = u.id
        WHERE a.subject = ?
        ORDER BY a.date DESC
    ''', (subject,)).fetchall()
    return [dict(row) for row in rows]


def get_attendance_stats():
    db = get_db()
    total_students = db.execute('SELECT COUNT(*) FROM users WHERE role = "student"').fetchone()[0]
    total_records = db.execute('SELECT COUNT(*) FROM attendance').fetchone()[0]
    subjects = db.execute('SELECT DISTINCT subject FROM attendance').fetchall()
    subject_counts = {}
    for s in subjects:
        count = db.execute('SELECT COUNT(*) FROM attendance WHERE subject = ?', (s[0],)).fetchone()[0]
        subject_counts[s[0]] = count
    return {
        'total_students': total_students,
        'total_records': total_records,
        'by_subject': subject_counts
    }
