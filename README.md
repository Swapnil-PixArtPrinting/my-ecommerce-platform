# E-Commerce Platform

This platform provides a flexible e-commerce solution that can integrate with multiple commerce providers while maintaining a consistent API interface. Built using a **microservices architecture with Docker containerization**, it ensures scalability, maintainability, and provider-agnostic operations.

## 🚀 Key Features

-   🏗️ **Microservices Architecture** with Docker containers
-   🌐 **API Gateway** (Nginx) for intelligent request routing
-   🔌 **Multi-Provider Support** (CommerceTools, OneCommerce, etc.)
-   🔄 **Data Normalization Layer** for consistent APIs
-   ☁️ **Cloud-Native** (AWS) with local development support
-   📦 **Monorepo Structure** (Nx) for code organization
-   🔧 **TypeScript/Node.js Stack** with NestJS framework
-   🚀 **gRPC Inter-Service Communication** for high performance
-   💾 **Redis Caching** for improved performance and session management
-   🐳 **Full Docker Support** for development, testing, and production

## 🏗️ High-Level Architecture

### System Overview

```mermaid
graph TB
    subgraph "External Clients"
        Web[Web App]
        Mobile[Mobile App]
        API[API Clients]
    end

    subgraph "Docker Infrastructure"
        subgraph "API Gateway Layer"
            Nginx[🌍 Nginx<br/>Load Balancer<br/>Port: 80]
        end

        subgraph "Application Services"
            CustomerSvc[👥 Customer Service<br/>Port: 3001<br/>gRPC: 50051]
            OrderSvc[📦 Order Service<br/>Port: 3002<br/>gRPC: 50052]
        end

        subgraph "Data Layer"
            Redis[� Redis Cache<br/>Port: 6379]
        end

        subgraph "Shared Libraries"
            CoreLib[🔧 Core Commerce]
            CommonLib[📚 Common Utils]
            AWSLib[☁️ AWS Kit]
        end
    end

    subgraph "External Providers"
        CT[CommerceTools]
        OC[OneCommerce]
        AWS[AWS Services S3  DynamoDB]
    end

    %% Client connections
    Web --> Nginx
    Mobile --> Nginx
    API --> Nginx

    %% Gateway routing
    Nginx -->|/api/customers/*| CustomerSvc
    Nginx -->|/api/orders/*| OrderSvc
    Nginx -->|/api/cart/*| OrderSvc

    %% Service dependencies
    CustomerSvc --> Redis
    OrderSvc --> Redis
    CustomerSvc -.->|gRPC| OrderSvc

    %% Library usage
    CustomerSvc --> CoreLib
    CustomerSvc --> CommonLib
    CustomerSvc --> AWSLib
    OrderSvc --> CoreLib
    OrderSvc --> CommonLib
    OrderSvc --> AWSLib

    %% External integrations
    CoreLib --> CT
    CoreLib --> OC
    AWSLib --> AWS

    %% Styling
    classDef serviceStyle fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef gatewayStyle fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef dataStyle fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef libStyle fill:#f1f8e9,stroke:#33691e,stroke-width:2px
    classDef externalStyle fill:#fce4ec,stroke:#880e4f,stroke-width:2px

    class CustomerSvc,OrderSvc serviceStyle
    class Nginx gatewayStyle
    class Redis dataStyle
    class CoreLib,CommonLib,AWSLib libStyle
    class CT,OC,AWS externalStyle
```

### Docker Container Architecture

```mermaid
graph TB
    subgraph "Docker Network: ecommerce-network"
        subgraph "nginx-container"
            N[Nginx<br/>API Gateway<br/>:80, :443]
        end

        subgraph "customer-service-container"
            CS[Customer Service<br/>NestJS App<br/>:3000, :50051]
        end

        subgraph "order-service-container"
            OS[Order Service<br/>NestJS App<br/>:3000, :50052]
        end

        subgraph "redis-container"
            R[Redis Cache<br/>:6379]
        end
    end

    subgraph "Host System"
        Host[Docker Host<br/>Port Mappings]
    end

    subgraph "External Network"
        Internet[Internet<br/>HTTP/HTTPS Traffic]
    end

    %% Container communication
    N -->|proxy_pass| CS
    N -->|proxy_pass| OS
    CS -->|Redis Client| R
    OS -->|Redis Client| R
    CS -.->|gRPC :50051| OS
    OS -.->|gRPC :50052| CS

    %% Host mappings
    Host -->|:80| N
    Host -->|:3001| CS
    Host -->|:3002| OS
    Host -->|:6379| R

    %% External access
    Internet --> Host

    %% Styling
    classDef containerStyle fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef networkStyle fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef externalStyle fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px

    class N,CS,OS,R containerStyle
    class Host networkStyle
    class Internet externalStyle
```

