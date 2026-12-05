
# Use a lightweight Python image
FROM python:3.11-slim

# Set the working directory
WORKDIR /app

# Copy the dependency list
COPY requirements.txt .

# Copy downloaded Python packages
COPY wheels/ ./wheels/

# Install dependencies without accessing the internet
RUN pip install --no-cache-dir --no-index --find-links=./wheels -r requirements.txt

# Copy backend application files
COPY . .

# Make port 5000 available
EXPOSE 5000

# Start Flask using Gunicorn
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]

