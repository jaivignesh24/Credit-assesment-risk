from flask import request, jsonify
from predict import predict_credit_risk

def register_routes(app):

    @app.route("/")
    def home():
        return {"message": "Credit Risk Prediction API Running"}

    @app.route("/predict", methods=["POST"])
    def predict():

        data = request.json

        prediction, confidence = predict_credit_risk(data)

        return jsonify({
            "risk": prediction,
            "confidence": round(confidence * 100, 2)
        })