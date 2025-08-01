# E-Commerce Platform

This platform provides a flexible e-commerce solution that can integrate with multiple commerce providers while maintaining a consistent API interface. Built using a microservices architecture, it ensures scalability, maintainability, and provider-agnostic operations.

## Key Features

-   🏗️ Microservices Architecture
-   🔌 Multi-Provider Support
-   🔄 Data Normalization Layer
-   ☁️ Cloud-Native (AWS)
-   📦 Monorepo Structure (Nx)
-   🔧 TypeScript/Node.js Stack

## High-Level Design

```mermaid
graph TB

    %% --- Shared Libraries Section ---
    subgraph SharedLibsBg[" "]
        style SharedLibsBg fill:#1E2B38,stroke:#4FC3F7,stroke-width:2px,color:#E0F7FA
        SharedLibs["🔗 Shared Libraries"]
        Core["Core Commerce (lib)"]
        AWSLib["AWS Kit (lib)"]
        Common["Common (lib), Ex: Config details"]
        SharedLibs --> Core
        SharedLibs --> AWSLib
        SharedLibs --> Common
    end

    %% --- Shared Resources Section ---
    subgraph SharedResBg[" "]
        style SharedResBg fill:#263238,stroke:#81D4FA,stroke-width:2px,color:#E0F2F1
        SharedRes["📦 Shared Resources"]
        Logging["📝 Logging Utilities"]
        Types["🧾 Type Definitions"]
        Etc["Etc.."]
        SharedRes --> Logging
        SharedRes --> Types
        SharedRes --> Etc
    end

    %% --- Client Section ---
    subgraph ClientSection["Client Applications"]
        style ClientSection fill:#212121,stroke:#FFD54F,stroke-width:2px,color:#FFF8E1
        Client["Client App"]
    end

    %% --- Microservices Section ---
    subgraph MicroservicesSection["Microservices"]
        style MicroservicesSection fill:#263238,stroke:#FFB74D,stroke-width:2px,color:#FFF3E0
        Customer["Customer Service"]
        Order["Order Service"]
    end

    %% --- Commerce Providers Section ---
    subgraph Providers["Commerce Providers"]
        style Providers fill:#311B92,stroke:#CE93D8,stroke-width:2px,color:#F3E5F5
        CT["CommerceTools"]
        OC["OneCommerce"]
    end

    %% --- AWS Services Section ---
    subgraph AWS["AWS Services"]
        style AWS fill:#1A237E,stroke:#4FC3F7,stroke-width:2px,color:#E1F5FE
        S3["S3"]
        DynamoDB["DynamoDB"]
    end

    %% --- Arrows / Connections ---
    Client --> Customer
    Client --> Order

    Customer --> SharedLibs
    Order --> SharedLibs
    Customer --> SharedRes
    Order --> SharedRes

    Core --> CT
    Core --> OC

    AWSLib --> S3
    AWSLib --> DynamoDB


```

## Architecture Components

### Microservices

-   **Customer Service**: Manages customer data and operations
-   **Order Service**: Handles order processing and management

### Core Libraries

1. **Core Commerce**

    - Provider-agnostic commerce operations
    - Data normalization layer
    - Factory pattern for provider instantiation
    - Standardized interfaces

2. **AWS Kit**

    - S3 service integration
    - DynamoDB service integration
    - AWS utility functions

3. **Common**
    - Shared configurations
    - Common interfaces
    - Utility functions

### Shared Resources

-   Logging utilities
-   Pagination helpers
-   Security functions
-   Type definitions
-   Validation helpers

## Technical Stack

-   **Framework**: NestJS
-   **Language**: TypeScript
-   **Package Management**: npm
-   **Monorepo Tool**: Nx
-   **Cloud Provider**: AWS
-   **Build Tool**: Webpack
-   **Linting**: ESLint

## Project Structure

```
app/
├── libs/                    # Shared libraries
│   ├── aws-kit/            # AWS integration
│   ├── common/             # Common utilities
│   └── core-commerce/      # Core commerce logic
├── services/               # Microservices
│   ├── customer/           # Customer service
│   └── order/             # Order service
└── shared/                # Shared utilities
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
│    Service      │ core-commerce  │    aws-kit     │
├─────────────────┼────────────────┼────────────────┤
│ Customer (Prod) │    v2.0.0      │    v1.5.0      │
│ Order (Prod)    │    v1.8.0      │    v1.4.0      │
└─────────────────┴────────────────┴────────────────┘
```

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


```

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
