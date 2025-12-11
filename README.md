# Placement Management — Node.js + MongoDB Backend

## What’s included
- Express server
- Mongoose models for Users, Companies, Rounds, Registrations, Students
- Auth (JWT) with admin/student roles
- File upload (multer) placeholders (stores files as base64 in DB in this example)
- Basic controllers and routes (CRUD)
- .env.example and start scripts

## Setup
1. Copy `.env.example` -> `.env` and set `MONGODB_URI`, `JWT_SECRET`.
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

The API base path: `/api/v1`

This is a sample starter — extend validation, error handling, and production file handling as needed.
