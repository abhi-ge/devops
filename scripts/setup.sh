#!/bin/bash
set -e

echo "Setting up DevOps Project..."

# Check prerequisites
command -v docker >/dev/null 2>&1 || { echo "Docker required but not installed"; exit 1; }
command -v kubectl >/dev/null 2>&1 || { echo "kubectl required but not installed"; exit 1; }
command -v terraform >/dev/null 2>&1 || { echo "Terraform required but not installed"; exit 1; }

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Initialize Terraform
cd terraform
terraform init
cd ..

# Build Docker images
docker-compose build

echo "Setup complete! Run 'docker-compose up' to start development environment."