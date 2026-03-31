from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

model = joblib.load("stress_model.pkl")
scaler = joblib.load("scaler.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json["inputs"]

    x = np.array(data)
    x = x / 2
    x = x.reshape(1, -1)
    x = scaler.transform(x)

    probs = model.predict_proba(x)[0]
    pred = model.predict(x)[0]

    score = int(np.dot(probs, [2, 6, 9]))

    suggestions = []
    if data[0] < 4:
        suggestions.append("Improve sleep schedule")
    if data[1] > 6:
        suggestions.append("Reduce academic load")

    return jsonify({
        "class": int(pred),
        "score": score,
        "suggestions": suggestions
    })

if __name__ == "__main__":
    app.run(debug=True)
