# Library Version Management Guide

## Core Commerce Library Versions

### Version 1.2.0 (Customer Service)

```typescript
// Example of core-commerce@1.2.0
interface Product {
	id: string;
	name: string;
	price: number;
	description: string;
}
```

### Version 1.9.2 (Order Service)

```typescript
// Example of core-commerce@1.9.2
interface Product {
	id: string;
	name: string;
	price: number;
	description: string;
	categories: string[];
	inventory: {
		available: number;
		reserved: number;
	};
}
```

## Working with Multiple Versions

### 1. Development Process

```bash
# Clone repository
git clone git@github.com:your-org/my-ecommerce-platform.git

# For Customer Service (v1.2.0)
git checkout core-commerce-customer-main
cd app/libs/core-commerce
npm version 1.2.0
npm run build
npm publish

# For Order Service (v1.9.2)
git checkout core-commerce-order-main
cd app/libs/core-commerce
npm version 1.9.2
npm run build
npm publish
```

### 2. Service Integration

```json
// customer-service/package.json
{
  "dependencies": {
    "@ocs/core-commerce": "1.2.0",
    "@ocs/common": "^1.0.0"
  }
}

// order-service/package.json
{
  "dependencies": {
    "@ocs/core-commerce": "1.9.2",
    "@ocs/common": "^1.0.0",
    "@ocs/aws-kit": "^1.0.0"  // Optional AWS integration
  }
}
```

### 3. Removing Complex Dependencies

To remove AWS-Kit from a service:

1. Remove from package.json:

```json
{
	"dependencies": {
		// Remove @ocs/aws-kit line
	}
}
```

2. Update service module:

```typescript
// Before
import { AwsKitModule } from '@ocs/aws-kit';

@Module({
  imports: [AwsKitModule],
})

// After
@Module({
  imports: [],
})
```

## Version Control Best Practices

1. **Branch Naming**

    - core-commerce-customer-main (v1.2.0)
    - core-commerce-order-main (v1.9.2)

2. **Version Tagging**

    - Use semantic versioning
    - Tag format: v1.2.0, v1.9.2

3. **Documentation**
    - Keep CHANGELOG.md updated
    - Document breaking changes
    - Include migration guides
