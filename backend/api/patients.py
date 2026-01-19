from flask import Blueprint, request, jsonify
from services.supabase_client import supabase
from ml.predictor import predict_readmission
import datetime

patients_bp = Blueprint('patients', __name__)

@patients_bp.route('/patients', methods=['GET'])
def get_patients():
    try:
        response = supabase.table('patients').select("*").execute()
        return jsonify(response.data), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@patients_bp.route('/patients', methods=['POST'])
def add_patient():
    try:
        data = request.json
        print("Received data:", data)
        
        # Predict risk
        prediction = predict_readmission(data)
        
        patient_record = {
            "name": data.get("name"),
            "age": data.get("age"),
            "diagnosis": data.get("diagnosis"),
            "admission_date": datetime.date.today().isoformat(),
            "readmission_risk_score": prediction['risk_score'],
            "risk_level": prediction['risk_level']
        }
        
        # Insert into Supabase
        response = supabase.table('patients').insert(patient_record).execute()
        
        return jsonify(response.data), 201
    except Exception as e:
        print("Error:", e)
        return jsonify({"error": str(e)}), 500

@patients_bp.route('/patients/<int:id>', methods=['GET'])
def get_patient(id):
    try:
        response = supabase.table('patients').select("*").eq('id', id).execute()
        if not response.data:
            return jsonify({"error": "Patient not found"}), 404
        return jsonify(response.data[0]), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@patients_bp.route('/patients/<int:id>', methods=['PATCH'])
def update_patient(id):
    try:
        data = request.json
        print(f"Updating patient {id} with data:", data)
        
        # Re-predict risk if diagnosis or age changed
        if 'diagnosis' in data or 'age' in data:
            # Get existing patient data first
            existing = supabase.table('patients').select("*").eq('id', id).execute()
            if not existing.data:
                return jsonify({"error": "Patient not found"}), 404
            
            patient_data = existing.data[0]
            patient_data.update(data)
            
            # Recalculate prediction
            prediction = predict_readmission(patient_data)
            data['readmission_risk_score'] = prediction['risk_score']
            data['risk_level'] = prediction['risk_level']
        
        # Update in Supabase
        response = supabase.table('patients').update(data).eq('id', id).execute()
        
        return jsonify(response.data), 200
    except Exception as e:
        print("Error:", e)
        return jsonify({"error": str(e)}), 500
