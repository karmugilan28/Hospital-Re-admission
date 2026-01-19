import pickle
import os
import numpy as np

# Load the trained model
model_path = os.path.join(os.path.dirname(__file__), 'readmission_model.pkl')
features_path = os.path.join(os.path.dirname(__file__), 'feature_names.pkl')

try:
    with open(model_path, 'rb') as f:
        model = pickle.load(f)
    with open(features_path, 'rb') as f:
        feature_names = pickle.load(f)
    MODEL_LOADED = True
except FileNotFoundError:
    MODEL_LOADED = False
    print("⚠️ ML Model not found. Using heuristic-based prediction.")

def extract_features_from_patient_data(patient_data):
    """Extract ML features from patient form data"""
    age = int(patient_data.get('age', 50))
    diagnosis = patient_data.get('diagnosis', '').lower()
    
    # Extract features from diagnosis text
    has_diabetes = 1 if 'diabetes' in diagnosis else 0
    has_heart_disease = 1 if any(word in diagnosis for word in ['heart', 'cardiac', 'coronary']) else 0
    has_chronic = 1 if any(word in diagnosis for word in ['chronic', 'liver', 'kidney', 'renal', 'failure']) else 0
    
    # Estimate other features (in production, these would come from form)
    time_in_hospital = np.random.randint(3, 10)  # Placeholder
    num_medications = np.random.randint(5, 20) if has_diabetes or has_heart_disease else np.random.randint(1, 10)
    num_procedures = np.random.randint(1, 5) if has_chronic else np.random.randint(0, 3)
    
    features = {
        'age': age,
        'time_in_hospital': time_in_hospital,
        'num_medications': num_medications,
        'num_procedures': num_procedures,
        'has_diabetes': has_diabetes,
        'has_heart_disease': has_heart_disease,
        'has_chronic_condition': has_chronic,
    }
    
    return features

def predict_readmission(patient_data):
    """
    Predicts the readmission risk based on patient data using ML model.
    Falls back to heuristic if model is not available.
    """
    if MODEL_LOADED:
        # ML-based prediction
        features = extract_features_from_patient_data(patient_data)
        
        # Create feature vector in correct order
        X = np.array([[features[name] for name in feature_names]])
        
        # Predict probability
        prob = model.predict_proba(X)[0][1]  # Probability of readmission
        score = int(prob * 100)
        
        # Determine risk level
        if score > 70:
            risk_level = 'High'
        elif score > 30:
            risk_level = 'Medium'
        else:
            risk_level = 'Low'
        
        return {
            "risk_score": score,
            "risk_level": risk_level,
            "model_type": "Random Forest ML Model"
        }
    
    else:
        # Fallback to heuristic
        import random
        age = int(patient_data.get('age', 0))
        diagnosis = patient_data.get('diagnosis', '').lower()
        
        score = 0
        if age > 65:
            score += 30
        elif age > 40:
            score += 15
            
        if 'chronic' in diagnosis or 'heart' in diagnosis:
            score += 40
        if 'diabetes' in diagnosis:
            score += 20
            
        score += random.randint(-5, 5)
        score = max(0, min(100, score))
        
        risk_level = 'Low'
        if score > 70:
            risk_level = 'High'
        elif score > 30:
            risk_level = 'Medium'
            
        return {
            "risk_score": score,
            "risk_level": risk_level,
            "model_type": "Heuristic (Fallback)"
        }
