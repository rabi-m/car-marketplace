#!/bin/bash
set -e
GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
echo -e "${YELLOW}🚗 Car Marketplace Setup${NC}"
check() { if command -v $1 &>/dev/null; then echo -e "${GREEN}✅ $1${NC}"; else echo -e "${RED}❌ $1 غير مثبت${NC}"; fi }
check docker; check docker-compose; check git; check node
if [ ! -f .env ]; then
  cat > .env << 'ENV'
MONGO_ROOT_USER=admin
MONGO_ROOT_PASS=$(openssl rand -base64 32 | tr -d '\n')
JWT_SECRET=$(openssl rand -base64 64 | tr -d '\n')
NODE_ENV=development
PORT=5000
GRAFANA_PASS=admin123
ENV
  echo -e "${GREEN}✅ .env تم إنشاؤه${NC}"
fi
mkdir -p logs/nginx backups
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
docker-compose build
echo -e "${GREEN}✅ الإعداد اكتمل!${NC}"
echo -e "تشغيل: make start"
