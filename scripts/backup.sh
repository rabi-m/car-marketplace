#!/bin/bash
mkdir -p backups
FILE="backups/car_marketplace_$(date +%Y%m%d_%H%M%S).gz"
docker-compose exec -T mongodb mongodump --archive --gzip --db car_marketplace > "$FILE"
echo "✅ $FILE"
find backups -name "*.gz" -mtime +7 -delete
