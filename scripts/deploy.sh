#!/bin/bash

# Build the application
./scripts/build.sh

# Deploy to AWS (example using AWS CLI)
# Note: Ensure AWS CLI is configured with appropriate credentials
aws s3 sync ./build s3://your-bucket-name --delete

# Invalidate CloudFront cache (if applicable)
# aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "Deployment complete."
