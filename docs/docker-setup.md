# Docker Setup Guide for E-commerce Platform

This guide explains how to set up and run the e-commerce platform using Docker containers with the following architecture:

-   **Nginx**: API Gateway routing requests to appropriate services
-   **Customer Service**: Handles customer management operations
-   **Order Service**: Manages orders, cart, and checkout processes
-   **Redis**: Shared cache and session storage for both services

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│                 │    │                  │    │                 │
│     Nginx       │────│  Customer Service │    │  Order Service  │
│  (API Gateway)  │    │    Port: 3001    │    │   Port: 3002    │
│   Port: 80      │    │   gRPC: 50051    │    │  gRPC: 50052    │
│                 │    │                  │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         │                       └───────┬───────────────┘
         │                               │
         │              ┌─────────────────────────────────┐
         │              │                                 │
         └──────────────│            Redis                │
                        │       (Shared Cache)            │
                        │         Port: 6379              │
                        │                                 │
                        └─────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

-   Docker and Docker Compose installed
-   Node.js 18+ (for local development)
-   Git

### 1. Development Setup (Recommended)

```bash
# Clone and navigate to the project
cd /path/to/my-ecommerce-platform

# Run the automated setup script
npm run dev:setup

# This will:
# - Install dependencies
# - Generate gRPC proto files
# - Build Docker images
# - Start all services
# - Perform health checks
```

### 2. Manual Setup

```bash
# Install dependencies
npm install

# Generate gRPC proto files
npm run proto:generate

# Build Docker images
npm run docker:build

# Start all services
npm run docker:up:detached

# Check logs
npm run docker:logs
```

## 📋 Available Services

| Service          | URL                   | Description                       |
| ---------------- | --------------------- | --------------------------------- |
| API Gateway      | http://localhost      | Nginx routing all API requests    |
| Customer Service | http://localhost:3001 | Direct access to customer service |
| Order Service    | http://localhost:3002 | Direct access to order service    |
| Redis            | localhost:6379        | Cache and session storage         |

## 🛠️ Development Workflows

### Option 1: Full Docker (Recommended for Production-like Testing)

```bash
npm run docker:up:detached
npm run docker:logs
```

### Option 2: Hybrid Development (Docker for Infrastructure, Local for Services)

```bash
# Start only Redis and Nginx in Docker
npm run dev:hybrid

# Services run locally with hot reload
# Redis and Nginx provide the infrastructure
```

### Option 3: Full Local Development

```bash
# Start Redis and Nginx separately or use external services
npm run dev:local
```

## 📡 API Endpoints

All API requests should go through the Nginx gateway at `http://localhost`:

### Customer Service Routes

-   `GET /api/customers/:id` - Get customer by ID
-   `POST /api/customers` - Create new customer
-   `PUT /api/customers/:id` - Update customer
-   `DELETE /api/customers/:id` - Delete customer
-   `POST /api/auth/login` - Customer authentication
-   `POST /api/auth/register` - Customer registration

### Order Service Routes

-   `GET /api/orders/:id` - Get order by ID
-   `GET /api/orders/customer/:customerId` - Get customer's orders
-   `POST /api/orders` - Create new order
-   `PUT /api/orders/:id` - Update order
-   `DELETE /api/orders/:id` - Cancel order
-   `GET /api/cart/:customerId` - Get customer's cart
-   `POST /api/cart/add` - Add item to cart
-   `PUT /api/cart/update` - Update cart item
-   `DELETE /api/cart/remove` - Remove item from cart

### Health Checks

-   `GET /health` - Gateway health check
-   `GET /api/customers/health` - Customer service health
-   `GET /api/orders/health` - Order service health

## 🔧 Docker Commands

### Basic Operations

```bash
# Start all services
npm run docker:up

# Start in background
npm run docker:up:detached

# Stop all services
npm run docker:down

# View logs
npm run docker:logs

# Rebuild images
npm run docker:build

# Clean up everything
npm run docker:clean
```

### Individual Service Management

```bash
# Start specific services
npm run docker:customer
npm run docker:order
npm run docker:nginx
npm run docker:redis

# View specific service logs
npm run logs:customer
npm run logs:order
npm run logs:nginx
npm run logs:redis
```

### Health Monitoring

```bash
# Check all services health
npm run health:check

# View service status
docker-compose ps

# View resource usage
docker stats
```

