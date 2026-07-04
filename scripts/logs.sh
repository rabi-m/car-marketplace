#!/bin/bash

if [ "$1" == "backend" ]; then
    docker-compose logs -f car-marketplace-api
elif [ "$1" == "frontend" ]; then
    docker-compose logs -f car-marketplace-web
elif [ "$1" == "db" ]; then
    docker-compose logs -f car-marketplace-db
else
    docker-compose logs -f
fi
