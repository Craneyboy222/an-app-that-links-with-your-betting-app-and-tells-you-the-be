# API Reference

This document provides a detailed reference for the Betting App API.

## Authentication Endpoints

### POST /api/v1/auth/login
Authenticates a user and returns a JWT token.

#### Request
- **Headers:**
  - Content-Type: application/json
- **Body:**
  ```json
  {
    "username": "string",
    "password": "string"
  }
  ```

#### Response
- **200 OK**
  ```json
  {
    "token": "string"
  }
  ```

### POST /api/v1/auth/register
Registers a new user.

#### Request
- **Headers:**
  - Content-Type: application/json
- **Body:**
  ```json
  {
    "username": "string",
    "password": "string",
    "email": "string"
  }
  ```

#### Response
- **201 Created**

## Bet Endpoints

### GET /api/v1/bets
Retrieves a list of user's bets.

#### Response
- **200 OK**
  ```json
  [
    {
      "bet_id": "integer",
      "user_id": "integer",
      "bet_details": "object",
      "status": "string",
      "created_at": "string"
    }
  ]
  ```

### POST /api/v1/bets
Adds a new bet.

#### Request
- **Headers:**
  - Content-Type: application/json
- **Body:**
  ```json
  {
    "user_id": "integer",
    "bet_details": "object"
  }
  ```

#### Response
- **201 Created**

## Recommendation Endpoints

### GET /api/v1/recommendations
Retrieves cash-out recommendations for a user.

#### Response
- **200 OK**
  ```json
  [
    {
      "recommendation_id": "integer",
      "bet_id": "integer",
      "recommended_action": "string",
      "confidence_score": "float",
      "created_at": "string"
    }
  ]
  ```

## Statistics Endpoints

### GET /api/v1/stats
Retrieves statistical data for analysis.

#### Response
- **200 OK**
  ```json
  {
    "data": "array"
  }
  ```