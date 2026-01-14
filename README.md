# Task creation

This is a task creation tool using a backend API and small frontend interface. Once a task has been added successfully, it will show the task and a confirmation message on the right.

## Features

- Create tasks through an HTML form and REST API
- Store tasks in a better-sqlite3 database
- Form validation on front and backend
- JSON-based API with error handling
- Basic unit tests
- Clean, minimal UI

## Tech stack

### Backend

- Node.js
- Express.js
- better-sqlite3 for the relational database
- CORS

### Frontend

- HTML
- CSS
- Javascript (Fetch API)

## How to use

- Clone the repository
- Install backend dependencies via npm install
- Run the server with npm start or node server.js
- Run the frontend in a browser directly (live server interferes with fetch request)


### Database schema

I used one table with the columns:

- id
- title (required)
- description
- status (required)
- dueDate (required)

### API POST

I created a route for /tasks for the API which POSTS the data to the backend via the Javascript fetch() API. I chose to use async / await instead of promises for cleaner and more readable code.

### Implementation Notes and Decisions

I chose better-sqlite3 for a fast setup and no configuration so that it would also be easy to use and setup as a user.

Express.json() is used to parse JSON bodies, with a custom handler for invalid JSON.

Only task creation is implemented currently.

The frontend is minimal in order to focus on error handling and correctly saving to a database.

Input fields use required attributes for initial validation before sending to the server.