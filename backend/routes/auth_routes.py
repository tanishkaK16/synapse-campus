from flask import Blueprint, request, jsonify
from models.user import get_user_by_email

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data or 'email' not in data or 'password' not in data:
        return jsonify({'error': 'Email and password required'}), 400

    user = get_user_by_email(data['email'])
    if not user:
        return jsonify({'error': 'User not found'}), 404

    # Simple password check (demo purposes)
    if user['password_hash'] != data['password']:
        return jsonify({'error': 'Invalid credentials'}), 401

    return jsonify({
        'message': 'Login successful',
        'user': {
            'id': user['id'],
            'name': user['name'],
            'role': user['role'],
            'email': user['email']
        }
    })


@auth_bp.route('/users', methods=['GET'])
def get_users():
    from models.user import get_all_users
    users = get_all_users()
    # Remove password hashes from response
    for u in users:
        u.pop('password_hash', None)
    return jsonify(users)
