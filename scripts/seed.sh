#!/bin/bash

# Seed initial data into the database
psql -U $POSTGRES_USER -d $POSTGRES_DB -h $POSTGRES_HOST -f ./seeds/initial_data.sql

echo "Database seeding complete."
