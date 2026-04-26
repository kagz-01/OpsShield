#!/bin/bash

# OpsShield Local K8s Setup Script
# Use this to build images and deploy the platform to a local cluster.

set -e

echo "🚀 Starting OpsShield Local K8s Deployment..."

# Check for kubectl
if ! command -v kubectl &> /dev/null; then
    echo "❌ Error: kubectl is not installed."
    exit 1
fi

# Build API Image
echo "📦 Building API image..."
docker build -t opsshield-api:latest ./backend

# Build Dashboard Image
echo "📦 Building Dashboard image..."
docker build -t opsshield-dashboard:latest ./dashboard

# Apply Manifests
echo "☸️ Applying K8s manifests..."
kubectl apply -f infra/local/k8s-manifests.yaml

echo "✅ Deployment complete!"
echo "------------------------------------------------"
echo "Monitor progress with:"
echo "kubectl get pods -n opsshield"
echo ""
echo "Access Points (if using NodePort):"
echo "API:       http://localhost:30001"
echo "Dashboard: http://localhost:30002"
echo ""
echo "Note: If using Minikube, you might need to run:"
echo "minikube service api -n opsshield --url"
echo "minikube service dashboard -n opsshield --url"
echo "------------------------------------------------"
