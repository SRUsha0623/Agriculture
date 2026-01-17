from flask import Blueprint, jsonify
from models.machinery import Machinery

# Create a blueprint for machinery-related routes
machinery_blueprint = Blueprint('machinery', __name__)

@machinery_blueprint.route('/', methods=['GET'])
def get_machinery():
    """
    Fetch all machinery records from the database.
    ---
    Returns:
        JSON response containing all machinery data or an error message.
    """
    try:
        # Query all machinery from the database
        machinery = Machinery.query.all()

        # Serialize machinery objects and return as JSON
        return jsonify({
            "status": "success",
            "data": [m.serialize() for m in machinery]
        }), 200
    except Exception as e:
        # Log the exception (for debugging purposes)
        print(f"Error fetching machinery: {e}")

        # Return an error response
        return jsonify({
            "status": "error",
            "message": "Failed to fetch machinery. Please try again later."
        }), 500
