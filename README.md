# My E-commerce Platform

A modern microservices-based e-commerce platform built with NestJS and Nx.

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

## Project Structure

```
my-ecommerce-platform/
├── administration/         # AWS Infrastructure
├── app/
│   ├── libs/              # Shared libraries
│   │   ├── aws-kit/      # AWS integration services
│   │   ├── common/       # Common utilities and configuration
│   │   └── core-commerce/# Core commerce interfaces and services
│   ├── services/         # Microservices
│   │   ├── customer/     # Customer-facing service
│   │   └── order/       # Order management service
│   └── shared/          # Shared utilities
└── docs/                # Project documentation
```

## Services

-   **Customer Service**: Handles customer registration and store information (Port 3001)
-   **Order Service**: Manages order processing and product information (Port 3000)

## Shared Libraries

### Core Commerce Library

Manages product interfaces and shared commerce services.

-   Currently maintains two active versions:
    -   v1.2.0: Used by Customer Service
    -   v1.9.2: Used by Order Service (includes enhanced features)

### Config Library

Handles shared configuration across services.

## Development

### Initial Setup

```bash
# Install dependencies
npm install

# Build all projects
nx run-many --target=build --all
```

### Development Mode

```bash
# Start all services and watch library changes
npm run dev

# Start specific service with library watch mode
npm run dev:customer  # For customer service
npm run dev:order    # For order service

# Watch only the library
npm run watch:lib
```

### Debugging

You can debug the services and library code using your preferred IDE:

1. **Using Node.js Inspector**:

    ```bash
    # Start service with inspector
    NODE_OPTIONS="--inspect" npm run dev:customer
    ```

    Then connect using your IDE's debugger or Chrome DevTools (chrome://inspect)

2. **IDE Setup**:
    - Set Node parameters: `--inspect`
    - JavaScript file: `node_modules/.bin/nx`
    - Application parameters: `serve services-customer`
    - Working directory: Project root
    - Before launch: Run `npm run watch:lib`

## Team Collaboration Guide

### Branching Strategy

We follow a specialized branching strategy to manage multiple versions of libraries and services:

#### Service Branches

-   Each service has its own main branch:
    -   `customer-service-main`
    -   `order-service-main`

#### Library Branches

Each shared library maintains version-specific branches:

**Core Commerce Library**

-   `core-commerce-customer-main` (v1.2.0) - Used by Customer Service
-   `core-commerce-order-main` (v1.9.2) - Used by Order Service

### Parallel Development Workflow

Our architecture enables multiple teams to work independently:

1. **Service Independence**

    - Customer and Order services have separate AWS pipelines
    - Services can be deployed independently
    - Each service has its own buildspec.yml

2. **Library Version Management**
    - Services use different versions of shared libraries
    - Version locking in package.json ensures stability
    - AWS Artifact stores library versions

Example package.json configuration:

```json
// customer-service/package.json
{
  "dependencies": {
    "@ocs/core-commerce": "1.2.0"
  }
}

// order-service/package.json
{
  "dependencies": {
    "@ocs/core-commerce": "1.9.2"
  }
}
```

3. **Optional Dependencies**
    - Services can opt-out of complex implementations
    - Example: AWS-Kit can be excluded where not needed

### AWS Pipeline Structure

```mermaid
graph TD
    A[Customer Service] --> B[AWS Pipeline 1]
    C[Order Service] --> D[AWS Pipeline 2]
    E[Core Commerce Lib v1.2.0] --> F[AWS Artifact]
    G[Core Commerce Lib v1.9.2] --> F
```

### Working with Library Versions

1. **Development Flow**:

    - Work on feature in service-specific library branch
    - Build and test with target service
    - Publish to AWS Artifact when ready
    - Update service's package.json

2. **Version Control**:

    - Maximum two main branches per library
    - Clear version tagging
    - Regular cleanup of old versions

3. **Making Library Changes**:

    For Customer Service branch (v1.2.0):

    ```bash
    # Switch to customer branch
    cd app/libs/core-commerce
    git checkout core-commerce-customer-main

    # Make changes
    # ... edit files ...

    # Build and test
    nx build core-commerce
    nx test core-commerce

    # Publish to AWS Artifact
    npm publish --registry https://aws-artifact.your-region.amazonaws.com

    # Update customer service
    cd ../../services/customer
    npm install @ocs/core-commerce@1.2.0 --registry https://aws-artifact.your-region.amazonaws.com
    ```

    For Order Service branch (v1.9.2):

    ```bash
    # Switch to order branch
    cd app/libs/core-commerce
    git checkout core-commerce-order-main

    # Make changes
    # ... edit files ...

    # Build and test
    nx build core-commerce
    nx test core-commerce

    # Publish to AWS Artifact
    npm publish --registry https://aws-artifact.your-region.amazonaws.com

    # Update order service
    cd ../../services/order
    npm install @ocs/core-commerce@1.9.2 --registry https://aws-artifact.your-region.amazonaws.com
    ```

