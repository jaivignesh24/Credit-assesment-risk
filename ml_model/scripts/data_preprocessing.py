import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split

def load_data(path):
    df = pd.read_csv(path)
    return df


def preprocess_data(df):

    # Handle missing values
    df = df.dropna()

    # Encode categorical columns
    categorical_cols = [
        "gender",
        "marital_status",
        "education",
        "employment_status",
        "purpose"
    ]

    le = LabelEncoder()

    for col in categorical_cols:
        df[col] = le.fit_transform(df[col])

    # Encode target variable
    risk_map = {"Low":0,"Medium":1,"High":2}
    df["risk"] = df["risk"].map(risk_map)

    return df


def split_data(df):

    X = df.drop("risk", axis=1)
    y = df["risk"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=0.2,
        random_state=42
    )

    return X_train, X_test, y_train, y_test