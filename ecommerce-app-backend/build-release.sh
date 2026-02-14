#!/bin/bash
# ################################################################################# 
#      ___                       ___           ___           ___           ___     #
#     /\  \          ___        |\__\         /\__\         /\  \         /\__\    #
#    /::\  \        /\  \       |:|  |       /:/  /        /::\  \       /:/  /    #
#   /:/\:\  \       \:\  \      |:|  |      /:/  /        /:/\ \  \     /:/__/     #
#  /::\~\:\  \      /::\__\     |:|__|__   /:/  /  ___   _\:\~\ \  \   /::\  \ ___ #
# /:/\:\ \:\__\  __/:/\/__/     /::::\__\ /:/__/  /\__\ /\ \:\ \ \__\ /:/\:\  /\__\#
# \/__\:\/:/  / /\/:/  /       /:/~~/~    \:\  \ /:/  / \:\ \:\ \/__/ \/__\:\/:/  /#
#      \::/  /  \::/__/       /:/  /       \:\  /:/  /   \:\ \:\__\        \::/  / #
#       \/__/    \:\__\       \/__/         \:\/:/  /     \:\/:/  /        /:/  /  #
#                 \/__/                      \::/  /       \::/  /        /:/  /   #
#                                             \/__/         \/__/         \/__/    #
####################################################################################

set -e  # Exit immediately on error

# List of services to build
services=(
  "eureka-service"
  "api-gateway"
  "auth-service"
  "user-service"
  "inventory-service"
  "order-service"
  "reviews-service"
  "notification-service"
)

echo "======================"
echo " Building all services"
echo "======================"

for service in "${services[@]}"; do
  echo ""
  echo ">> Building $service"
  cd $service

  echo "--> Running Maven package"
  mvn clean package -DskipTests

  echo "--> Building Docker image"
  docker build -t "piz3r0/$service:latest" .
  docker push "piz3r0/$service:latest"
  cd ..
done

echo ""
echo "======================"
echo " All services built!"
echo "======================"

echo ""
echo "To Setup the Infrastructure"
echo "docker-compose-infra.yaml"
echo ""
echo "To start the application stack:"
echo "  docker-compose -f deployment/docker-compose.yaml up"

