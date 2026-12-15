output "namespace" {
  description = "Kubernetes namespace"
  value       = kubernetes_namespace.app.metadata[0].name
}

output "frontend_nodeport" {
  description = "Frontend NodePort"
  value       = 30082
}

output "backend_replicas" {
  description = "Number of backend replicas"
  value       = var.backend_replicas
}

output "frontend_replicas" {
  description = "Number of frontend replicas"
  value       = var.frontend_replicas
}
