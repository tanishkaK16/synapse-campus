from flask import Blueprint, request, jsonify
from models.timetable import get_all_timetable, get_timetable_by_day, search_resources, get_all_resources
from services.optimizer import generate_optimized_timetable

timetable_bp = Blueprint('timetable', __name__)


@timetable_bp.route('/timetable/all', methods=['GET'])
def get_all():
    day = request.args.get('day')
    if day:
        return jsonify(get_timetable_by_day(day))
    return jsonify(get_all_timetable())


@timetable_bp.route('/timetable/generate', methods=['POST'])
def generate():
    data = request.get_json()
    if not data or 'subjects' not in data:
        return jsonify({'error': 'subjects list required'}), 400

    schedule = generate_optimized_timetable(data['subjects'])
    return jsonify({'message': 'Timetable generated', 'schedule': schedule})


@timetable_bp.route('/resources/search', methods=['GET'])
def search():
    query = request.args.get('name', request.args.get('q', ''))
    if not query:
        return jsonify(get_all_resources())
    return jsonify(search_resources(query))
