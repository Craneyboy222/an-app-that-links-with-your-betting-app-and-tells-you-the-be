#!/bin/bash

# Apply database migrations
psql -U $POSTGRES_USER -d $POSTGRES_DB -h $POSTGRES_HOST -f ./migrations/schema.sql

echo "Database migration complete."
