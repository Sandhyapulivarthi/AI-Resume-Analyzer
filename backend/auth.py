from flask import Blueprint, request, jsonify
from pymongo import MongoClient
from flask_bcrypt import Bcrypt
import jwt
import datetime
import certifi
import os
from dotenv import load_dotenv

load_dotenv()

auth = Blueprint("auth", __name__)

bcrypt = Bcrypt()


# MongoDB Connection
client = MongoClient(
    f"mongodb://sandhyapulivarthi6_db_user:{os.getenv('MONGODB_PASSWORD')}@ac-ro55stj-shard-00-00.ctvdjr9.mongodb.net:27017,ac-ro55stj-shard-00-01.ctvdjr9.mongodb.net:27017,ac-ro55stj-shard-00-02.ctvdjr9.mongodb.net:27017/?ssl=true&replicaSet=atlas-v9k3gd-shard-0&authSource=admin&appName=Cluster0",
    tlsCAFile=certifi.where()
)

db = client["resume_analyzer"]

users = db["users"]


SECRET_KEY = "resume_secret_key"


# Signup API
@auth.route("/signup", methods=["POST"])
def signup():

    data = request.json

    name = data.get("name")

    email = data.get("email")

    password = data.get("password")

    existing_user = users.find_one({
        "email": email
    })

    if existing_user:

        return jsonify({
            "message": "User already exists"
        })

    hashed_password = bcrypt.generate_password_hash(
        password
    ).decode("utf-8")

    users.insert_one({
        "name": name,
        "email": email,
        "password": hashed_password
    })

    return jsonify({
        "message": "Signup successful"
    })


# Login API
@auth.route("/login", methods=["POST"])
def login():

    data = request.json

    email = data.get("email")

    password = data.get("password")

    user = users.find_one({
        "email": email
    })

    if not user:

        return jsonify({
            "message": "User not found"
        })

    if not bcrypt.check_password_hash(
        user["password"],
        password
    ):

        return jsonify({
            "message": "Invalid password"
        })

    token = jwt.encode(
        {
            "email": email,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        },
        SECRET_KEY,
        algorithm="HS256"
    )

    return jsonify({
        "message": "Login successful",
        "token": token
    })