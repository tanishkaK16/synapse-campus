import random

# Comprehensive knowledge base for mock AI responses
KNOWLEDGE_BASE = {
    'ohm': {
        'answer': "**Ohm's Law** states that the current (I) flowing through a conductor is directly proportional to the voltage (V) across it, provided the temperature remains constant.\n\n**Formula:** V = I × R\n\nWhere:\n- V = Voltage (Volts)\n- I = Current (Amperes)\n- R = Resistance (Ohms)\n\n**Key Applications:**\n1. Circuit analysis and design\n2. Power calculations (P = V × I)\n3. Determining wire gauge requirements\n\n**Example:** If a 12V battery drives current through a 4Ω resistor, the current = 12/4 = 3A.",
        'keywords': ['ohm', 'resistance', 'voltage', 'current']
    },
    'data_structures': {
        'answer': "**Data Structures** are ways of organizing and storing data for efficient access and modification.\n\n**Linear Structures:**\n- **Array** — Fixed-size, O(1) access by index\n- **Linked List** — Dynamic size, O(n) access, O(1) insert/delete\n- **Stack** — LIFO (Last In, First Out)\n- **Queue** — FIFO (First In, First Out)\n\n**Non-Linear Structures:**\n- **Tree** — Hierarchical, Binary Search Tree gives O(log n) search\n- **Graph** — Nodes + Edges, used in maps, social networks\n- **Hash Table** — Key-value pairs, O(1) average lookup\n\n**Choosing the right structure depends on:**\n1. Access pattern (random vs sequential)\n2. Insert/delete frequency\n3. Memory constraints\n4. Search requirements",
        'keywords': ['data structure', 'array', 'linked list', 'stack', 'queue', 'tree', 'graph', 'hash']
    },
    'dbms': {
        'answer': "**DBMS (Database Management System)** is software that manages databases, providing an interface for storing, retrieving, and manipulating data.\n\n**Types:**\n- **Relational (RDBMS)** — MySQL, PostgreSQL, Oracle (uses SQL)\n- **NoSQL** — MongoDB, Redis, Cassandra\n- **NewSQL** — CockroachDB, Google Spanner\n\n**Key Concepts:**\n1. **ACID Properties** — Atomicity, Consistency, Isolation, Durability\n2. **Normalization** — 1NF, 2NF, 3NF, BCNF\n3. **SQL Operations** — SELECT, INSERT, UPDATE, DELETE, JOIN\n4. **Indexing** — B-Tree, Hash indexes for faster queries\n\n**Example Query:**\n```sql\nSELECT students.name, courses.title\nFROM students\nJOIN enrollments ON students.id = enrollments.student_id\nJOIN courses ON enrollments.course_id = courses.id;\n```",
        'keywords': ['dbms', 'database', 'sql', 'normalization', 'acid', 'relational']
    },
    'operating_system': {
        'answer': "**Operating System (OS)** is system software that manages hardware resources and provides services for application programs.\n\n**Core Functions:**\n1. **Process Management** — Scheduling, multitasking, context switching\n2. **Memory Management** — Virtual memory, paging, segmentation\n3. **File System** — Storage organization, access control\n4. **I/O Management** — Device drivers, buffering\n\n**Key Concepts:**\n- **Deadlock** — Circular wait among processes for resources\n- **Scheduling Algorithms** — FCFS, SJF, Round Robin, Priority\n- **Page Replacement** — FIFO, LRU, Optimal\n- **Semaphores & Mutex** — Synchronization primitives\n\n**Types:** Batch, Time-sharing, Real-time, Distributed, Embedded",
        'keywords': ['operating system', 'os', 'process', 'scheduling', 'memory management', 'deadlock']
    },
    'networking': {
        'answer': "**Computer Networking** is the practice of interconnecting computing devices to share resources and communicate.\n\n**OSI Model (7 Layers):**\n1. Physical → Bits over wire\n2. Data Link → Frames, MAC addresses\n3. Network → Packets, IP routing\n4. Transport → TCP/UDP, port numbers\n5. Session → Connection management\n6. Presentation → Encryption, compression\n7. Application → HTTP, FTP, SMTP\n\n**Key Protocols:**\n- **TCP** — Reliable, connection-oriented\n- **UDP** — Fast, connectionless\n- **HTTP/HTTPS** — Web communication\n- **DNS** — Domain name resolution\n\n**IP Addressing:** IPv4 (32-bit) vs IPv6 (128-bit)",
        'keywords': ['network', 'tcp', 'udp', 'osi', 'ip', 'protocol', 'http', 'dns']
    },
    'machine_learning': {
        'answer': "**Machine Learning (ML)** is a subset of AI where systems learn from data to improve performance without explicit programming.\n\n**Types:**\n1. **Supervised Learning** — Labeled data (Classification, Regression)\n2. **Unsupervised Learning** — Unlabeled data (Clustering, Dimensionality Reduction)\n3. **Reinforcement Learning** — Reward-based learning\n\n**Popular Algorithms:**\n- Linear/Logistic Regression\n- Decision Trees & Random Forest\n- Support Vector Machines (SVM)\n- Neural Networks & Deep Learning\n- K-Means Clustering\n\n**ML Pipeline:**\nData Collection → Preprocessing → Feature Engineering → Model Training → Evaluation → Deployment\n\n**Evaluation Metrics:** Accuracy, Precision, Recall, F1-Score, AUC-ROC",
        'keywords': ['machine learning', 'ml', 'ai', 'neural', 'supervised', 'unsupervised', 'deep learning', 'regression', 'classification']
    },
    'python': {
        'answer': "**Python** is a high-level, interpreted, general-purpose programming language known for readability and versatility.\n\n**Key Features:**\n- Dynamic typing\n- Automatic memory management (garbage collection)\n- Rich standard library\n- Support for OOP, functional, and procedural paradigms\n\n**Popular Libraries:**\n- **NumPy/Pandas** — Data science\n- **Flask/Django** — Web development\n- **TensorFlow/PyTorch** — Machine Learning\n- **OpenCV** — Computer Vision\n\n**Example:**\n```python\n# List comprehension\nsquares = [x**2 for x in range(10)]\n\n# Dictionary\nstudent = {'name': 'Alice', 'grade': 'A'}\n```",
        'keywords': ['python', 'programming', 'coding', 'language']
    },
    'algorithms': {
        'answer': "**Algorithms** are step-by-step procedures for solving computational problems.\n\n**Sorting Algorithms:**\n| Algorithm | Best | Average | Worst | Space |\n|-----------|------|---------|-------|-------|\n| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) |\n| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |\n| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) |\n\n**Searching:**\n- Linear Search — O(n)\n- Binary Search — O(log n) (requires sorted data)\n\n**Graph Algorithms:**\n- BFS/DFS — Traversal\n- Dijkstra's — Shortest path\n- Kruskal's/Prim's — Minimum spanning tree\n\n**Paradigms:** Divide & Conquer, Dynamic Programming, Greedy, Backtracking",
        'keywords': ['algorithm', 'sorting', 'searching', 'complexity', 'big o', 'dynamic programming', 'greedy']
    }
}

