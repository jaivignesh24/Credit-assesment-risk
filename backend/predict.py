import joblib
import numpy as np
import config
from preprocessing.preprocessing import preprocess_input

try:
    model = joblib.load(config.MODEL_PATH)
except Exception:
    model = None

def predict_credit_risk(data):

    # If a trained model is available, use it
    if model is not None:
        processed_data = preprocess_input(data)
        prediction = model.predict(processed_data)[0]
        probability = float(max(model.predict_proba(processed_data)[0]))

        risk_map = {
            0: "Low",
            1: "Medium",
            2: "High"
        }

        return risk_map.get(int(prediction), "Medium"), probability

    # Fallback heuristic if model file is missing or corrupted
    age = float(data.get("age", 0))
    income = float(data.get("income", 0))
    loan_amount = float(data.get("loan_amount", 0))
    credit_score = float(data.get("credit_score", 0))
    existing_loans = float(data.get("existing_loans", 0))

    debt_to_income = loan_amount / income if income else 0.0

    # Simple rule-based risk estimation
    if credit_score >= 720 and debt_to_income < 0.35 and existing_loans <= 1:
        return "Low", 0.9
    if credit_score <= 600 or debt_to_income > 0.8 or existing_loans >= 3:
        return "High", 0.9

    # Default medium risk
    return "Medium", 0.8