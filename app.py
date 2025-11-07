from flask import Flask, request, jsonify
import pandas as pd
from sklearn.linear_model import LinearRegression
import datetime

app = Flask(__name__)

# Example training data (time vs. distance)
data = pd.DataFrame({
    "time_hours": [1, 2, 3, 4, 5, 6],
    "distance": [18, 15, 12, 9, 6, 3]
})

model = LinearRegression()
model.fit(data[["time_hours"]], data["distance"])

@app.route('/api/binData', methods=['POST'])
def receive_data():
    content = request.get_json()
    distance = content['distance']

    now = datetime.datetime.now().hour
    predicted_distance = model.predict([[now]])[0]

    status = "Full" if distance <= 5 else "Available"
    prediction = "Will be full soon" if predicted_distance <= 5 else "Not full soon"

    response = {"current_distance": distance, "status": status, "prediction": prediction}
    return jsonify(response)

if __name__ == '__main__':
    app.run(debug=True)
