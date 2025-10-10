#!/bin/bash

# Development Environment Setup Script for E-commerce Platform
# This script sets up the development environment with Docker containers

set -e

echo "🚀 Setting up E-commerce Platform Development Environment"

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

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

print_status "Docker is running ✓"

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    print_error "docker-compose is not installed. Please install docker-compose and try again."
    exit 1
fi

print_status "docker-compose is available ✓"

# Create required directories
print_status "Creating required directories..."
mkdir -p app/shared/generated
mkdir -p logs

# Install npm dependencies if needed
if [ ! -d "node_modules" ]; then
    print_status "Installing npm dependencies..."
    npm install
else
    print_status "npm dependencies already installed ✓"
fi

# Generate proto files
print_status "Generating gRPC proto files..."
if npm run proto:generate; then
    print_status "gRPC proto files generated successfully ✓"
else
    print_warning "Proto file generation failed, but continuing setup..."
    print_warning "You can run 'npm run proto:generate' manually later"
fi

# Set up environment variables for development
if [ ! -f ".env.development" ]; then
    print_status "Creating development environment file..."
    cat > .env.development << EOF
# Development Environment Variables
NODE_ENV=development

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# Customer Service Configuration
CUSTOMER_SERVICE_PORT=3001
CUSTOMER_SERVICE_GRPC_PORT=50051

# Order Service Configuration
ORDER_SERVICE_PORT=3002
ORDER_SERVICE_GRPC_PORT=50052

# gRPC Configuration
CUSTOMER_SERVICE_GRPC_URL=localhost:50051
ORDER_SERVICE_GRPC_URL=localhost:50052

# Nginx Configuration
NGINX_PORT=80
NGINX_SSL_PORT=443

# Database Configuration (if using external DB)
# DATABASE_URL=your_database_url_here

# AWS Configuration (for production)
# AWS_REGION=us-east-1
# AWS_ACCESS_KEY_ID=your_access_key
# AWS_SECRET_ACCESS_KEY=your_secret_key
EOF
    print_status "Development environment file created ✓"
else
    print_status "Development environment file already exists ✓"
fi

# Build Docker images
print_status "Building Docker images..."
if docker-compose build; then
    print_status "Docker images built successfully ✓"
else
    print_error "Failed to build Docker images"
    exit 1
fi

# Start services
print_status "Starting services..."
if docker-compose up -d; then
    print_status "Services started successfully ✓"
else
    print_error "Failed to start services"
    exit 1
fi

# Wait for services to be ready
print_status "Waiting for services to be ready..."
sleep 10

# Health check
print_status "Performing health checks..."

# Check Redis
if docker-compose exec redis redis-cli ping > /dev/null 2>&1; then
    print_status "Redis is healthy ✓"
else
    print_warning "Redis health check failed"
fi

# Check Nginx
if curl -f http://localhost/health > /dev/null 2>&1; then
    print_status "Nginx is healthy ✓"
else
    print_warning "Nginx health check failed"
fi

# Check Customer Service
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    print_status "Customer Service is healthy ✓"
else
    print_warning "Customer Service health check failed"
fi

# Check Order Service
if curl -f http://localhost:3002/health > /dev/null 2>&1; then
    print_status "Order Service is healthy ✓"
else
    print_warning "Order Service health check failed"
fi

print_status "Development environment setup complete! 🎉"
echo ""
echo "📋 Service URLs:"
echo "   • API Gateway (Nginx): http://localhost"
echo "   • Customer Service: http://localhost:3001"
echo "   • Order Service: http://localhost:3002"
echo "   • Redis: localhost:6379"
echo ""
echo "🔧 Useful commands:"
echo "   • View logs: npm run docker:logs"
echo "   • Stop services: npm run docker:down"
echo "   • Rebuild: npm run docker:build"
echo "   • Clean up: npm run docker:clean"
echo ""
echo "📚 API Endpoints:"
echo "   • Customer API: http://localhost/api/customers"
echo "   • Order API: http://localhost/api/orders"
echo "   • Cart API: http://localhost/api/cart"
echo "   • Health Check: http://localhost/health"