# AWS Deployment Guide

## Pipeline Structure

Each service has its own independent pipeline on AWS:

### Customer Service Pipeline

```yaml
# customer-service/buildspec.yml
version: 0.2

phases:
    install:
        runtime-versions:
            nodejs: 18
        commands:
            - npm ci

    build:
        commands:
            - npm run build:customer

    test:
        commands:
            - npm run test:customer

artifacts:
    files:
        - dist/**/*
        - package.json
        - node_modules/**/*
```

### Order Service Pipeline

```yaml
# order-service/buildspec.yml
version: 0.2

phases:
    install:
        runtime-versions:
            nodejs: 18
        commands:
            - npm ci

    build:
        commands:
            - npm run build:order

    test:
        commands:
            - npm run test:order

artifacts:
    files:
        - dist/**/*
        - package.json
        - node_modules/**/*
```

## Library Publishing to AWS Artifact

1. **Build Library**

```bash
# From library directory (e.g., core-commerce)
npm run build
```

2. **Publish to AWS Artifact**

```bash
# Configure AWS credentials
aws configure

# Publish package
npm publish --registry https://aws-artifact.your-region.amazonaws.com
```

3. **Update Service Dependencies**

```bash
# Install specific version from AWS Artifact
npm install @ocs/core-commerce@1.2.0 --registry https://aws-artifact.your-region.amazonaws.com
```

## Parallel Development

Teams can work independently because:

1. **Separate Pipelines**

    - Each service has its own buildspec.yml
    - Independent deployment cycles
    - Isolated test environments

2. **Version Control**

    - Different branches per service
    - Library versions locked in package.json
    - Clear dependency management

3. **AWS Resources**
    - Separate CloudFormation stacks
    - Independent scaling
    - Isolated logging and monitoring
