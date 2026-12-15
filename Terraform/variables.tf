variable "namespace" {
  description = "Kubernetes namespace for the app"
  type        = string
  default     = "final-devops"
}

variable "dockerhub_user" {
  description = "DockerHub username"
  type        = string
  default     = "idannadler"
}

variable "backend_replicas" {
  description = "Number of backend replicas"
  type        = number
  default     = 3
}

variable "frontend_replicas" {
  description = "Number of frontend replicas"
  type        = number
  default     = 3
}
