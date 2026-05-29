# This file is used to make the routes so that
# files in static folder can access files outside of it

from flask import Blueprint, send_from_directory

# Create a Blueprint for routes
routes = Blueprint('routes', __name__)

# Route to serve the dailyAverages.ndjson file
@routes.route('/datasets/dailyAverages.ndjson')
def serve_datasets():
    return send_from_directory('datasets', 'dailyAverages.ndjson')

@routes.route('/datasets/monthlyAverages.ndjson')
def serve_monthly_averages():
    return send_from_directory('datasets', 'monthlyAverages.ndjson')