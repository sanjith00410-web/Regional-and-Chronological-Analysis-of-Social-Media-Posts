from flask import Blueprint, jsonify

auth_routes = Blueprint("auth_routes", __name__, url_prefix="/auth")

@auth_routes.route("/login")
def login():
    return jsonify({"message": "Login route working"})