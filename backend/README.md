# Designer Listing Backend

This is a Node.js Express server with PostgreSQL for managing designer profiles.

## Prerequisites
- Node.js installed
- PostgreSQL installed and running
- Create a database named `designer_db`

## Setup
1. `cd backend`
2. `npm install`
3. Update `.env` with your database credentials.
4. Scale up the database: `npm run seed`
5. Start the server: `npm start`

## Scripts
- `npm start`: Runs the server with `nodemon`.
- `npm run seed`: Seeds the database with sample data.

CREATE TABLE "Designers" (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    rating FLOAT DEFAULT 0
);
CREATE INDEX idx_designers_location
ON "Designers" (location);

CREATE INDEX idx_designers_specialization
ON "Designers" (specialization);