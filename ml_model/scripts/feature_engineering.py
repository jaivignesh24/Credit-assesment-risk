import pandas as pd

def create_features(df):

    # Debt to income ratio
    df["debt_income_ratio"] = df["loan_amount"] / df["annual_income"]

    # Loan to income ratio
    df["loan_income_ratio"] = df["loan_amount"] / df["annual_income"]

    # Credit score category
    df["credit_category"] = pd.cut(
        df["credit_score"],
        bins=[300,580,670,740,850],
        labels=[0,1,2,3]
    )

    return df