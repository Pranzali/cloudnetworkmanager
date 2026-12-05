
import os
import json
import time
import requests
import redis

from datetime import datetime, timezone
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

# Load Redis credentials from .env
load_dotenv()

app = Flask(__name__)
CORS(app)

# Connect to Redis
redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST"),
    port=int(os.getenv("REDIS_PORT")),
    username=os.getenv("REDIS_USERNAME"),
    password=os.getenv("REDIS_PASSWORD"),
    ssl=False,
    decode_responses=True
)

# Redis key for monitoring history
HISTORY_KEY = "monitoring_history"

# Servers to monitor
SERVERS = [
    {"name": "Google", "url": "https://www.google.com"},
    {"name": "GitHub", "url": "https://github.com"},
    {"name": "Python", "url": "https://www.python.org"}
]


def check_server(name, url):
    try:
        start_time = time.perf_counter()

        response = requests.get(url, timeout=5)

        response_time = round(
            (time.perf_counter() - start_time) * 1000, 2
        )

        return {
            "name": name,
            "url": url,
            "status": "Online",
            "response_time": response_time,
            "status_code": response.status_code
        }

    except requests.RequestException:
        return {
            "name": name,
            "url": url,
            "status": "Offline",
            "response_time": None,
            "status_code": None
        }


@app.route("/api/health", methods=["GET"])
def health():
    try:
        redis_client.ping()

        return jsonify({
            "message": "Network Monitor API is running",
            "status": "Healthy",
            "redis": "Connected"
        })

    except redis.RedisError:
        return jsonify({
            "message": "Network Monitor API is running",
            "status": "Healthy",
            "redis": "Disconnected"
        }), 503


@app.route("/api/monitor", methods=["GET"])
def monitor():

    results = []

    for server in SERVERS:

        result = check_server(
            server["name"],
            server["url"]
        )

        result["checked_at"] = datetime.now(
            timezone.utc
        ).isoformat()

        results.append(result)

        # Convert the result into JSON text
        record = json.dumps(result)

        # Store the record in Redis
        redis_client.lpush(HISTORY_KEY, record)

    # Keep only the latest 100 records
    redis_client.ltrim(HISTORY_KEY, 0, 99)

    return jsonify(results)


@app.route("/api/history", methods=["GET"])
def history():

    # Retrieve the latest 100 records from Redis
    records = redis_client.lrange(HISTORY_KEY, 0, 99)

    # Convert JSON text back into Python dictionaries
    history_data = [
        json.loads(record) for record in records
    ]

    return jsonify(history_data)


if __name__ == "__main__":
    app.run(debug=True, port=5000)
