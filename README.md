# NAGP DevOps and Kubernetes -2026 Assignment

This repository contains the source code for the E-commerce application, including backend microservices and a SvelteKit frontend.

## 1. Source Code

The source code is located in this repository.

*   **Backend Microservices:** `/ecommerce-app-backend`
*   **Frontend Application:** `/ecommerce-app`
*   **Kubernetes Manifests:** `/k8s`
*   **Dockerfiles:** Each service directory in `/e-commerce-store` and the frontend in `/ecommerce-app` contain a `Dockerfile`.

## 2. Docker Hub / Container Registry

The Docker images for this project are hosted on Docker Hub.

**Docker Hub URL:** `https://hub.docker.com/r/piz3r0/` 

### Image Names:
- `piz3r0/ecommerce-app`
- `piz3r0/eureka-service`
- `piz3r0/api-gateway`
- `piz3r0/auth-service`
- `piz3r0/user-service`
- `piz3r0/inventory-service`
- `piz3r0/order-service`
- `piz3r0/reviews-service`
- `piz3r0/notification-service`

## 3. Screen Recording

A screen recording demonstrating the running application and Kubernetes setup can be found at the following link:

**Video Link:** `[YET TO ADD]`

The video shows:
- The overall Kubernetes setup.
- All deployed objects for the frontend and backend namespaces.
- The running application, with the frontend successfully fetching data from the backend.
- The Horizontal Pod Autoscaler (HPA) in action.
- The usage of ConfigMaps, Secrets, and the PersistentVolumeClaim (PVC).

## How to Deploy

The application is deployed automatically via a GitHub Actions workflow defined in `.github/workflows/deploy.yaml`.

### Prerequisites:
1. A running Kubernetes cluster.
2. The following secrets configured in the GitHub repository:
   - `DOCKER_USERNAME`: Your Docker Hub username.
   - `DOCKER_PASSWORD`: Your Docker Hub password or access token.
   - `KUBE_CONFIG_DATA`: Base64-encoded kubeconfig file for your Kubernetes cluster.

The workflow will:
1. Build and push Docker images for the frontend and all backend microservices to Docker Hub.
2. Deploy all resources to the Kubernetes cluster by applying the manifests in the `/k8s` directory.