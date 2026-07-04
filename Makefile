.PHONY: help setup start stop restart logs build backup monitor clean
help:
	@echo "🚗 Car Marketplace:"
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'
setup:   ## إعداد
	@./scripts/setup.sh
start:   ## تشغيل
	@./scripts/start.sh
stop:    ## إيقاف
	@./scripts/stop.sh
restart: ## إعادة تشغيل
	@docker-compose restart
logs:    ## سجلات
	@docker-compose logs -f
build:   ## بناء
	@docker-compose build --no-cache
backup:  ## نسخ احتياطي
	@./scripts/backup.sh
monitor: ## مراقبة
	@./scripts/monitor.sh
clean:   ## تنظيف
	@docker system prune -f
