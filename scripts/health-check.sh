#!/bin/bash

# Health Check Script for E-commerce Platform
# This script performs comprehensive health checks on all services

set -e

echo "🏥 E-commerce Platform Health Check"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0

# Function to print colored output
print_status() {
    echo -e "${GREEN}[PASS]${NC} $1"
    ((PASSED_CHECKS++))
}

print_warning() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

print_error() {
    echo -e "${RED}[FAIL]${NC} $1"
    ((FAILED_CHECKS++))
}

print_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

# Function to check HTTP endpoint
check_http() {
    local url=$1
    local service_name=$2
    local timeout=${3:-5}
    
    ((TOTAL_CHECKS++))
    
    if curl -sf --max-time $timeout "$url" > /dev/null 2>&1; then
        print_status "$service_name is healthy"
        return 0
    else
        print_error "$service_name is not responding at $url"
        return 1
    fi
}

# Function to check TCP port
check_port() {
    local host=$1
    local port=$2
    local service_name=$3
    local timeout=${4:-3}
    
    ((TOTAL_CHECKS++))
    
    if timeout $timeout nc -z "$host" "$port" > /dev/null 2>&1; then
        print_status "$service_name port $port is open"
        return 0
    else
        print_error "$service_name port $port is not accessible"
        return 1
    fi
}

# Function to check Docker container
check_container() {
    local container_name=$1
    local service_name=$2
    
    ((TOTAL_CHECKS++))
    
    if docker ps --format "table {{.Names}}" | grep -q "^$container_name$"; then
        local status=$(docker ps --format "table {{.Names}}\t{{.Status}}" | grep "^$container_name" | awk '{print $2}')
        if [[ $status == "Up" ]]; then
            print_status "$service_name container is running"
            return 0
        else
            print_error "$service_name container is not running properly (Status: $status)"
            return 1
        fi
    else
        print_error "$service_name container is not running"
        return 1
    fi
}

print_info "Starting health checks..."
echo ""

# Check if Docker is running
print_info "🐳 Checking Docker..."
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running"
    exit 1
fi
print_status "Docker daemon is running"
echo ""

# Check Docker containers
print_info "📦 Checking Docker containers..."
check_container "ecommerce-nginx" "Nginx"
check_container "ecommerce-redis" "Redis"
check_container "ecommerce-customer-service" "Customer Service"
check_container "ecommerce-order-service" "Order Service"
echo ""

# Check network connectivity (ports)
print_info "🌐 Checking network ports..."
check_port "localhost" "80" "Nginx HTTP"
check_port "localhost" "6379" "Redis"
check_port "localhost" "3001" "Customer Service HTTP"
check_port "localhost" "3002" "Order Service HTTP"
check_port "localhost" "50051" "Customer Service gRPC"
check_port "localhost" "50052" "Order Service gRPC"
echo ""

# Check HTTP endpoints
print_info "🏥 Checking HTTP health endpoints..."
check_http "http://localhost/health" "API Gateway"
check_http "http://localhost:3001/health" "Customer Service (direct)"
check_http "http://localhost:3002/health" "Order Service (direct)"
echo ""

# Check API routing through gateway
print_info "🛣️ Checking API routing..."
if curl -sf --max-time 5 "http://localhost/api/customers/health" > /dev/null 2>&1; then
    print_status "Customer API routing through gateway works"
    ((PASSED_CHECKS++))
else
    print_error "Customer API routing through gateway failed"
    ((FAILED_CHECKS++))
fi
((TOTAL_CHECKS++))

if curl -sf --max-time 5 "http://localhost/api/orders/health" > /dev/null 2>&1; then
    print_status "Order API routing through gateway works"
    ((PASSED_CHECKS++))
else  
    print_error "Order API routing through gateway failed"
    ((FAILED_CHECKS++))
fi
((TOTAL_CHECKS++))
echo ""

# Check Redis connectivity
print_info "💾 Checking Redis functionality..."
if docker exec ecommerce-redis redis-cli ping > /dev/null 2>&1; then
    print_status "Redis ping successful"
    ((PASSED_CHECKS++))
else
    print_error "Redis ping failed"
    ((FAILED_CHECKS++))
fi
((TOTAL_CHECKS++))

# Check Redis memory usage
if docker exec ecommerce-redis redis-cli info memory | grep "used_memory_human" > /dev/null 2>&1; then
    local memory_usage=$(docker exec ecommerce-redis redis-cli info memory | grep "used_memory_human" | cut -d':' -f2 | tr -d '\r')
    print_status "Redis memory usage: $memory_usage"
    ((PASSED_CHECKS++))
else
    print_error "Could not get Redis memory info"
    ((FAILED_CHECKS++))
fi
((TOTAL_CHECKS++))
echo ""

# Summary
print_info "📊 Health Check Summary"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "Total Checks: ${BLUE}$TOTAL_CHECKS${NC}"
echo -e "Passed: ${GREEN}$PASSED_CHECKS${NC}"
echo -e "Failed: ${RED}$FAILED_CHECKS${NC}"

if [ $FAILED_CHECKS -eq 0 ]; then
    echo ""
    print_status "🎉 All systems are healthy!"
    echo ""
    echo "🌍 Service URLs:"
    echo "   • API Gateway: http://localhost"
    echo "   • Customer Service: http://localhost:3001"
    echo "   • Order Service: http://localhost:3002"
    echo "   • Redis: localhost:6379"
    echo ""
    echo "📡 API Endpoints:"
    echo "   • Customer API: http://localhost/api/customers"
    echo "   • Order API: http://localhost/api/orders"
    echo "   • Cart API: http://localhost/api/cart"
    exit 0
else
    echo ""
    print_error "❌ Some health checks failed!"
    echo ""
    echo "🔧 Troubleshooting steps:"
    echo "   1. Check service logs: npm run logs:all"
    echo "   2. Restart services: npm run docker:down && npm run docker:up"
    echo "   3. See troubleshooting guide: docs/troubleshooting.md"
    exit 1
fi