from flask import Blueprint, request, jsonify
from models.equipment import get_all_equipment, checkout_equipment, return_equipment, get_equipment_stats

equipment_bp = Blueprint('equipment', __name__)


@equipment_bp.route('/all', methods=['GET'])
def get_all():
    return jsonify(get_all_equipment())


@equipment_bp.route('/checkout', methods=['POST'])
def checkout():
    data = request.get_json()
    if not data or 'equipment_id' not in data or 'student' not in data:
        return jsonify({'error': 'equipment_id and student required'}), 400

    result, error = checkout_equipment(data['equipment_id'], data['student'])
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Equipment checked out', 'equipment': result})


@equipment_bp.route('/return', methods=['POST'])
def return_equip():
    data = request.get_json()
    if not data or 'equipment_id' not in data:
        return jsonify({'error': 'equipment_id required'}), 400

    result, error = return_equipment(data['equipment_id'])
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Equipment returned', 'equipment': result})


@equipment_bp.route('/stats', methods=['GET'])
def stats():
    return jsonify(get_equipment_stats())
