# Multi-stage build for Customer Service with optimization
FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat curl

# Dependencies stage - cache layer for faster rebuilds
FROM base AS deps
# Copy package files for dependency installation
COPY package*.json ./
COPY nx.json ./
COPY tsconfig.base.json ./

# Install all dependencies (cache this layer)
RUN npm ci --ignore-scripts

# Builder stage - build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules

# Copy only necessary files for build
COPY app/ ./app/
COPY nx.json tsconfig.base.json ./
COPY package*.json ./

# Build only the customer service (much faster than full build)
RUN npx nx build services-customer --skip-nx-cache

# Production stage - minimal runtime image
FROM base AS production
WORKDIR /app

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nestjs

# Copy production package.json
COPY package*.json ./
COPY nx.json ./

# Install only production dependencies
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force

# Copy built application from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/app/shared ./app/shared

# Change ownership to non-root user
RUN chown -R nestjs:nodejs /app

# Switch to non-root user
USER nestjs

# Expose ports
EXPOSE 3000 50051

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

# Start the built application
CMD ["node", "dist/services/customer/main.js"]