# My E-commerce Platform

A microservices-based e-commerce platform built with NestJS and Nx.

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

## Project Structure

```
my-ecommerce-platform/
├── libs/                          # Shared libraries
│   ├── config/                    # Configuration library
│   │   └── src/
│   └── commerce-interface/        # Commerce interfaces and services
│       └── src/
└── services/                      # Microservices
    ├── customer/                  # Customer-facing service
    │   └── src/
    └── order/                    # Order management service
        └── src/
```

## Services

-   **Customer Service**: Handles customer registration and store information (Port 3001)
-   **Order Service**: Manages order processing and product information (Port 3000)

## Shared Libraries

### Commerce Interface Library

Manages product interfaces and shared commerce services.

-   Currently maintains two active versions:
    -   v1.0.x: Used by customer-service
    -   v1.1.x: Used by order-service (includes category features)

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

### Library Version Management

The project maintains multiple versions of the commerce-interface library to allow independent service evolution.

#### Working with Different Library Versions

1. **Normal Development**:

    - Each service specifies its required library version in package.json
    - Customer Service uses v1.0.x
    - Order Service uses v1.1.x

2. **Making Library Changes**:

    For v1.0.x (Customer Service):

    ```bash
    # Switch to maintenance branch
    cd libs/commerce-interface
    git checkout maintenance/v1.0.x

    # Make changes
    # ... edit files ...

    # Bump version (for bug fixes)
    npm version patch

    # Update customer service
    cd ../../services/customer
    npm install @my-ecommerce-platform/commerce-interface@1.0.x
    ```

    For v1.1.x (Order Service):

    ```bash
    # Use main branch
    cd libs/commerce-interface
    git checkout main

    # Make changes
    # ... edit files ...

    # Bump version
    npm version minor  # for new features
    # or
    npm version major  # for breaking changes

    # Update order service
    cd ../../services/order
    npm install @my-ecommerce-platform/commerce-interface@1.1.x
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
      --stack-name my-ecommerce-platform \
      --template-body file://infrastructure/cloudformation.yml \
      --capabilities CAPABILITY_IAM
    ```

3. Configure CodeArtifact:

    ```bash
    # Login to CodeArtifact
    aws codeartifact login \
      --tool npm \
      --repository my-ecommerce-artifacts \
      --domain my-ecommerce-platform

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
    npm install @my-ecommerce-platform/commerce-interface@1.0.x

    # For order service (v1.1.x)
    cd services/order
    npm install @my-ecommerce-platform/commerce-interface@1.1.x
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
