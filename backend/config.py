import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

# On Vercel, the filesystem is read-only except /tmp
IS_VERCEL = os.environ.get('VERCEL', '') == '1'

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'synapse-campus-secret-key-2026')
    DATABASE = '/tmp/db.sqlite3' if IS_VERCEL else os.path.join(BASE_DIR, 'database', 'db.sqlite3')
    DEBUG = not IS_VERCEL
