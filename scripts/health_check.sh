
#!/bin/bash

# Cloud Network Monitor - Health Check Script

echo "=================================="
echo " Cloud Network Monitor Health Check"
echo "=================================="

# Check Docker containers
echo ""
echo "Checking Docker containers..."

if docker compose ps --status running --quiet | grep -q .; then
    echo "SUCCESS: Docker containers are running."
else
    echo "ERROR: No Docker containers are running."
    exit 1
fi

# Check Flask API and Redis health
echo ""
echo "Checking Flask API and Redis..."

if curl -fsS http://localhost:8080/api/health; then
    echo ""
    echo "SUCCESS: API health check passed."
else
    echo "ERROR: API health check failed."
    exit 1
fi

echo ""
echo "=================================="
echo " Health Check Completed"
echo "=================================="
