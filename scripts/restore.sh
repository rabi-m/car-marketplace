#!/bin/bash

if [ -z "$1" ]; then
    echo "❌ استخدام: ./scripts/restore.sh <ملف النسخة>"
    exit 1
fi

echo "♻️ استعادة قاعدة البيانات من: $1"
docker-compose exec -T mongodb mongorestore --archive --gzip --drop < $1
echo "✅ تم الاستعادة"
