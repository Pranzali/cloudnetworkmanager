
#!/bin/bash

# Cloud Network Monitor - Monitoring Automation Script

echo "=================================="
echo " Starting Network Monitoring"
echo "=================================="

# Trigger a fresh monitoring check
echo ""
echo "Checking server availability..."

if curl -fsS http://localhost:8080/api/monitor; then
    echo ""
    echo "SUCCESS: Monitoring check completed."
else
    echo "ERROR: Monitoring request failed."
    exit 1
fi

# Retrieve monitoring history
echo ""
echo "Fetching monitoring history..."

if curl -fsS http://localhost:8080/api/history; then
    echo ""
    echo "SUCCESS: Monitoring history retrieved."
else
    echo "ERROR: Could not retrieve monitoring history."
    exit 1
fi

echo ""
echo "=================================="
echo " Monitoring Automation Completed"
echo "=================================="
