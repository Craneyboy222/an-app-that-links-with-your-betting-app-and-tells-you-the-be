#!/bin/bash

# Install Node.js dependencies
npm install

# Install Python dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env

# Initialize the database
./scripts/migrate.sh
./scripts/seed.sh

echo "Setup complete."
