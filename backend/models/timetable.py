from app import get_db


def get_all_timetable():
    db = get_db()
    return [dict(row) for row in db.execute('SELECT * FROM timetable ORDER BY day, slot').fetchall()]


def get_timetable_by_day(day):
    db = get_db()
    rows = db.execute('SELECT * FROM timetable WHERE day = ? ORDER BY slot', (day,)).fetchall()
    return [dict(row) for row in rows]


def add_timetable_entry(subject, slot, faculty, day):
    db = get_db()
    db.execute(
        'INSERT INTO timetable (subject, slot, faculty, day) VALUES (?, ?, ?, ?)',
        (subject, slot, faculty, day)
    )
    db.commit()


def get_all_resources():
    db = get_db()
    return [dict(row) for row in db.execute('SELECT * FROM resources').fetchall()]


def search_resources(query):
    db = get_db()
    rows = db.execute(
        'SELECT * FROM resources WHERE name LIKE ? OR location LIKE ? OR description LIKE ?',
        (f'%{query}%', f'%{query}%', f'%{query}%')
    ).fetchall()
    return [dict(row) for row in rows]
