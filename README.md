# newServerProject

A full-stack client-server application with a React client, an Express REST API and a MySQL database.

## Features
- Registration and login with JWT
- Todos, posts and comments, with search and sorting
- User info page and client-side routing
- Server logging with Winston

## Tech stack
React 19, React Router, Vite · Node.js, Express 5 · MySQL · JWT · Winston

## Running locally
1. Run `server1/db/schema.sql`, then `server1/db/datd.sql`, in MySQL. **The schema script drops and recreates the `SERVERPOJECT` database.**
2. Set your MySQL password in `server1/db/connection.js` and your own JWT secret in `server1/middleware/auth.js`.
3. `cd server1 && npm install && npm start` (port 3001)
4. `cd sara-bat && npm install && npm run dev`

## My contribution
Among the areas I worked on, per the commit history: todos and posts updates, search and sorting, comments, the info page, URL navigation and blocking unauthorized access.

## Team
Built together with [batziyon](https://github.com/batziyon).
Original repository: [batziyon/newServerProject](https://github.com/batziyon/newServerProject).
In this copy, secrets, logs and dependencies were removed from the history.
