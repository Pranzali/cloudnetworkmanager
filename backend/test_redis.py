import os
from dotenv import load_dotenv
import redis

# Read the values from the .env file
load_dotenv()

# Get Redis connection details
redis_client = redis.Redis(
    host=os.getenv("REDIS_HOST"),
    port=int(os.getenv("REDIS_PORT")),
    username=os.getenv("REDIS_USERNAME"),
    password=os.getenv("REDIS_PASSWORD"),
    ssl=False,
    decode_responses=True
)

# Test the connection
try:
    print("Connecting to Redis...")
    print("Redis connection successful:", redis_client.ping())

    # Store a test value
    redis_client.set("project_name", "Cloud Network Monitor")

    # Retrieve the test value
    result = redis_client.get("project_name")
    print("Stored value:", result)

except redis.RedisError as error:
    print("Redis connection failed:", error)