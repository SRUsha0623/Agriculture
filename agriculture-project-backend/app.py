from flask import Flask, request, jsonify, send_from_directory
from flask_pymongo import PyMongo
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import os
from bson.objectid import ObjectId
from datetime import datetime

app = Flask(__name__)

# MongoDB configuration
app.config["MONGO_URI"] = "mongodb://localhost:27017/agriculture"
app.config["UPLOAD_FOLDER"] = "uploads"
mongo = PyMongo(app)

# Ensure the upload folder exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Enable CORS for all routes using Flask-CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# User registration
@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data or "username" not in data or "password" not in data or "role" not in data:
        return jsonify({"success": False, "message": "Missing required fields"}), 400

    existing_user = mongo.db.users.find_one({"username": data['username']})
    if existing_user:
        return jsonify({"success": False, "message": "Username already exists"}), 400

    hashed_password = generate_password_hash(data['password'])
    mongo.db.users.insert_one({
        "username": data['username'],
        "password": hashed_password,
        "role": data['role']
    })
    return jsonify({"success": True, "message": "Registration successful"}), 201

# User login
@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    if not data or "username" not in data or "password" not in data or "role" not in data:
        return jsonify({"success": False, "message": "Missing required fields"}), 400

    user = mongo.db.users.find_one({"username": data['username'], "role": data['role']})
    if user and check_password_hash(user['password'], data['password']):
        return jsonify({"success": True}), 200

    return jsonify({"success": False, "message": "Invalid username or password"}), 400

# Add machinery
@app.route('/api/add-machinery', methods=['POST'])
def add_machinery():
    try:
        name = request.form.get('name')
        type_ = request.form.get('type')
        availability = request.form.get('availability')
        price_per_day = request.form.get('pricePerDay')
        image = request.files.get('image')

        if not name or not type_ or not availability or not price_per_day:
            return jsonify({"error": "Missing required fields"}), 400

        if image:
            filename = secure_filename(image.filename)
            image_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            image.save(image_path)
        else:
            filename = None

        machinery_data = {
            "name": name,
            "type": type_,
            "availability": availability,
            "pricePerDay": price_per_day,
            "image": filename
        }

        mongo.db.machinery.insert_one(machinery_data)
        return jsonify({"message": "Machinery added successfully!"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get all machinery from database
@app.route('/api/get-machinery', methods=['GET'])
def get_machinery_from_db():
    try:
        machinery = mongo.db.machinery.find()
        machinery_list = [
            {
                "_id": str(item.get("_id", "")),
                "name": item.get("name", ""),
                "type": item.get("type", ""),
                "availability": item.get("availability", ""),
                "pricePerDay": item.get("pricePerDay", ""),
                "image": item.get("image", "")
            }
            for item in machinery
        ]
        return jsonify(machinery_list), 200
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

# Update machinery
@app.route('/api/update-machinery/<machinery_id>', methods=['PUT'])
def update_machinery(machinery_id):
    try:
        if not ObjectId.is_valid(machinery_id):
            return jsonify({"error": "Invalid machinery ID"}), 400

        machinery = mongo.db.machinery.find_one({"_id": ObjectId(machinery_id)})
        if not machinery:
            return jsonify({"error": "Machinery not found"}), 404

        name = request.form.get('name')
        type_ = request.form.get('type')
        availability = request.form.get('availability')
        price_per_day = request.form.get('pricePerDay')
        image = request.files.get('image')

        update_data = {}
        if name:
            update_data["name"] = name
        if type_:
            update_data["type"] = type_
        if availability:
            update_data["availability"] = availability
        if price_per_day:
            update_data["pricePerDay"] = price_per_day
        if image:
            filename = secure_filename(image.filename)
            image_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            image.save(image_path)
            update_data["image"] = filename

        if update_data:
            mongo.db.machinery.update_one({"_id": ObjectId(machinery_id)}, {"$set": update_data})

        return jsonify({"message": "Machinery updated successfully!"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Rent machinery
@app.route('/api/rent-machinery/<machinery_id>', methods=['POST'])
def rent_machinery(machinery_id):
    try:
        if not ObjectId.is_valid(machinery_id):
            return jsonify({"error": "Invalid machinery ID"}), 400

        machinery = mongo.db.machinery.find_one({"_id": ObjectId(machinery_id)})
        if not machinery:
            return jsonify({"error": "Machinery not found"}), 404

        renter_username = request.json.get('username')
        if not renter_username:
            return jsonify({"error": "Missing renter username"}), 400

        if machinery["availability"] == "rented":
            return jsonify({"error": "Machinery is already rented"}), 400

        rental_data = {
            "renter": renter_username,
            "rental_date": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        }

        mongo.db.machinery.update_one(
            {"_id": ObjectId(machinery_id)},
            {"$set": {"availability": "rented", "rental_info": rental_data}}
        )

        return jsonify({"message": f"Machinery rented successfully to {renter_username}"}), 200
    except Exception as e:
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

# Delete machinery
@app.route('/api/delete-machinery/<machinery_id>', methods=['DELETE'])
def delete_machinery(machinery_id):
    try:
        if not ObjectId.is_valid(machinery_id):
            return jsonify({"error": "Invalid machinery ID"}), 400

        machinery = mongo.db.machinery.find_one({"_id": ObjectId(machinery_id)})
        if not machinery:
            return jsonify({"error": "Machinery not found"}), 404

        mongo.db.machinery.delete_one({"_id": ObjectId(machinery_id)})
        return jsonify({"message": "Machinery deleted successfully!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Serve uploaded images
@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    app.run(debug=False)
