import numpy as np
from .feature_engineering import create_features

def preprocess_input(data):

    age = float(data["age"])
    income = float(data["income"])
    loan_amount = float(data["loan_amount"])
    credit_score = float(data["credit_score"])
    existing_loans = float(data["existing_loans"])

    features = create_features(
        age,
        income,
        loan_amount,
        credit_score,
        existing_loans
    )

    features = np.array(features).reshape(1, -1)

    return features