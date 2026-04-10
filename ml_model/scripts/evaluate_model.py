import joblib
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
)

from data_preprocessing import load_data, preprocess_data, split_data
from feature_engineering import create_features

DATA_PATH = "../dataset/credit_dataset.csv"


def evaluate():

    df = load_data(DATA_PATH)

    df = preprocess_data(df)

    df = create_features(df)

    X_train, X_test, y_train, y_test = split_data(df)

    model = joblib.load("../models/random_forest.pkl")

    predictions = model.predict(X_test)

    acc = accuracy_score(y_test, predictions)
    prec = precision_score(y_test, predictions, average="weighted")
    rec = recall_score(y_test, predictions, average="weighted")
    f1 = f1_score(y_test, predictions, average="weighted")

    print("Accuracy:", acc)
    print("Precision:", prec)
    print("Recall:", rec)
    print("F1 Score:", f1)

    # Confusion Matrix
    cm = confusion_matrix(y_test, predictions)

    plt.figure(figsize=(6,4))
    sns.heatmap(cm, annot=True, fmt="d")
    plt.title("Confusion Matrix")

    plt.savefig("../metrics/confusion_matrix.png")