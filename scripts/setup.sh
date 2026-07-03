#!/bin/bash

# Car Marketplace Setup Script
# Usage: ./scripts/setup.sh

set -e

echo "🚗 Setting up Car Marketplace..."

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker is not installed. Please install Docker first.${NC}"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose is not installed. Please install Docker Compose first.${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Building and starting containers...${NC}"

# Build and start all services
docker-compose up --build -d

echo -e "${GREEN}✅ Setup complete!${NC}"
echo -e "${GREEN}🌐 Frontend: http://localhost:3000${NC}"
echo -e "${GREEN}🔌 API: http://localhost:5000/api${NC}"
echo -e "${GREEN}🗄️  MongoDB: localhost:27017${NC}"
echo ""
echo -e "${YELLOW}📋 Useful commands:${NC}"
echo "  docker-compose logs -f    # View logs"
echo "  docker-compose down       # Stop all services"
echo "  docker-compose down -v    # Stop and remove volumes"
