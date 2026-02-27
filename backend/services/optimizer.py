import random

SLOTS = ['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-1:00', '2:00-3:00', '3:00-4:00', '4:00-5:00']
DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
FACULTIES = [
    'Dr. Sharma', 'Prof. Patel', 'Dr. Kulkarni', 'Prof. Deshmukh',
    'Dr. Joshi', 'Prof. Mehta', 'Dr. Rao', 'Prof. Singh',
    'Dr. Gupta', 'Prof. Verma'
]


def generate_optimized_timetable(subjects):
    """Generate an optimized timetable distributing subjects evenly across the week."""
    schedule = []
    subject_count = len(subjects)

    if subject_count == 0:
        return schedule

    # Assign faculty to subjects
    faculty_map = {}
    for i, sub in enumerate(subjects):
        faculty_map[sub] = FACULTIES[i % len(FACULTIES)]

    # Distribute subjects across days
    for day in DAYS:
        # Each day gets a subset of subjects
        available_slots = SLOTS[:6]  # Skip last slot for flexibility
        random.shuffle(available_slots)

        # Each subject appears ~1-2 times per week
        day_subjects = []
        for i, sub in enumerate(subjects):
            if len(day_subjects) >= len(available_slots):
                break
            # Each subject appears on some days
            if hash(sub + day) % 3 != 0:  # Deterministic but varied
                day_subjects.append(sub)

        for i, sub in enumerate(day_subjects):
            if i < len(available_slots):
                schedule.append({
                    'subject': sub,
                    'slot': available_slots[i],
                    'faculty': faculty_map[sub],
                    'day': day
                })

    # Sort by day and slot
    day_order = {d: i for i, d in enumerate(DAYS)}
    schedule.sort(key=lambda x: (day_order.get(x['day'], 0), x['slot']))

    return schedule
