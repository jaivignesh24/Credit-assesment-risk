import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

df = pd.read_csv("../ml_model/dataset/credit_dataset.csv")

X = df[[
    "age",
    "annual_income",
    "loan_amount",
    "credit_score",
    "existing_loans"
]]

y = df["risk"]

risk_map = {"Low":0,"Medium":1,"High":2}
y = y.map(risk_map)

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

model = RandomForestClassifier(n_estimators=100)

model.fit(X_train, y_train)

joblib.dump(model, "models/random_forest_model.pkl")

print("Model saved successfully")