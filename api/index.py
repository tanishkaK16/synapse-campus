"""
Vercel Serverless Function entry point.
Wraps the Flask app for Vercel's Python runtime.
"""
import os
import sys

# Add the backend directory to Python path
backend_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'backend')
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

# Set Vercel environment marker
os.environ['VERCEL'] = '1'

from app import create_app

app = create_app()
