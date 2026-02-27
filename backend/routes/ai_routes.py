from flask import Blueprint, request, jsonify
from services.ai_service import get_ai_response

ai_bp = Blueprint('ai', __name__)


@ai_bp.route('/doubt', methods=['POST'])
def solve_doubt():
    data = request.get_json()
    if not data or 'question' not in data:
        return jsonify({'error': 'question is required'}), 400

    answer = get_ai_response(data['question'])
    return jsonify({'question': data['question'], 'answer': answer})
