from app import get_db


def get_all_users():
    db = get_db()
    return [dict(row) for row in db.execute('SELECT * FROM users').fetchall()]


def get_user_by_email(email):
    db = get_db()
    row = db.execute('SELECT * FROM users WHERE email = ?', (email,)).fetchone()
    return dict(row) if row else None


def get_user_by_id(user_id):
    db = get_db()
    row = db.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
    return dict(row) if row else None


def create_user(name, role, email, password_hash):
    db = get_db()
    db.execute(
        'INSERT INTO users (name, role, email, password_hash) VALUES (?, ?, ?, ?)',
        (name, role, email, password_hash)
    )
    db.commit()
