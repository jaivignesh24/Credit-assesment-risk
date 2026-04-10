def create_features(age, income, loan_amount, credit_score, existing_loans):

    debt_income_ratio = loan_amount / income if income != 0 else 0
    loan_income_ratio = loan_amount / income if income != 0 else 0

    return [
        age,
        income,
        loan_amount,
        credit_score,
        existing_loans,
        debt_income_ratio,
        loan_income_ratio
    ]