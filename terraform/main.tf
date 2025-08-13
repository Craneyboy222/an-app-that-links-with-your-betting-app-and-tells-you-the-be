provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "betting_app_bucket" {
  bucket = "betting-app-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "betting_app_db" {
  cluster_identifier = "betting-app-db"
  engine             = "aurora-postgresql"
  master_username    = "admin"
  master_password    = var.db_password
  backup_retention_period = 7
  skip_final_snapshot     = true
}

resource "aws_eks_cluster" "betting_app_cluster" {
  name     = "betting-app-cluster"
  role_arn = aws_iam_role.eks_cluster_role.arn

  vpc_config {
    subnet_ids = var.subnet_ids
  }
}

variable "db_password" {}
variable "subnet_ids" { type = list(string) }