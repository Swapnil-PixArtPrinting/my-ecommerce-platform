# Troubleshooting Guide

This guide helps resolve common issues when setting up and running the e-commerce platform.

## 🚨 Common Issues and Solutions

### 1. Proto Generation Errors

#### Issue: `./app/shared/generated/: No such file or directory`

**Solution:**

```bash
# Create the directory manually
mkdir -p app/shared/generated

# Run proto generation
npm run proto:generate
```

#### Issue: `grpc_tools_node_protoc: command not found`

**Solution:**

```bash
# Reinstall dependencies
npm install

# If still failing, try the manual method
npm run proto:generate:manual
```

#### Issue: Proto files not generating properly

**Solution:**

```bash
# Use the dedicated script
./scripts/generate-proto.sh

# Or run step by step
npm run proto:customer
npm run proto:order
```

### 2. Docker Issues

#### Issue: Port conflicts (Port 80, 3001, 3002, 6379 already in use)

**Solution:**

```bash
# Check what's using the ports
lsof -i :80 -i :3001 -i :3002 -i :6379

# Kill conflicting processes
sudo kill -9 $(lsof -ti:80)
sudo kill -9 $(lsof -ti:3001)
sudo kill -9 $(lsof -ti:3002)
sudo kill -9 $(lsof -ti:6379)
```

#### Issue: Docker containers won't start

**Solution:**

```bash
# Check Docker daemon is running
docker info

# Check for errors
docker-compose logs

# Clean up and restart
npm run docker:clean
npm run docker:up
```

#### Issue: `docker-compose: command not found`

**Solution:**

```bash
# Install Docker Compose (Mac)
brew install docker-compose

# Or use Docker Desktop which includes Compose
```

### 3. Build Issues

#### Issue: `nx: command not found`

**Solution:**

```bash
# Install nx globally
npm install -g nx

# Or use npx
npx nx build services-customer
```

#### Issue: TypeScript compilation errors

**Solution:**

```bash
# Clean build cache
rm -rf dist/
rm -rf node_modules/.cache/

# Rebuild
npm run build:all
```

### 4. Service Health Issues

#### Issue: Services not responding to health checks

**Solution:**

```bash
# Check individual service status
docker-compose ps

# Check logs for errors
docker-compose logs customer-service
docker-compose logs order-service

# Restart specific service
docker-compose restart customer-service
```

#### Issue: Redis connection errors

**Solution:**

```bash
# Test Redis connectivity
docker-compose exec redis redis-cli ping

# Check Redis configuration
docker-compose exec redis redis-cli config get "*"

# Restart Redis
docker-compose restart redis
```

### 5. Development Setup Issues

#### Issue: `npm run dev:setup` fails

**Solution:**

```bash
# Run setup steps manually
mkdir -p app/shared/generated logs

# Install dependencies
npm install

# Generate proto files
npm run proto:generate

# Build Docker images
npm run docker:build

# Start services
npm run docker:up:detached
```

#### Issue: Hot reload not working in development

**Solution:**

```bash
# Use hybrid development mode
npm run dev:hybrid

# Or run services locally
npm run dev:local
```

## 🔧 Debug Commands

### Check System Status

```bash
# Overall health check
npm run health:check

# Check Docker containers
docker-compose ps

# Check resource usage
docker stats

# Check network connectivity
docker network ls
docker network inspect my-ecommerce-platform_ecommerce-network
```

### View Logs

```bash
# All service logs
npm run logs:all

# Specific service logs
npm run logs:customer
npm run logs:order
npm run logs:nginx
npm run logs:redis
```

### Reset Everything

```bash
# Complete cleanup and restart
npm run docker:clean
rm -rf app/shared/generated
npm install
npm run proto:generate
npm run docker:build
npm run docker:up:detached
```

## 🏥 Service-Specific Debugging

### Customer Service

```bash
# Test direct access
curl http://localhost:3001/health

# Test through gateway
curl http://localhost/api/customers/health

# Check gRPC port
nc -z localhost 50051
```

### Order Service

```bash
# Test direct access
curl http://localhost:3002/health

# Test through gateway
curl http://localhost/api/orders/health

# Check gRPC port
nc -z localhost 50052
```

### Nginx Gateway

```bash
# Test gateway
curl http://localhost/health

# Check configuration
docker-compose exec nginx nginx -t

# Reload configuration
docker-compose exec nginx nginx -s reload
```

### Redis Cache

```bash
# Test Redis
docker-compose exec redis redis-cli ping

# Check memory usage
docker-compose exec redis redis-cli info memory

# Monitor commands
docker-compose exec redis redis-cli monitor
```

## 🚨 Emergency Recovery

If everything is broken and you need to start fresh:

```bash
# Nuclear option - complete reset
docker system prune -a --volumes
rm -rf node_modules
rm -rf dist
rm -rf app/shared/generated
rm -rf .nx

# Reinstall everything
npm install
npm run proto:generate
npm run docker:build
npm run docker:up:detached

# Verify everything works
npm run health:check
```

## 📞 Getting Help

1. **Check this troubleshooting guide** first
2. **Check the logs** using the debug commands above
3. **Search GitHub issues** for similar problems
4. **Create a new issue** with:
    - Error message
    - Steps to reproduce
    - Environment details (OS, Docker version, Node version)
    - Relevant log output

## 💡 Prevention Tips

1. **Always run `npm run health:check`** after setup
2. **Keep Docker Desktop updated**
3. **Regularly clean Docker cache**: `docker system prune`
4. **Use the provided scripts** instead of manual commands
5. **Check port availability** before starting services
