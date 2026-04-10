import pandas as pd
import joblib

from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier

from data_preprocessing import load_data, preprocess_data, split_data
from feature_engineering import create_features


DATA_PATH = "../dataset/credit_dataset.csv"


def train_models():

    df = load_data(DATA_PATH)

    df = preprocess_data(df)

    df = create_features(df)

    X_train, X_test, y_train, y_test = split_data(df)

    # Decision Tree Model
    dt_model = DecisionTreeClassifier(
        max_depth=5,
        random_state=42
    )

    dt_model.fit(X_train, y_train)

    # Random Forest Model
    rf_model = RandomForestClassifier(
        n_estimators=100,
        random_state=42
    )

    rf_model.fit(X_train, y_train)

    joblib.dump(dt_model, "../models/decision_tree.pkl")
    joblib.dump(rf_model, "../models/random_forest.pkl")

    print("Models saved successfully")


if __name__ == "__main__":
    train_models()