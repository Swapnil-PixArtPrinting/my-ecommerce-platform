#!/bin/bash

# Fast Docker Build Options Script
# This script provides different ways to run the ecommerce platform with varying build speeds

set -e

echo "🚀 Fast Docker Build Options for E-commerce Platform"
echo "=================================================="
echo ""

# Function to display menu
show_menu() {
    echo "Choose your build option:"
    echo ""
    echo "1. 🏃‍♂️ FASTEST - Development mode (no build, live reload)"
    echo "   - Uses docker-compose.dev.yml"
    echo "   - Mounts source code directly"
    echo "   - No Docker build step needed"
    echo "   - ~30 seconds to start"
    echo ""
    echo "2. ⚡ FAST - Optimized production build"
    echo "   - Uses multi-stage Dockerfiles"
    echo "   - Cached dependency layers"
    echo "   - ~3-5 minutes first build, ~30s subsequent builds"
    echo ""
    echo "3. 🛠️  LEGACY - Original build (slow)"
    echo "   - For comparison or troubleshooting"
    echo "   - Full build every time"
    echo "   - ~10+ minutes"
    echo ""
    echo "4. 🧹 CLEANUP - Clean all Docker data"
    echo ""
    echo "0. Exit"
    echo ""
}

# Function for development mode
run_dev_mode() {
    echo "🏃‍♂️ Starting FASTEST development mode..."
    echo ""
    echo "This will:"
    echo "- Start Redis cache"
    echo "- Run customer & order services in dev mode"
    echo "- Enable live reload"
    echo "- No Docker build required"
    echo ""
    
    # Install dependencies first if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        echo "Installing dependencies..."
        npm ci --ignore-scripts
    fi
    
    docker-compose -f docker-compose.dev.yml up -d
    
    echo ""
    echo "✅ Development environment started!"
    echo ""
    echo "Services available at:"
    echo "- Customer Service: http://localhost:3001/health"
    echo "- Order Service: http://localhost:3002/health"
    echo "- Redis: localhost:6379"
    echo ""
    echo "To view logs: docker-compose -f docker-compose.dev.yml logs -f"
    echo "To stop: docker-compose -f docker-compose.dev.yml down"
}

# Function for optimized build
run_optimized_build() {
    echo "⚡ Starting FAST optimized build..."
    echo ""
    echo "This will:"
    echo "- Use multi-stage Docker builds"
    echo "- Cache dependency layers"
    echo "- Build only necessary components"
    echo ""
    
    docker-compose build --parallel
    docker-compose up -d
    
    echo ""
    echo "✅ Optimized build completed!"
    echo ""
    echo "Services available at:"
    echo "- API Gateway: http://localhost"
    echo "- Customer Service: http://localhost/api/customers/health"
    echo "- Order Service: http://localhost/api/orders/health"
    echo ""
    echo "To view logs: docker-compose logs -f"
    echo "To stop: docker-compose down"
}

# Function for legacy build
run_legacy_build() {
    echo "🛠️  Starting LEGACY build (this will be slow)..."
    echo ""
    echo "This will use the original build method for comparison"
    echo ""
    
    # Create a temporary docker-compose file with old build method
    cat > docker-compose.legacy.yml << 'EOF'
version: '3.8'
services:
  customer-service:
    build:
      context: .
      dockerfile: docker/customer-service/Dockerfile.legacy
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
  order-service:
    build:
      context: .
      dockerfile: docker/order-service/Dockerfile.legacy
    ports:
      - "3002:3000"
    environment:
      - NODE_ENV=production
EOF
    
    # Create legacy Dockerfile
    cat > docker/customer-service/Dockerfile.legacy << 'EOF'
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build:customer
EXPOSE 3000
CMD ["node", "dist/services/customer/main.js"]
EOF
    
    docker-compose -f docker-compose.legacy.yml build
    docker-compose -f docker-compose.legacy.yml up -d
    
    echo ""
    echo "✅ Legacy build completed!"
}

# Function for cleanup
cleanup_docker() {
    echo "🧹 Cleaning up Docker data..."
    echo ""
    
    docker-compose down 2>/dev/null || true
    docker-compose -f docker-compose.dev.yml down 2>/dev/null || true
    docker-compose -f docker-compose.legacy.yml down 2>/dev/null || true
    docker system prune -af --volumes
    
    echo ""
    echo "✅ Docker cleanup completed!"
}

# Main script
main() {
    while true; do
        show_menu
        read -p "Enter your choice (0-4): " choice
        echo ""
        
        case $choice in
            1)
                run_dev_mode
                break
                ;;
            2)
                run_optimized_build
                break
                ;;
            3)
                run_legacy_build
                break
                ;;
            4)
                cleanup_docker
                ;;
            0)
                echo "👋 Goodbye!"
                exit 0
                ;;
            *)
                echo "❌ Invalid choice. Please try again."
                echo ""
                ;;
        esac
    done
}

# Check if we're in the right directory
if [ ! -f "package.json" ] || [ ! -f "docker-compose.yml" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    echo "Expected files: package.json, docker-compose.yml"
    exit 1
fi

# Run main function
main