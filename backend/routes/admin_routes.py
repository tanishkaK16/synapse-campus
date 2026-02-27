from flask import Blueprint, request, jsonify
from datetime import datetime

admin_bp = Blueprint('admin', __name__)


@admin_bp.route('/announcements', methods=['GET'])
def get_announcements():
    from app import get_db
    db = get_db()
    rows = db.execute(
        'SELECT * FROM announcements ORDER BY created_at DESC'
    ).fetchall()
    return jsonify([dict(r) for r in rows])


@admin_bp.route('/announcements', methods=['POST'])
def create_announcement():
    data = request.get_json()
    if not data or 'title' not in data or 'message' not in data:
        return jsonify({'error': 'Title and message required'}), 400

    from app import get_db
    db = get_db()
    db.execute(
        'INSERT INTO announcements (title, message, priority, author, created_at) VALUES (?, ?, ?, ?, ?)',
        (
            data['title'],
            data['message'],
            data.get('priority', 'info'),
            data.get('author', 'Admin'),
            datetime.now().isoformat(),
        )
    )
    db.commit()
    return jsonify({'message': 'Announcement created successfully'}), 201


@admin_bp.route('/announcements/<int:ann_id>', methods=['DELETE'])
def delete_announcement(ann_id):
    from app import get_db
    db = get_db()
    db.execute('DELETE FROM announcements WHERE id = ?', (ann_id,))
    db.commit()
    return jsonify({'message': 'Announcement deleted'})


@admin_bp.route('/stats', methods=['GET'])
def admin_stats():
    from app import get_db
    db = get_db()

    total_students = db.execute(
        "SELECT COUNT(*) FROM users WHERE role = 'student'"
    ).fetchone()[0]

    total_attendance = db.execute(
        'SELECT COUNT(*) FROM attendance'
    ).fetchone()[0]

    total_equipment = db.execute(
        'SELECT COUNT(*) FROM equipment'
    ).fetchone()[0]

    issued_equipment = db.execute(
        "SELECT COUNT(*) FROM equipment WHERE status = 'issued'"
    ).fetchone()[0]

    total_announcements = db.execute(
        'SELECT COUNT(*) FROM announcements'
    ).fetchone()[0]

    return jsonify({
        'total_students': total_students,
        'total_attendance': total_attendance,
        'total_equipment': total_equipment,
        'issued_equipment': issued_equipment,
        'total_announcements': total_announcements,
    })