### Development Guidelines

1. **Service Development**:

    - No branch switching needed for normal service development
    - Services always use their specified library versions

2. **Library Development**:

    - Use maintenance/v1.0.x branch for customer-service compatible changes
    - Use main branch for order-service features
    - Always bump version after changes
    - Tag releases appropriately

3. **Version Control**:
    - main branch: Latest features (v1.1.x)
    - maintenance/v1.0.x: Stable version for customer-service
    - Tag all releases

## Testing

```bash
# Run all tests
nx run-many --target=test --all

# Test specific project
nx test services-customer
nx test services-order
```

## API Endpoints

### Customer Service (Port 3001)

-   POST /register - Customer registration
-   GET /store-info - Get store information

### Order Service (Port 3000)

-   GET /order-info - Get order information
-   GET /product/:id - Get product details

## Version History

### Commerce Interface Library

-   v1.0.1: Bug fixes for customer service (includes stock filtering)
-   v1.1.0: Added category support for products

## Contributing

1. For bug fixes in v1.0.x:

    - Create branch from maintenance/v1.0.x
    - Make changes and test
    - Create PR against maintenance/v1.0.x

2. For new features:
    - Create branch from main
    - Make changes and test
    - Create PR against main

## AWS Infrastructure

The project uses AWS services for CI/CD pipeline and artifact management.

### AWS Services Used

-   **AWS CodePipeline**: Manages the CI/CD pipeline for services
-   **AWS CodeBuild**: Handles build and test processes
-   **AWS CodeArtifact**: Stores and manages library packages
-   **AWS S3**: Stores pipeline artifacts
-   **AWS CloudFormation**: Manages infrastructure as code

### Infrastructure Setup

1. Configure AWS CLI:

    ```bash
    aws configure
    ```

2. Deploy infrastructure:

    ```bash
    aws cloudformation create-stack \
      --stack-name ocs \
      --template-body file://infrastructure/cloudformation.yml \
      --capabilities CAPABILITY_IAM
    ```

3. Configure CodeArtifact:

    ```bash
    # Login to CodeArtifact
    aws codeartifact login \
      --tool npm \
      --repository my-ecommerce-artifacts \
      --domain ocs

    # Set environment variables
    export AWS_ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
    export AWS_REGION=$(aws configure get region)
    ```

### Library Package Management

Library packages are published to AWS CodeArtifact:

1. **Publishing Libraries**:

    ```bash
    cd libs/commerce-interface
    npm run publish:artifact
    ```

2. **Installing from CodeArtifact**:

    ```bash
    # For customer service (v1.0.x)
    cd services/customer
    npm install @comcore/core-commerce@1.0.x

    # For order service (v1.1.x)
    cd services/order
    npm install @comcore/core-commerce@1.1.x
    ```

## Deployment

Services are deployed through AWS CodePipeline:

1. **Automated Deployment**:

    - Push to `main` branch triggers the pipeline
    - Pipeline builds, tests, and deploys services
    - Library changes are published to CodeArtifact

2. **Manual Build (Local)**:

    ```bash
    # Build for production
    nx build services-customer --prod
    nx build services-order --prod
    ```

3. **Pipeline Status**:
    - Check pipeline status in AWS Console
    - View build logs in CodeBuild
    - Monitor deployments in CloudWatch

## Troubleshooting

### Common Issues

1. **Version Mismatch**:

    - Check package.json in each service
    - Verify correct branch for library changes
    - Ensure proper version bumping
    - Verify CodeArtifact has the correct versions

2. **Build Issues**:

    - Clean build files: `nx clean`
    - Rebuild: `nx run-many --target=build --all`
    - Check CodeBuild logs for build failures

3. **AWS Access Issues**:

    - Verify AWS credentials are configured
    - Check IAM roles and permissions
    - Ensure CodeArtifact login is current
    - Verify environment variables are set

4. **Pipeline Issues**:
    - Check CloudWatch logs for errors
    - Verify buildspec.yml files are correct
    - Ensure source code is properly pushed
    - Check S3 bucket permissions

## Tools and Extensions

### Required Tools

-   Node.js 16+
-   npm 7+
-   Git
-   AWS CLI v2+
-   AWS CDK (optional, for infrastructure development)

### Recommended IDE Features

-   TypeScript support
-   ESLint integration
-   Prettier integration
-   Node.js debugging capabilities
-   Nx Console (if available for your IDE)

## Additional Information

For questions or issues, please contact the team lead.

For more detailed technical documentation, see the docs folder in each service.
