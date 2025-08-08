#!/bin/bash
set -e

ENVIRONMENT=${1:-staging}
REVISION=${2:-}

echo "Rolling back $ENVIRONMENT environment..."

if [ -z "$REVISION" ]; then
    # Rollback to previous version
    kubectl rollout undo deployment/devops-app -n $ENVIRONMENT
else
    # Rollback to specific revision
    kubectl rollout undo deployment/devops-app --to-revision=$REVISION -n $ENVIRONMENT
fi

# Wait for rollback to complete
kubectl rollout status deployment/devops-app -n $ENVIRONMENT

echo "✅ Rollback completed successfully!"