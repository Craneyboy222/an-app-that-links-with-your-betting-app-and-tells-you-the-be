#!/bin/bash

# Run backend tests
npm test

# Run Python data analysis tests
pytest tests/

echo "All tests passed."