### Request Flow Architecture

```mermaid
sequenceDiagram
    participant C as Client
    participant N as Nginx Gateway
    participant CS as Customer Service
    participant OS as Order Service
    participant R as Redis Cache
    participant P as Commerce Provider

    Note over C,P: Complete Request Flow Example

    C->>N: POST /api/customers/login
    N->>CS: Route to Customer Service
    CS->>R: Check session cache
    R-->>CS: Cache miss
    CS->>P: Authenticate with provider
    P-->>CS: Customer data
    CS->>R: Cache customer session
    CS-->>N: Authentication response
    N-->>C: Login successful

    Note over C,P: Cross-Service Communication

    C->>N: POST /api/orders
    N->>OS: Route to Order Service
    OS->>R: Get customer session
    R-->>OS: Session data
    OS->>CS: gRPC: ValidateCustomer
    CS->>R: Check customer cache
    R-->>CS: Customer data
    CS-->>OS: Customer validated
    OS->>P: Create order
    P-->>OS: Order created
    OS->>R: Cache order
    OS-->>N: Order response
    N-->>C: Order created
```

### Service Communication Patterns

```mermaid
graph LR
    subgraph "Communication Types"
        subgraph "Synchronous"
            HTTP[HTTP/REST<br/>External APIs]
            gRPC[gRPC<br/>Inter-Service]
        end

        subgraph "Asynchronous"
            Events[Event Bus<br/>Future Enhancement]
            Queue[Message Queue<br/>Future Enhancement]
        end

        subgraph "Data Layer"
            Cache[Redis Cache<br/>Session & Data]
            Storage[Persistent Storage<br/>AWS Services]
        end
    end

    HTTP --> gRPC
    gRPC --> Cache
    Cache --> Storage

    classDef syncStyle fill:#e3f2fd,stroke:#0277bd,stroke-width:2px
    classDef asyncStyle fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef dataStyle fill:#f1f8e9,stroke:#388e3c,stroke-width:2px

    class HTTP,gRPC syncStyle
    class Events,Queue asyncStyle
    class Cache,Storage dataStyle
```

## 🏛️ Architecture Components

### 🚀 Infrastructure Layer

#### **Nginx API Gateway**

-   **Purpose**: Single entry point for all client requests
-   **Features**: Load balancing, rate limiting, SSL termination
-   **Routing**: Path-based routing to appropriate microservices
-   **Health Checks**: Built-in health monitoring
-   **Configuration**: `/docker/nginx/`

#### **Redis Cache**

-   **Purpose**: Shared cache and session storage
-   **Performance**: Sub-millisecond response times
-   **Persistence**: AOF + RDB for data durability
-   **Use Cases**: User sessions, API responses, cart data
-   **Configuration**: `/docker/redis/redis.conf`

### 🎯 Microservices Layer

#### **Customer Service**

```mermaid
graph TB
    subgraph "Customer Service Architecture"
        API[REST API<br/>Port: 3001]
        gRPC_Server[gRPC Server<br/>Port: 50051]
        Controller[Customer Controller]
        Service[Customer Service]
        Repository[Customer Repository]

        API --> Controller
        gRPC_Server --> Controller
        Controller --> Service
        Service --> Repository
        Service --> Cache[Redis Cache]
        Repository --> Provider[Commerce Provider]
    end

    classDef apiStyle fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef serviceStyle fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef dataStyle fill:#fff3e0,stroke:#f57c00,stroke-width:2px

    class API,gRPC_Server apiStyle
    class Controller,Service serviceStyle
    class Repository,Cache,Provider dataStyle
```

**Responsibilities:**

