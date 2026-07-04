#!/bin/bash
echo "📊 حالة النظام:"
docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.Status}}" 2>/dev/null || echo "لا توجد containers"
echo ""
echo "🔌 API:"; curl -s http://localhost:5000/api/health 2>/dev/null && echo " ✅" || echo " ❌"
echo "🌐 Frontend:"; curl -s -o /dev/null -w "%{http_code}" http://localhost:8090 2>/dev/null | grep -q "200" && echo " ✅" || echo " ❌"
