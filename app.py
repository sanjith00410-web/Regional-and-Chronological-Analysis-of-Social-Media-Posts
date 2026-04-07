from flask import Flask, request, jsonify
from flasgger import Swagger
from flask_cors import CORS
import pyodbc

app = Flask(__name__)
CORS(app)

# ✅ Swagger
swagger = Swagger(app)

# ✅ Database connection
def get_connection():
    try:
        conn = pyodbc.connect(
            "DRIVER={ODBC Driver 17 for SQL Server};"
            "SERVER=localhost;"
            "DATABASE=social_media_analysis;"
            "Trusted_Connection=yes;"
        )
        return conn
    except Exception as e:
        print("DB Error:", e)
        return None


# ✅ HOME
@app.route("/")
def home():
    return "Backend is running"


# ✅ TEST API
@app.route("/test")
def test():
    """
    Test API
    ---
    responses:
      200:
        description: Test successful
    """
    return {"message": "Swagger working"}


# ✅ LOGIN (CHECK FROM DB)
@app.route("/login", methods=["POST"])
def login():
    """
    Login API
    ---
    parameters:
      - name: body
        in: body
        required: true
        schema:
          type: object
          properties:
            email:
              type: string
            password:
              type: string
    responses:
      200:
        description: Login result
    """
    data = request.json
    email = data.get("email")
    password = data.get("password")

    conn = get_connection()
    if conn is None:
        return {"status": "error", "message": "DB connection failed"}

    cursor = conn.cursor()

    query = "SELECT * FROM users WHERE email=? AND password=?"
    cursor.execute(query, (email, password))

    user = cursor.fetchone()
    conn.close()

    if user:
        return {"status": "success", "message": "Login successful"}
    else:
        return {"status": "error", "message": "Invalid credentials"}


# ✅ GET USERS
@app.route("/users", methods=["GET"])
def get_users():
    """
    Get all users
    ---
    responses:
      200:
        description: List of users
    """
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT email FROM users")
    rows = cursor.fetchall()
    conn.close()

    users = [{"email": row[0]} for row in rows]

    return {"users": users}


# ✅ UPDATE USER
@app.route("/update-user", methods=["PUT"])
def update_user():
    """
    Update user
    ---
    parameters:
      - name: body
        in: body
        required: true
        schema:
          type: object
          properties:
            email:
              type: string
            new_password:
              type: string
    responses:
      200:
        description: Update result
    """
    data = request.json
    email = data.get("email")
    new_password = data.get("new_password")

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE users SET password=? WHERE email=?",
        (new_password, email)
    )
    conn.commit()
    conn.close()

    return {"message": "User updated successfully"}


# ✅ DELETE USER
@app.route("/delete-user", methods=["DELETE"])
def delete_user():
    """
    Delete user
    ---
    parameters:
      - name: email
        in: query
        type: string
        required: true
    responses:
      200:
        description: Delete result
    """
    email = request.args.get("email")

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM users WHERE email=?", (email,))
    conn.commit()
    conn.close()

    return {"message": "User deleted successfully"}


if __name__ == "__main__":
    app.run(debug=True)