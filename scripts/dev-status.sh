#!/bin/bash

# Quick status check for development services
echo "🔍 Checking Development Services Status"
echo "======================================"
echo ""

# Function to check service health
check_service() {
    local service_name=$1
    local url=$2
    local max_attempts=30
    local attempt=1
    
    echo -n "Checking $service_name... "
    
    while [ $attempt -le $max_attempts ]; do
        if curl -s -f "$url" > /dev/null 2>&1; then
            echo "✅ HEALTHY"
            return 0
        fi
        sleep 1
        attempt=$((attempt + 1))
        echo -n "."
    done
    
    echo "❌ UNHEALTHY (timeout after ${max_attempts}s)"
    return 1
}

# Check Redis
echo -n "Checking Redis... "
if docker exec ecommerce-redis-dev redis-cli ping > /dev/null 2>&1; then
    echo "✅ HEALTHY"
else
    echo "❌ UNHEALTHY"
fi

# Check Customer Service
check_service "Customer Service" "http://localhost:3001/health"

# Check Order Service  
check_service "Order Service" "http://localhost:3002/health"

echo ""
echo "📊 Container Status:"
docker-compose -f docker-compose.dev.yml ps

echo ""
echo "📋 Quick Commands:"
echo "- View logs: docker-compose -f docker-compose.dev.yml logs -f"
echo "- Stop services: docker-compose -f docker-compose.dev.yml down"
echo "- Customer logs: docker-compose -f docker-compose.dev.yml logs -f customer-service"
echo "- Order logs: docker-compose -f docker-compose.dev.yml logs -f order-service"