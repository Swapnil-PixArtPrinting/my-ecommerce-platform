#!/bin/bash

# Production Deployment Script for E-commerce Platform
# This script builds and deploys the services for production

set -e

echo "🚀 Deploying E-commerce Platform to Production"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check environment
if [ "$NODE_ENV" != "production" ]; then
    print_warning "NODE_ENV is not set to production. Setting it now..."
    export NODE_ENV=production
fi

# Validate required environment variables
required_vars=("REDIS_HOST" "REDIS_PORT")
for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        print_error "Required environment variable $var is not set"
        exit 1
    fi
done

print_status "Environment validation passed ✓"

# Clean up any existing builds
print_status "Cleaning up previous builds..."
rm -rf dist/
docker-compose down --remove-orphans > /dev/null 2>&1 || true

# Install production dependencies
print_status "Installing production dependencies..."
npm ci --only=production

# Generate proto files
print_status "Generating gRPC proto files..."
npm run proto:generate

# Build services
print_status "Building services for production..."
npm run build:all

# Build Docker images with production tag
print_status "Building production Docker images..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build

# Run tests (if available)
if [ -f "package.json" ] && grep -q '"test"' package.json; then
    print_status "Running tests..."
    npm test
fi

# Deploy services
print_status "Deploying services..."
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d

# Wait for services to be ready
print_status "Waiting for services to be ready..."
sleep 15

# Health checks
print_status "Performing health checks..."
max_retries=5
retry_count=0

while [ $retry_count -lt $max_retries ]; do
    if curl -f http://localhost/health > /dev/null 2>&1; then
        print_status "All services are healthy ✓"
        break
    else
        retry_count=$((retry_count + 1))
        print_warning "Health check failed, retrying... ($retry_count/$max_retries)"
        sleep 5
    fi
done

if [ $retry_count -ge $max_retries ]; then
    print_error "Health checks failed after $max_retries attempts"
    exit 1
fi

# Display service status
print_status "Deployment completed successfully! 🎉"
echo ""
echo "📋 Production Services:"
docker-compose ps
echo ""
echo "📊 Resource Usage:"
docker stats --no-stream
echo ""
echo "🔍 Service Logs (last 10 lines):"
docker-compose logs --tail=10