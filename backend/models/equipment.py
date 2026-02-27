from app import get_db


def get_all_equipment():
    db = get_db()
    return [dict(row) for row in db.execute('SELECT * FROM equipment').fetchall()]


def checkout_equipment(equipment_id, student_name):
    db = get_db()
    equip = db.execute('SELECT * FROM equipment WHERE id = ?', (equipment_id,)).fetchone()
    if not equip:
        return None, 'Equipment not found'
    if equip['status'] == 'issued':
        return None, 'Equipment already issued'
    db.execute(
        'UPDATE equipment SET status = "issued", issued_to = ? WHERE id = ?',
        (student_name, equipment_id)
    )
    db.commit()
    return {'id': equipment_id, 'status': 'issued', 'issued_to': student_name}, None


def return_equipment(equipment_id):
    db = get_db()
    equip = db.execute('SELECT * FROM equipment WHERE id = ?', (equipment_id,)).fetchone()
    if not equip:
        return None, 'Equipment not found'
    if equip['status'] == 'available':
        return None, 'Equipment is already available'
    db.execute(
        'UPDATE equipment SET status = "available", issued_to = NULL WHERE id = ?',
        (equipment_id,)
    )
    db.commit()
    return {'id': equipment_id, 'status': 'available'}, None


def get_equipment_stats():
    db = get_db()
    total = db.execute('SELECT COUNT(*) FROM equipment').fetchone()[0]
    available = db.execute('SELECT COUNT(*) FROM equipment WHERE status = "available"').fetchone()[0]
    issued = db.execute('SELECT COUNT(*) FROM equipment WHERE status = "issued"').fetchone()[0]
    return {'total': total, 'available': available, 'issued': issued}
