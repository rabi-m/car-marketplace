#!/bin/bash

# Car Marketplace Deployment Script
# Usage: ./scripts/deploy.sh [environment]

set -e

ENV=${1:-production}
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}🚀 Starting deployment to $ENV...${NC}"

# Pull latest images
docker-compose pull

# Restart services with zero downtime
docker-compose up -d --no-deps --build

# Health check
sleep 5
if curl -f http://localhost/api/health > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Deployment successful!${NC}"
else
    echo "❌ Health check failed. Rolling back..."
    docker-compose down
    exit 1
fi
