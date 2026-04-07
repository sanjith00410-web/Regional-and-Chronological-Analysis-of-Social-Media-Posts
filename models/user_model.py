from db import get_connection

def check_user(email, password):
    conn = get_connection()

    if conn is None:
        return None

    try:
        cursor = conn.cursor()

        query = "SELECT * FROM users WHERE email=? AND password=?"
        cursor.execute(query, (email, password))

        user = cursor.fetchone()

        conn.close()
        return user

    except Exception as e:
        print("Query error:", e)
        return None