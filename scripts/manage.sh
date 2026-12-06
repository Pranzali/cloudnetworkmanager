#!/bin/bash

# Cloud Network Monitor - Management Script

case "$1" in
    health)
        ./scripts/health_check.sh
        ;;
    monitor)
        ./scripts/monitor.sh
        ;;
    *)
        echo "Usage: ./scripts/manage.sh {health|monitor}"
        exit 1
        ;;
esac
#!/bin/bash

# Cloud Network Monitor - Management Script

case "$1" in
    health)
        ./scripts/health_check.sh
        ;;
    monitor)
        ./scripts/monitor.sh
        ;;
    *)
        echo "Usage: ./scripts/manage.sh {health|monitor}"
        exit 1
        ;;
esac