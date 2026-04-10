import requests

BASE_URL = "http://127.0.0.1:5000"

def test_home():
    response = requests.get(BASE_URL + "/")
    assert response.status_code == 200

def test_prediction():
    data = {
        "age": 30,
        "income": 50000,
        "loan_amount": 20000,
        "credit_score": 700
    }

    response = requests.post(BASE_URL + "/predict", json=data)

    assert response.status_code == 200
    result = response.json()

    assert "prediction" in result