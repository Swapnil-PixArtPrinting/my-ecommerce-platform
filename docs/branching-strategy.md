# Branching Strategy

```mermaid
gitGraph
    commit
    branch core-commerce-customer-main
    commit id: "v1.2.0"
    branch core-commerce-order-main
    commit id: "v1.9.2"
    checkout main
    merge core-commerce-customer-main
    branch customer-service-main
    commit
    checkout main
    branch order-service-main
    commit
```

## Branch Management Rules

1. **Library Branches**

    - Maximum 2 active main branches per library
    - Branch names follow pattern: `{library}-{service}-main`
    - Version tags match branch purpose

2. **Service Branches**

    - One main branch per service
    - Feature branches created from service main
    - Branch pattern: `{service}-main`

3. **Version Control**

    - Tags follow semantic versioning
    - Clear documentation of breaking changes
    - Automated tests per branch

4. **AWS Integration**
    - Each service branch has dedicated pipeline
    - Library versions published to AWS Artifact
    - Version locking in service package.json
