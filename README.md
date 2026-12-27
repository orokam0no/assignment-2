# Assignment 2 - Songs API

## Student Information

- Name: Assylkhan Yessenbek
- Group: SE-2536
- Variant: 7
- Resource: Songs

## Description

REST API for managing songs using Node.js and Express 5.
The project uses routes, controllers, models and middleware.
Data is stored in a JSON file.

## Installation

```bash
npm install
npm start
```

Server: http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/songs | Get all songs |
| GET | /api/songs/:id | Get song by ID |
| POST | /api/songs | Create a song |
| PUT | /api/songs/:id | Replace a song |
| PATCH | /api/songs/:id | Update a song |
| DELETE | /api/songs/:id | Delete a song |

## Project Structure

- src/models - Data and validation
- src/controllers - Request handling
- src/routes - API routes
- src/middleware - Logging and error handling
- data/songs.json - JSON storage
- postman - API collection

## Technologies

- Node.js
- Express 5
- JSON
- Git and GitHub
- Postman

## Testing

Import the collection from the postman folder
and run the requests while the server is running.