## 🌐 gRPC Inter-Service Communication

Services communicate internally using gRPC:

-   **Customer Service gRPC**: `customer-service:50051`
-   **Order Service gRPC**: `order-service:50052`

### Proto Files Location

-   `app/shared/proto/customer.proto` - Customer service definitions
-   `app/shared/proto/order.proto` - Order service definitions

### Generated Files

-   `app/shared/generated/` - Generated gRPC client/server code

## 💾 Redis Configuration

Redis is configured for optimal performance and persistence:

-   **Memory Policy**: `allkeys-lru` (256MB limit)
-   **Persistence**: Both AOF and RDB enabled
-   **Networking**: Available to all services in Docker network

### Redis Key Patterns

-   `session:*` - User sessions
-   `customer:*` - Customer cache
-   `order:*` - Order cache
-   `cart:*` - Shopping cart data

## 🔧 Environment Variables

### Development (.env.development)

```env
NODE_ENV=development
REDIS_HOST=localhost
REDIS_PORT=6379
CUSTOMER_SERVICE_PORT=3001
ORDER_SERVICE_PORT=3002
CUSTOMER_SERVICE_GRPC_PORT=50051
ORDER_SERVICE_GRPC_PORT=50052
```

### Production

```env
NODE_ENV=production
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=your_secure_password
LOG_LEVEL=info
```

## 🚀 Production Deployment

```bash
# Build for production
npm run prod:build

# Deploy to production
npm run prod:deploy

# Or manually
npm run prod:start
```

Production deployment includes:

-   Resource limits and reservations
-   Health checks and restart policies
-   Optimized configurations
-   Security enhancements

## 🔍 Troubleshooting

### Common Issues

1. **Port Conflicts**

    ```bash
    # Check what's using the ports
    lsof -i :80 -i :3001 -i :3002 -i :6379
    ```

2. **Services Not Starting**

    ```bash
    # Check Docker logs
    docker-compose logs [service-name]

    # Check service health
    docker-compose ps
    ```

3. **gRPC Connection Issues**

    ```bash
    # Test gRPC connectivity
    docker-compose exec customer-service nc -z order-service 50052
    ```

4. **Redis Connection Problems**
    ```bash
    # Test Redis connectivity
    docker-compose exec redis redis-cli ping
    ```

### Debug Mode

Enable detailed logging:

```bash
# Set environment variable
export DEBUG=*

# Or modify docker-compose.yml to add:
environment:
  - DEBUG=*
  - LOG_LEVEL=debug
```

## 📊 Monitoring and Metrics

### Health Checks

All services include health check endpoints and Docker health checks configured.

### Logging

-   Structured logging with correlation IDs
-   Log aggregation through Docker logging drivers
-   Service-specific log levels

### Performance Monitoring

```bash
# Monitor resource usage
docker stats

# Monitor service performance
docker-compose exec nginx curl -s http://localhost/health
```

## 🔐 Security Considerations

### Development

-   Services communicate over internal Docker network
-   Redis has no authentication (development only)
-   All ports exposed for debugging

### Production

-   Redis authentication enabled
-   Network policies restrict external access
-   SSL/TLS termination at Nginx level
-   Resource limits prevent DoS attacks

## 📝 Next Steps

1. **Add SSL/TLS**: Configure Nginx with SSL certificates
2. **Database Integration**: Add PostgreSQL or MongoDB containers
3. **Monitoring Stack**: Add Prometheus, Grafana, and Jaeger
4. **CI/CD Pipeline**: Integrate with GitHub Actions or similar
5. **Load Balancing**: Scale services horizontally
6. **Message Queue**: Add RabbitMQ or Apache Kafka for async processing

## 🤝 Contributing

When adding new services or modifying existing ones:

1. Update proto files if gRPC interfaces change
2. Add health check endpoints
3. Update Nginx routing configuration
4. Add corresponding Docker scripts
5. Update this documentation

## 📚 Additional Resources

-   [Docker Compose Documentation](https://docs.docker.com/compose/)
-   [Nginx Configuration Guide](https://nginx.org/en/docs/)
-   [Redis Configuration](https://redis.io/documentation)
-   [gRPC Node.js Guide](https://grpc.io/docs/languages/node/)
-   [NestJS Microservices](https://docs.nestjs.com/microservices/basics)
