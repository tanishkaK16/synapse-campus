from flask import Blueprint, request, jsonify
from models.attendance import mark_attendance, get_all_attendance, get_attendance_stats, get_attendance_by_subject

attendance_bp = Blueprint('attendance', __name__)


@attendance_bp.route('/mark', methods=['POST'])
def mark():
    data = request.get_json()
    if not data or 'student_id' not in data or 'subject' not in data:
        return jsonify({'error': 'student_id and subject required'}), 400

    record = mark_attendance(data['student_id'], data['subject'])
    return jsonify({'message': 'Attendance marked', 'record': record}), 201


@attendance_bp.route('/all', methods=['GET'])
def get_all():
    subject = request.args.get('subject')
    if subject:
        records = get_attendance_by_subject(subject)
    else:
        records = get_all_attendance()
    return jsonify(records)


@attendance_bp.route('/stats', methods=['GET'])
def stats():
    return jsonify(get_attendance_stats())
