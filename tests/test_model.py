import joblib
import numpy as np

def test_model_prediction():

    model = joblib.load("backend/models/random_forest_model.pkl")

    sample_data = np.array([[30, 50000, 20000, 700]])

    prediction = model.predict(sample_data)

    assert prediction is not None