-   Customer registration and authentication
-   Customer profile management
-   Customer lookup and validation
-   Session management

**API Endpoints:**

-   `GET /api/customers/:id` - Get customer details
-   `POST /api/customers` - Create new customer
-   `PUT /api/customers/:id` - Update customer
-   `POST /api/auth/login` - Customer authentication

#### **Order Service**

```mermaid
graph TB
    subgraph "Order Service Architecture"
        API[REST API<br/>Port: 3002]
        gRPC_Server[gRPC Server<br/>Port: 50052]
        OrderController[Order Controller]
        CartController[Cart Controller]
        OrderService[Order Service]
        CartService[Cart Service]
        OrderRepo[Order Repository]
        CartRepo[Cart Repository]

        API --> OrderController
        API --> CartController
        gRPC_Server --> OrderController
        OrderController --> OrderService
        CartController --> CartService
        OrderService --> OrderRepo
        CartService --> CartRepo
        OrderService --> Cache[Redis Cache]
        CartService --> Cache
        OrderService -.->|gRPC| CustomerSvc[Customer Service]
    end

    classDef apiStyle fill:#ffebee,stroke:#c62828,stroke-width:2px
    classDef serviceStyle fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef dataStyle fill:#fff3e0,stroke:#f57c00,stroke-width:2px

    class API,gRPC_Server apiStyle
    class OrderController,CartController,OrderService,CartService serviceStyle
    class OrderRepo,CartRepo,Cache,CustomerSvc dataStyle
```

**Responsibilities:**

-   Order creation and management
-   Shopping cart operations
-   Order status tracking
-   Customer validation (via gRPC)

**API Endpoints:**

-   `GET /api/orders/:id` - Get order details
-   `POST /api/orders` - Create new order
-   `GET /api/cart/:customerId` - Get customer cart
-   `POST /api/cart/add` - Add item to cart

### 📚 Shared Libraries Layer

#### **1. Core Commerce Library**

```mermaid
graph TB
    subgraph "Core Commerce Architecture"
        Interface[Commerce Interface]
        Factory[Provider Factory]
        Normalizer[Data Normalizer]

        subgraph "Providers"
            CT[CommerceTools<br/>Provider]
            OC[OneCommerce<br/>Provider]
            Custom[Custom<br/>Provider]
        end

        Interface --> Factory
        Factory --> CT
        Factory --> OC
        Factory --> Custom
        Interface --> Normalizer
    end

    classDef interfaceStyle fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef providerStyle fill:#f3e5f5,stroke:#4a148c,stroke-width:2px

    class Interface,Factory,Normalizer interfaceStyle
    class CT,OC,Custom providerStyle
```

**Purpose**: Provider-agnostic commerce operations
**Features**:

-   Unified API across different commerce platforms
-   Data normalization and transformation
-   Factory pattern for provider instantiation
-   Standardized error handling

#### **2. AWS Kit Library**

**Purpose**: AWS services integration
**Services**: S3 file storage, DynamoDB operations
**Features**: Connection pooling, error handling, retry logic

#### **3. Common Library**

**Purpose**: Shared utilities and configurations
**Components**: Configuration management, common interfaces, utility functions

## 🛠️ Technical Stack

### **Backend Framework**

-   **NestJS**: Enterprise-grade Node.js framework
-   **TypeScript**: Type-safe development
-   **Decorators**: Clean, declarative code structure

### **Infrastructure**

-   **Docker**: Containerization for all services
-   **Docker Compose**: Multi-container orchestration
-   **Nginx**: High-performance web server and reverse proxy
-   **Redis**: In-memory data structure store

### **Communication**

-   **REST APIs**: External client communication
-   **gRPC**: High-performance inter-service communication
-   **HTTP/2**: Modern web protocol support

### **Development Tools**

-   **Nx**: Monorepo management and build optimization
-   **ESLint**: Code linting and quality assurance
-   **Prettier**: Code formatting
-   **Husky**: Git hooks for quality gates

### **Cloud Services**

-   **AWS S3**: Object storage
-   **AWS DynamoDB**: NoSQL database
-   **AWS CloudFormation**: Infrastructure as Code

## 📁 Project Structure

