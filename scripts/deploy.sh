#!/bin/bash
set -e

ENVIRONMENT=${1:-staging}
VERSION=${2:-latest}

echo "Deploying to $ENVIRONMENT environment with version $VERSION"

# Build and push Docker image
docker build -t devops-app:$VERSION .
docker tag devops-app:$VERSION ghcr.io/yourorg/devops-project:$VERSION
docker push ghcr.io/yourorg/devops-project:$VERSION

# Update Kubernetes manifests
sed -i "s|IMAGE_TAG|$VERSION|g" k8s/deployment.yml

# Deploy to Kubernetes
kubectl apply -f k8s/ -n $ENVIRONMENT

# Wait for rollout
kubectl rollout status deployment/devops-app -n $ENVIRONMENT

# Run smoke tests
kubectl port-forward svc/devops-app