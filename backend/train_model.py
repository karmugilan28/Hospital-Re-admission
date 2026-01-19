import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import pickle
import warnings
warnings.filterwarnings('ignore')

# Create synthetic training data based on hospital readmission patterns
# In production, replace this with actual Kaggle dataset
print("Creating training dataset...")

# Simulated dataset with features similar to real hospital data
np.random.seed(42)
n_samples = 5000

data = {
    'age': np.random.randint(18, 95, n_samples),
    'time_in_hospital': np.random.randint(1, 14, n_samples),
    'num_medications': np.random.randint(1, 25, n_samples),
    'num_procedures': np.random.randint(0, 6, n_samples),
    'has_diabetes': np.random.choice([0, 1], n_samples, p=[0.6, 0.4]),
    'has_heart_disease': np.random.choice([0, 1], n_samples, p=[0.7, 0.3]),
    'has_chronic_condition': np.random.choice([0, 1], n_samples, p=[0.65, 0.35]),
}

# Create target variable (readmission risk)
# Higher age, longer hospital stays, more medications = higher risk
df = pd.DataFrame(data)
df['risk_score'] = (
    (df['age'] > 65) * 30 +
    (df['time_in_hospital'] > 7) * 20 +
    (df['num_medications'] > 15) * 15 +
    df['has_diabetes'] * 20 +
    df['has_heart_disease'] * 25 +
    df['has_chronic_condition'] * 15 +
    np.random.randint(-10, 10, n_samples)
)

df['risk_score'] = df['risk_score'].clip(0, 100)
df['readmitted'] = (df['risk_score'] > 50).astype(int)

# Prepare features
X = df.drop(['risk_score', 'readmitted'], axis=1)
y = df['readmitted']

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train Random Forest model
print("Training Random Forest model...")
model = RandomForestClassifier(
    n_estimators=100,
    max_depth=10,
    random_state=42,
    n_jobs=-1
)
model.fit(X_train, y_train)

# Evaluate
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Training Accuracy: {train_score:.3f}")
print(f"Testing Accuracy: {test_score:.3f}")

# Save model
print("Saving model...")
with open('backend/ml/readmission_model.pkl', 'wb') as f:
    pickle.dump(model, f)

# Save feature names
with open('backend/ml/feature_names.pkl', 'wb') as f:
    pickle.dump(list(X.columns), f)

print("✅ Model saved successfully!")
print("\nModel ready to predict readmission risk based on:")
for col in X.columns:
    print(f"  - {col}")