```
my-ecommerce-platform/
├── 🐳 docker/                     # Docker configurations
│   ├── nginx/                     # Nginx configurations
│   │   ├── nginx.conf            # Main nginx config
│   │   └── conf.d/default.conf   # API gateway routing
│   ├── redis/redis.conf          # Redis optimization
│   ├── customer-service/         # Customer service Docker
│   └── order-service/            # Order service Docker
├── 📱 app/                        # Application source code
│   ├── libs/                     # Shared libraries
│   │   ├── aws-kit/             # AWS integration library
│   │   ├── common/              # Common utilities library
│   │   └── core-commerce/       # Core commerce library
│   ├── services/                # Microservices
│   │   ├── customer/            # Customer service
│   │   └── order/               # Order service
│   └── shared/                  # Shared utilities
│       ├── proto/               # gRPC protocol definitions
│       ├── grpc.service.ts      # gRPC utilities
│       ├── redis.service.ts     # Redis utilities
│       ├── logging.ts           # Logging utilities
│       ├── pagination.ts        # Pagination helpers
│       ├── security.ts          # Security functions
│       ├── types.ts             # Type definitions
│       └── validation.ts        # Validation helpers
├── 📚 docs/                      # Documentation
│   ├── docker-setup.md          # Docker setup guide
│   ├── aws-deployment.md        # AWS deployment guide
│   └── library-versioning.md    # Library versioning guide
├── 🛠️ scripts/                   # Automation scripts
│   ├── dev-setup.sh             # Development setup
│   └── deploy-prod.sh           # Production deployment
├── 🐳 docker-compose.yml         # Development orchestration
├── 🐳 docker-compose.prod.yml    # Production orchestration
├── 📄 package.json               # Project dependencies
├── 🔧 nx.json                    # Nx workspace configuration
└── 📝 README.md                  # This file
```

## 🚀 Quick Start Guide

### Prerequisites

-   **Docker** and **Docker Compose** installed
-   **Node.js 18+** for local development
-   **Git** for version control

### Development Setup

#### Option 1: Automated Setup (Recommended)

```bash
# Clone and navigate to project
cd /path/to/my-ecommerce-platform

# Run automated setup
npm run dev:setup

# This script will:
# ✅ Install dependencies
# ✅ Generate gRPC proto files
# ✅ Build Docker images
# ✅ Start all services
# ✅ Run health checks
```

#### Option 2: Manual Setup

```bash
# Install dependencies
npm install

# Generate gRPC proto files
npm run proto:generate

# Build services
npm run build:all

# Start with Docker
npm run docker:up:detached

# Check logs
npm run docker:logs
```

### Available Services After Setup

| Service             | URL                            | Description              |
| ------------------- | ------------------------------ | ------------------------ |
| 🌍 **API Gateway**  | http://localhost               | Main entry point (Nginx) |
| 👥 **Customer API** | http://localhost/api/customers | Customer operations      |
| 📦 **Order API**    | http://localhost/api/orders    | Order management         |
| 🛒 **Cart API**     | http://localhost/api/cart      | Shopping cart            |
| ❤️ **Health Check** | http://localhost/health        | System status            |

### Development Workflows

#### Full Docker Development

```bash
npm run docker:up:detached    # Start all services
npm run docker:logs           # View logs
npm run health:check          # Check service health
```

#### Hybrid Development (Docker + Local)

```bash
npm run dev:hybrid            # Start infrastructure in Docker
                             # Services run locally with hot reload
```

#### Local Development Only

```bash
npm run dev:local            # Run services locally
                            # (requires external Redis/Nginx)
```

## 🛠️ Development Commands

### Docker Operations

```bash
# Container Management
npm run docker:build         # Build all images
npm run docker:up            # Start all services (foreground)
npm run docker:up:detached   # Start all services (background)
npm run docker:down          # Stop all services
npm run docker:clean         # Clean up everything

# Individual Services
npm run docker:customer      # Start customer service only
npm run docker:order         # Start order service only
npm run docker:nginx         # Start nginx only
npm run docker:redis         # Start redis only

# Logging
npm run logs:all             # View all service logs
npm run logs:customer        # Customer service logs
npm run logs:order           # Order service logs
npm run logs:nginx           # Nginx logs
npm run logs:redis           # Redis logs
```

