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
├── customer-service/              # Customer-facing service
│   └── src/
└── order-service/                # Order management service
    └── src/
```

## Services

- **Customer Service**: Handles customer registration and store information (Port 3001)
- **Order Service**: Manages order processing and product information (Port 3000)

## Shared Libraries

### Commerce Interface Library
Manages product interfaces and shared commerce services.
- Currently maintains two active versions:
  - v1.0.x: Used by customer-service
  - v1.1.x: Used by order-service (includes category features)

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

### Running Services

```bash
# Start both services
nx run-many --target=serve --projects=order-service,customer-service

# Or start individual services
nx serve order-service
nx serve customer-service
```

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

   # Update customer-service
   cd ../../customer-service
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

   # Update order-service
   cd ../../order-service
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
nx test customer-service
nx test order-service
```

## API Endpoints

### Customer Service (Port 3001)
- POST /register - Customer registration
- GET /store-info - Get store information

### Order Service (Port 3000)
- GET /order-info - Get order information
- GET /product/:id - Get product details

## Version History

### Commerce Interface Library
- v1.0.1: Bug fixes for customer service (includes stock filtering)
- v1.1.0: Added category support for products

## Contributing

1. For bug fixes in v1.0.x:
   - Create branch from maintenance/v1.0.x
   - Make changes and test
   - Create PR against maintenance/v1.0.x

2. For new features:
   - Create branch from main
   - Make changes and test
   - Create PR against main

## Deployment

Each service can be deployed independently:

```bash
# Build for production
nx build customer-service --prod
nx build order-service --prod
```

## Troubleshooting

### Common Issues

1. **Version Mismatch**:
   - Check package.json in each service
   - Verify correct branch for library changes
   - Ensure proper version bumping

2. **Build Issues**:
   - Clean build files: `nx clean`
   - Rebuild: `nx run-many --target=build --all`

To run the dev server for your app, use:

```sh
npx nx serve ocs
```

To create a production bundle:

```sh
npx nx build ocs
```

To see all available targets to run for a project, run:

```sh
npx nx show project ocs
```

These targets are either [inferred automatically](https://nx.dev/concepts/inferred-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) or defined in the `project.json` or `package.json` files.

[More about running tasks in the docs &raquo;](https://nx.dev/features/run-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Add new projects

While you could add new projects to your workspace manually, you might want to leverage [Nx plugins](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) and their [code generation](https://nx.dev/features/generate-code?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) feature.

Use the plugin's generator to create new projects.

To generate a new application, use:

```sh
npx nx g @nx/nest:app demo
```

To generate a new library, use:

```sh
npx nx g @nx/node:lib mylib
```

You can use `npx nx list` to get a list of installed plugins. Then, run `npx nx list <plugin-name>` to learn about more specific capabilities of a particular plugin. Alternatively, [install Nx Console](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) to browse plugins and generators in your IDE.

[Learn more about Nx plugins &raquo;](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) | [Browse the plugin registry &raquo;](https://nx.dev/plugin-registry?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Set up CI!

### Step 1

To connect to Nx Cloud, run the following command:

```sh
npx nx connect
```

Connecting to Nx Cloud ensures a [fast and scalable CI](https://nx.dev/ci/intro/why-nx-cloud?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects) pipeline. It includes features such as:

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/nx-api/nest?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