GENERIC_RESPONSES = [
    "That's an excellent question! Here's what I know:\n\n{topic} is a fundamental concept in computer science and engineering. It involves understanding core principles and applying them to solve real-world problems.\n\n**Key Points:**\n1. Start with the foundational theory\n2. Practice with hands-on examples\n3. Relate concepts to real-world applications\n4. Build projects to solidify understanding\n\nWould you like me to elaborate on any specific aspect?",
    "Great question about {topic}! Let me break it down:\n\n**Overview:**\nThis topic is essential for engineering students and covers both theoretical and practical aspects.\n\n**Study Tips:**\n- Review lecture notes and textbooks\n- Solve practice problems regularly\n- Discuss with peers and form study groups\n- Watch video tutorials for visual explanations\n\n**Resources:**\n- GeeksforGeeks, LeetCode, HackerRank\n- MIT OpenCourseWare\n- YouTube channels: Abdul Bari, Jenny's Lectures\n\nFeel free to ask more specific questions!"
]


def get_ai_response(question):
    question_lower = question.lower()

    # Check knowledge base
    for topic, data in KNOWLEDGE_BASE.items():
        for keyword in data['keywords']:
            if keyword in question_lower:
                return data['answer']

    # Generic response
    topic = question.strip().rstrip('?').split()[-3:] if len(question.split()) > 3 else question.strip().rstrip('?').split()
    topic_str = ' '.join(topic)
    return random.choice(GENERIC_RESPONSES).format(topic=topic_str)