### Build Operations

```bash
# Service Builds
npm run build:customer       # Build customer service
npm run build:order          # Build order service
npm run build:all            # Build all services

# Library Builds
npm run watch:lib            # Watch mode for libraries
npm run bump:common          # Bump common library version
npm run bump:core-commerce   # Bump core-commerce version
```

### gRPC Proto Generation

```bash
npm run proto:generate       # Generate all proto files
npm run proto:customer       # Generate customer proto only
npm run proto:order          # Generate order proto only
```

## 🌐 API Documentation

### Customer Service Endpoints

#### Authentication

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "securepassword"
}
```

#### Customer Management

```http
# Get customer
GET /api/customers/{id}
Authorization: Bearer {token}

# Create customer
POST /api/customers
Content-Type: application/json

{
  "email": "new@customer.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "securepassword"
}

# Update customer
PUT /api/customers/{id}
Content-Type: application/json

{
  "firstName": "Updated Name"
}
```

### Order Service Endpoints

#### Order Management

```http
# Get order
GET /api/orders/{id}
Authorization: Bearer {token}

# Create order
POST /api/orders
Content-Type: application/json

{
  "customerId": "customer-123",
  "items": [
    {
      "productId": "product-456",
      "quantity": 2,
      "price": 29.99
    }
  ]
}

# Get customer orders
GET /api/orders/customer/{customerId}
Authorization: Bearer {token}
```

#### Cart Management

```http
# Get cart
GET /api/cart/{customerId}
Authorization: Bearer {token}

# Add to cart
POST /api/cart/add
Content-Type: application/json

{
  "customerId": "customer-123",
  "productId": "product-456",
  "quantity": 1
}

# Update cart item
PUT /api/cart/update
Content-Type: application/json

{
  "customerId": "customer-123",
  "lineItemId": "item-789",
  "quantity": 3
}
```

## 🏭 Production Deployment

### Build for Production

```bash
npm run prod:build           # Build optimized production images
npm run prod:deploy          # Full production deployment
npm run prod:start           # Start production services
npm run prod:stop            # Stop production services
```

### Production Environment Variables

```env
# Production .env file
NODE_ENV=production
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=your_secure_password
LOG_LEVEL=info

# AWS Configuration
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key

# Service URLs
CUSTOMER_SERVICE_GRPC_URL=customer-service:50051
ORDER_SERVICE_GRPC_URL=order-service:50052
```

### Production Features

-   **Resource Limits**: CPU and memory constraints
-   **Health Checks**: Automatic service monitoring
-   **Restart Policies**: Automatic recovery from failures
-   **Security**: Network isolation and access controls
-   **Monitoring**: Structured logging and metrics

## 🔧 Troubleshooting

### Common Issues

#### Port Conflicts

```bash
# Check what's using the ports
lsof -i :80 -i :3001 -i :3002 -i :6379

# Kill processes if needed
sudo kill -9 $(lsof -ti:80)
```

#### Services Not Starting

```bash
# Check Docker status
docker-compose ps

# View service logs
docker-compose logs [service-name]

# Restart specific service
docker-compose restart [service-name]
```

#### gRPC Connection Issues

```bash
# Test gRPC connectivity
docker-compose exec customer-service nc -z order-service 50052

# Check gRPC health
grpc_health_probe -addr=localhost:50051
```

#### Redis Connection Problems

```bash
# Test Redis connectivity
docker-compose exec redis redis-cli ping

# Check Redis info
docker-compose exec redis redis-cli info
```

### Debug Mode

```bash
# Enable detailed logging
export DEBUG=*
export LOG_LEVEL=debug

# Run with debug flags
npm run docker:up
```

## 📊 Monitoring and Observability

### Health Checks

```bash
# Check all services
npm run health:check

# Individual health checks
curl http://localhost/health              # Gateway
curl http://localhost:3001/health         # Customer Service
curl http://localhost:3002/health         # Order Service
```

### Performance Monitoring

```bash
# Docker resource usage
docker stats

