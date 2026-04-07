from models.user_model import check_user

def login_user(data):
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return {"status": "error", "message": "Missing fields"}

    user = check_user(email, password)

    if user:
        return {
            "status": "success",
            "message": "Login successful"
        }
    else:
        return {
            "status": "error",
            "message": "Invalid credentials"
        }