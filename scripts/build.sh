#!/bin/bash

# Build frontend application
cd frontend
npm run build
cd ..

# Transpile and build backend application
cd backend
babel src -d dist
cd ..

echo "Build complete."
