# API Endpoints Documentation

## Authentication

### POST /api/v1/auth/login
- **Description:** Authenticates a user
- **Request Body:**
  - `username` (string): The user's username
  - `password` (string): The user's password
- **Response:**
  - `200 OK`: Returns user authentication token

### POST /api/v1/auth/register
- **Description:** Registers a new user
- **Request Body:**
  - `username` (string): Desired username
  - `password` (string): Desired password
  - `email` (string): User's email address
- **Response:**
  - `201 Created`: Returns confirmation of registration

## Bets

### GET /api/v1/bets
- **Description:** Retrieves a list of user's bets
- **Response:**
  - `200 OK`: Returns a list of bets

### POST /api/v1/bets
- **Description:** Adds a new bet
- **Request Body:**
  - Contains bet details
- **Response:**
  - `201 Created`: Bet created successfully

## Recommendations

### GET /api/v1/recommendations
- **Description:** Retrieves cash-out recommendations for a user
- **Response:**
  - `200 OK`: Returns a list of recommendations

## Statistics

### GET /api/v1/stats
- **Description:** Retrieves statistical data for analysis
- **Response:**
  - `200 OK`: Returns statistical data