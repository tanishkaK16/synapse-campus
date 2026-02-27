# Reminder service stub for future notification features

def get_upcoming_reminders(user_id):
    """Get upcoming reminders for a user."""
    return [
        {'type': 'assignment', 'message': 'DBMS Assignment due tomorrow', 'due': '2026-02-27'},
        {'type': 'class', 'message': 'Data Structures lecture at 10:00 AM', 'due': '2026-02-27'},
        {'type': 'equipment', 'message': 'Return Oscilloscope by Friday', 'due': '2026-02-28'},
    ]


def send_notification(user_id, message):
    """Stub: Send a notification to a user."""
    return {'status': 'sent', 'user_id': user_id, 'message': message}
