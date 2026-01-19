from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os

load_dotenv()

from api.patients import patients_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(patients_bp, url_prefix='/api')

@app.route('/')
def home():
    return {"message": "Hospital Readmission Prediction API is running"}

if __name__ == '__main__':
    app.run(debug=True, port=5001)
