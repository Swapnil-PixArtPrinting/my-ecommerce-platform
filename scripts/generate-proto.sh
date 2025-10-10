#!/bin/bash

# gRPC Proto File Generation Script
# This script generates JavaScript gRPC files from proto definitions

set -e

echo "🔧 Generating gRPC Proto Files"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Create output directory
print_status "Creating output directory..."
mkdir -p app/shared/generated

# Check if grpc-tools is available
if ! command -v npx &> /dev/null; then
    print_error "npx is not available. Please install Node.js and npm."
    exit 1
fi

# Check proto files exist
if [ ! -f "app/shared/proto/customer.proto" ]; then
    print_error "customer.proto not found at app/shared/proto/customer.proto"
    exit 1
fi

if [ ! -f "app/shared/proto/order.proto" ]; then
    print_error "order.proto not found at app/shared/proto/order.proto"
    exit 1
fi

print_status "Proto files found ✓"

# Function to generate proto files
generate_proto() {
    local proto_file=$1
    local service_name=$2
    
    print_status "Generating $service_name proto files..."
    
    # Try different approaches to generate proto files
    if npx grpc_tools_node_protoc \
        --js_out=import_style=commonjs,binary:./app/shared/generated \
        --grpc_out=grpc_js:./app/shared/generated \
        --plugin=protoc-gen-grpc=./node_modules/.bin/grpc_tools_node_protoc_plugin \
        -I ./app/shared/proto \
        ./app/shared/proto/$proto_file 2>/dev/null; then
        print_status "$service_name proto files generated successfully ✓"
        return 0
    fi
    
    # Fallback: try without plugin specification
    if npx grpc_tools_node_protoc \
        --js_out=import_style=commonjs,binary:./app/shared/generated \
        --grpc_out=grpc_js:./app/shared/generated \
        -I ./app/shared/proto \
        ./app/shared/proto/$proto_file 2>/dev/null; then
        print_status "$service_name proto files generated (fallback method) ✓"
        return 0
    fi
    
    print_warning "Failed to generate $service_name proto files"
    return 1
}

# Generate customer proto files
generate_proto "customer.proto" "Customer"

# Generate order proto files  
generate_proto "order.proto" "Order"

# Create index file for easier imports
print_status "Creating index file for generated code..."
cat > app/shared/generated/index.js << 'EOF'
// Auto-generated index file for gRPC proto files
// This file provides easier imports for generated proto code

try {
  const customerProto = require('./customer_pb');
  const customerGrpc = require('./customer_grpc_pb');
  const orderProto = require('./order_pb');
  const orderGrpc = require('./order_grpc_pb');

  module.exports = {
    customer: {
      proto: customerProto,
      grpc: customerGrpc,
    },
    order: {
      proto: orderProto,
      grpc: orderGrpc,
    },
  };
} catch (error) {
  console.warn('Some proto files may not be generated yet:', error.message);
  module.exports = {};
}
EOF

print_status "Proto file generation completed! 🎉"
echo ""
echo "📁 Generated files location: app/shared/generated/"
echo "📋 Generated files:"
ls -la app/shared/generated/ || echo "   (Directory may be empty if generation failed)"
echo ""
echo "💡 Usage in your code:"
echo "   const { customer, order } = require('./app/shared/generated');"