# Service performance
docker-compose exec nginx curl -s http://localhost/health
```

### Logging

-   **Structured Logging**: JSON format with correlation IDs
-   **Log Levels**: Error, Warn, Info, Debug
-   **Log Aggregation**: Centralized through Docker logging drivers

## 🔒 Security Considerations

### Development Environment

-   Services communicate over internal Docker network
-   Redis has no authentication (development only)
-   All ports exposed for debugging purposes

### Production Environment

-   Redis authentication enabled with strong passwords
-   Network policies restrict external access
-   SSL/TLS termination at Nginx level
-   Resource limits prevent DoS attacks
-   Secrets management through environment variables

## 🔄 Version Management and Development Strategy

│ └── order/ # Order service
└── shared/ # Shared utilities

```

## Version Management and Development Strategy

#### Version Strategy

-   Each shared library (core-commerce, aws-kit, common) follows semantic versioning (MAJOR.MINOR.PATCH)
-   Only two production versions of each library are maintained:
    -   Current Version (N): Used by Customer Service
    -   Legacy Version (N-1): Used by Order Service

#### Version Compatibility Matrix Example

```

┌─────────────────┬────────────────┬────────────────┐
│ Service │ core-commerce │ aws-kit │
├─────────────────┼────────────────┼────────────────┤
│ Customer (Prod) │ v2.0.0 │ v1.5.0 │
│ Order (Prod) │ v1.8.0 │ v1.4.0 │
└─────────────────┴────────────────┴────────────────┘

````

### Development Workflows

#### Feature/Fix in Library + Service Together (Single PR)

```mermaid

