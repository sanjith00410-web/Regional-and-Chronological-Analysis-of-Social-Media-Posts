import pyodbc
from config import DB_CONFIG

def get_connection():
    try:
        conn = pyodbc.connect(
            f"DRIVER={{{DB_CONFIG['driver']}}};"
            f"SERVER={DB_CONFIG['localhost\SQLEXPRESS']};"
            f"DATABASE={DB_CONFIG['database']};"
            f"Trusted_Connection={DB_CONFIG['trusted_connection']};"
        )
        return conn
    except Exception as e:
        print("Database error:", e)
        return None