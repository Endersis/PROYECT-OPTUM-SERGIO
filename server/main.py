##from flask import Flask, request
##import json

from flask import Flask, request, jsonify
from flask_cors import CORS
import time


app = Flask(__name__)
CORS(app)

@app.route('/', methods=['POST'])
def convert_to_lowercase():
    data = request.get_json()
    first_name = data['firstName']
    last_name = data['lastName']
    output = {
        'firstName': first_name.lower(),
        'lastName': last_name.lower()
    }
    time.sleep(3)
    return jsonify(output)

if __name__ == '__main__':
    app.run(debug=True)