flowchart TD
  subgraph Dev[👨 Developer Workflow]
    A1["Create branch from main
    ─────────────
    $ git checkout main && git pull
    $ git checkout -b feat/new-discount-rule"] -->

    A2["Fix bug or add feature in core-commerce
    ─────────────
    Edit files in libs/core-commerce, bump version:
    $ npm version patch"] -->

    A3["Update customer service to use new version
    ─────────────
    In package.json:
    core-commerce\@2.1.3"] -->

    A4["Commit & push all changes
    ─────────────
    $ git add . && git commit -m 'feat: use core-commerce\@2.1.3'
    $ git push origin feat/new-discount-rule"] -->

    A5["Raise single PR for both lib + service
    ─────────────
    Use GitHub or GitLab UI"]
  end

  subgraph CI[⚙️ CI/CD Pipeline]
    B1["Detect changes in libs/core-commerce/**
    → Publish to AWS CodeArtifact"] -->

    B2["core-commerce\@2.1.3 available for install"]

    B3["Detect changes in services/customer/**
    → Trigger customer-service pipeline"] -->

    B4["Build, test, and deploy customer-service"]
  end

  A5 --> B1
  B1 --> B2
  A5 --> B3
  B3 --> B4


````

#### 🛠 Feature or Bug Fix in Order/Customer Service Only

```mermaid

flowchart TD
  subgraph Dev[👨‍💻 Developer Workflow]
    A1["Create branch from main
    ─────────────
    $ git checkout main && git pull
    $ git checkout -b fix/order-cancel-bug"] -->

    A2["Fix bug or add feature in service code
    ─────────────
    Edit files under services/order"] -->

    A3["Test and run locally
    ─────────────
    $ nx serve order-service"] -->

    A4["Commit & push changes
    ─────────────
    $ git add . && git commit -m 'fix: cancel bug in order-service'
    $ git push origin fix/order-cancel-bug"] -->

    A5["Raise PR to main
    ─────────────
    Use GitHub/GitLab UI"]
  end

  subgraph CI[⚙️ CI/CD Pipeline]
    B1["Detect changes in services/order/**"] -->
    B2["Trigger order-service pipeline → Build & Deploy"]
  end

  A5 --> B1
  B1 --> B2


```

#### Feature Development in library

```mermaid

flowchart TB

  subgraph DevFlow["🧑‍💻 Dev Flow"]
    A1["Start"] --> A2{"Target Version?"}
    A2 -- "Current (N)" --> B1["Create feature branch from main"]
    A2 -- "Legacy (N-1)" --> B2["Create feature branch from release/v(N-1).x"]

    B1 --> C1["Develop Feature in core-commerce"]
    B2 --> C2["Develop Feature in core-commerce"]

    C1 --> D1{"Breaking Change?"}
    C2 --> D2{"Breaking Change?"}

    D1 -- "Yes" --> E1["Run: npm version major"]
    D1 -- "No" --> F1["Run: npm version minor"]

    D2 -- "Yes" --> E2["Run: npm version major"]
    D2 -- "No" --> F2["Run: npm version minor"]

    E1 --> G1["Update Customer Service"]
    F1 --> G1
    E2 --> G2["Update Order Service"]
    F2 --> G2

    G1 --> H1["Test Customer Service Locally"]
    G2 --> H2["Test Order Service Locally"]

    H1 --> I1["Commit + Push"]
    H2 --> I2["Commit + Push"]

    I1 --> J1["Raise PR (lib + customer service)"]
    I2 --> J2["Raise PR (lib + order service)"]
  end

  subgraph CICD["⚙️ CI/CD"]
    J1 --> K1["CI: Publish lib to CodeArtifact"]
    J1 --> K2["CI: Deploy Customer Service"]

    J2 --> K3["CI: Publish lib to CodeArtifact"]
    J2 --> K4["CI: Deploy Order Service"]
  end


```

#### 2. Bug Fix in library

```mermaid

flowchart TB


  subgraph BugFixDecision["🐞 Bug Fix Decision"]
    A[Bug Reported] --> B{Which Version Affected?}
    B -- Current (N) --> C[Fix directly in main branch]
    B -- Legacy (N-1) --> D[Create hotfix branch]
  end

  subgraph FixDeploy["🔧 Fix & Deploy"]
    C --> E[Run tests and bump patch version]
    E --> F[Commit, Push, Raise PR]

    D --> G[Fix and bump patch version]
    G --> H[Commit, Push, Raise PR]
    H --> I[Deploy to Order Service]
    G --> J[Cherry-pick fix to main]
  end

  subgraph CICD["⚙️ CI/CD"]
    F --> K[CI: Publish to CodeArtifact]
    F --> L[CI: Deploy Customer Service]

    I --> M[CI: Deploy Order Service]
    J --> N[Ensure fix merged to main]
  end


```

#### ✅ Local Dev + Prod Debugging Strategy

```mermaid

flowchart TD
  subgraph "🛠 Local Feature or Bug Development"

    A1["Start from main branch
    ─────────────
    $ git checkout main && git pull"] -->

    A2["Create feature/hotfix branch
    ─────────────
    $ git checkout -b feat/add-customer-discount"] -->

    A3["Edit shared lib (e.g. core-commerce)
    ─────────────
    Update TS files, add tests"] -->

    A4["Bump version
    ─────────────
    $ cd libs/core-commerce && npm version patch"] -->

    A5["Update service package.json to new lib version
    ─────────────
    e.g. core-commerce\@2.1.2"] -->

    A6["Run & test service locally
    ─────────────
    $ nx serve order-service"] -->

    A7{"Need lib debugging?"}
    A7 -- "Yes" --> A8["Link lib to service
    ─────────────
    $ npm link && cd service && npm link core-commerce"]
    A7 -- "No" --> A9["Use Nx incremental builds
    ─────────────
    $ nx run-many --target=build --projects=core-commerce,order-service"]

    A8 --> A10["Run service with debugger
    ─────────────
    Use VSCode launch config or --inspect"]
    A9 --> A10

    A10 --> A11["Commit & push all changes
    ─────────────
    $ git add . && git commit -m 'feat: use core-commerce\@2.1.2' && git push"]

    A11 --> A12["Raise PR → CI builds, publishes lib, deploys service
    ─────────────
    Use GitHub PR, pipelines run"]
  end

  subgraph "🐞 Debugging a Production Issue Locally"

    P1["Check prod version of lib + service
    ─────────────
    From deployed logs or package-lock.json"] -->

    P2["Create debug branch from main
    ─────────────
    $ git checkout -b debug/prod-crash"] -->

    P3["Install same core-commerce version as prod
    ─────────────
    $ npm install core-commerce\@2.1.0"] -->

    P4["Simulate prod conditions
    ─────────────
    Load .env, mock data, config"] -->

    P5{"Bug in library?"}
    P5 -- "Yes" --> P6["Patch lib locally
    ─────────────
    Modify code in libs/core-commerce"]
    P5 -- "No" --> P8["Fix bug in service directly
    ─────────────
    Modify only service code"]

    P6 --> P7["Link patched lib to service
    ─────────────
    $ npm link core-commerce"]

    P7 --> P9["Test and debug service
    ─────────────
    $ nx serve order-service"]
    P8 --> P9

    P9 --> P10["Confirm fix → bump version → create PR
    ─────────────
    $ npm version patch && git push && raise PR"]
  end


```

## 🎯 Roadmap and Future Enhancements

### Short-term Goals (Next 3 months)

-   [ ] **Authentication & Authorization**: JWT-based auth with Redis sessions
-   [ ] **Database Integration**: PostgreSQL or MongoDB for persistent storage
-   [ ] **API Documentation**: Swagger/OpenAPI integration
-   [ ] **Unit & Integration Tests**: Comprehensive test coverage
-   [ ] **Error Handling**: Standardized error responses and logging

### Medium-term Goals (3-6 months)

-   [ ] **Message Queues**: RabbitMQ or Apache Kafka for async processing
-   [ ] **Event Sourcing**: Event-driven architecture implementation
-   [ ] **Monitoring Stack**: Prometheus, Grafana, and Jaeger integration
-   [ ] **CI/CD Pipeline**: GitHub Actions or Jenkins automation
-   [ ] **Load Balancing**: Horizontal scaling capabilities

### Long-term Goals (6+ months)

-   [ ] **Multi-tenancy**: Support for multiple stores/tenants
-   [ ] **Advanced Caching**: Distributed caching strategies
-   [ ] **Service Mesh**: Istio or Consul Connect integration
-   [ ] **GraphQL Gateway**: Unified GraphQL API layer
-   [ ] **Mobile SDK**: Native mobile application support

## 🤝 Contributing

### Development Workflow

1. **Fork the repository** and create a feature branch
2. **Follow the coding standards** defined in `.eslintrc` and `.prettierrc`
3. **Write tests** for new functionality
4. **Update documentation** for any API changes
5. **Submit a pull request** with detailed description

### Code Standards

```bash
# Before committing
npm run lint              # Check code quality
npm run format:check      # Check formatting
npm run build:all         # Ensure builds pass
npm run test              # Run tests (when available)
```

### Adding New Services

1. Create service directory under `app/services/`
2. Add Dockerfile under `docker/[service-name]/`
3. Update `docker-compose.yml` with new service
4. Add routing rules to Nginx configuration
5. Update this README with service documentation

### Adding New Libraries

1. Create library under `app/libs/`
2. Add `project.json` configuration
3. Update `tsconfig.base.json` path mappings
4. Add library to relevant service dependencies
5. Document library usage and APIs

## 📚 Additional Resources

### Documentation

-   [Docker Setup Guide](docs/docker-setup.md) - Comprehensive Docker configuration guide
-   [Troubleshooting Guide](docs/troubleshooting.md) - Common issues and solutions
-   [AWS Deployment Guide](docs/aws-deployment.md) - Production deployment on AWS
-   [Library Versioning Guide](docs/library-versioning.md) - Version management strategies

### External Resources

-   [NestJS Documentation](https://docs.nestjs.com/) - Framework documentation
-   [Docker Compose Reference](https://docs.docker.com/compose/) - Container orchestration
-   [Nginx Configuration Guide](https://nginx.org/en/docs/) - Reverse proxy setup
-   [Redis Documentation](https://redis.io/documentation) - In-memory data store
-   [gRPC Node.js Guide](https://grpc.io/docs/languages/node/) - Inter-service communication

### Tools and Extensions

-   **VS Code Extensions**: Docker, Nx Console, TypeScript, GitLens
-   **Postman Collections**: API testing collections in `postman/` directory
-   **Development Tools**: Docker Desktop, Redis GUI, Nx DevTools

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions, issues, or contributions:

-   **Issues**: Use GitHub Issues for bug reports and feature requests
-   **Discussions**: Use GitHub Discussions for general questions
-   **Documentation**: Check the `docs/` directory for detailed guides

---

**Built with ❤️ using NestJS, Docker, and modern TypeScript**

_Last updated: October 2025_
