import pandas as pd
from sklearn.model_selection import KFold
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

from data_preprocessing import load_data, preprocess_data
from feature_engineering import create_features


DATA_PATH = "../dataset/credit_dataset.csv"


def run_cross_validation():

    df = load_data(DATA_PATH)

    df = preprocess_data(df)

    df = create_features(df)

    X = df.drop("risk", axis=1)
    y = df["risk"]

    kf = KFold(n_splits=5, shuffle=True, random_state=42)

    model = RandomForestClassifier(n_estimators=100)

    scores = []

    for train_index, test_index in kf.split(X):

        X_train, X_test = X.iloc[train_index], X.iloc[test_index]
        y_train, y_test = y.iloc[train_index], y.iloc[test_index]

        model.fit(X_train, y_train)

        preds = model.predict(X_test)

        acc = accuracy_score(y_test, preds)

        scores.append(acc)

    print("Cross Validation Accuracy:", sum(scores)/len(scores))


if __name__ == "__main__":
    run_cross_validation()