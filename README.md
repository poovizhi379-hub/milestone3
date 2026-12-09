# Task Management System API

A beginner-friendly REST API built with **Node.js, Express.js, MongoDB and Mongoose**. It supports task CRUD, validation, search, filters, sorting, pagination, overdue tasks and task statistics.

## Features
- Create, view, update and delete tasks.
- Filter by status and priority; search by title.
- Sort by creation date or due date.
- Task summary counts and overdue task endpoint.
- Pagination (`page` and `limit`).
- Mongoose schema validation and centralized error handling.
- Environment-based MongoDB configuration.

## Tech stack
Node.js, Express.js, MongoDB, Mongoose, dotenv, cors, Nodemon and Postman.

## Requirements
Install Node.js (LTS) and MongoDB locally, or create a MongoDB Atlas database.

## Setup
1. Clone this repository.
2. Install packages:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`.
4. Set `MONGO_URI` in `.env` to your local MongoDB URI or MongoDB Atlas connection string. Keep `.env` private.
5. Start in development mode:
   ```bash
   npm run dev
   ```
   Or production mode:
   ```bash
   npm start
   ```
6. Open `http://localhost:5000/`. A JSON health response should appear.

## Environment variables
| Variable | Description |
|---|---|
| `PORT` | Port used by Express (defaults to 5000) |
| `MONGO_URI` | MongoDB connection string |

## API endpoints
Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Server health |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task counts |
| GET | `/api/tasks/overdue` | Incomplete overdue tasks |

### Query parameters
- `status=Pending`, `status=In%20Progress`, or `status=Completed`
- `priority=Low`, `priority=Medium`, or `priority=High`
- `search=assignment` searches titles (case-insensitive)
- `sort=latest`, `sort=oldest`, `sort=dueDate`, or `sort=dueDateLatest`
- `page=1&limit=10` paginates results (maximum limit is 100)

Example:
`GET /api/tasks?status=Pending&priority=High&search=node&sort=latest&page=1&limit=5`

### Create task body
```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
```
`title` is required. `description` and `dueDate` are optional. Defaults: status `Pending`, priority `Medium`.

## Postman testing
Import `postman/Task-Management-API.postman_collection.json` into Postman. Set the collection variable `baseUrl` to `http://localhost:5000`. Run the health check and create a task first. The create request saves the returned task ID to the `taskId` collection variable, which is then used by the get/update/delete requests. Run Delete last because it removes the sample task.

## Deployment checklist
1. Create a MongoDB Atlas cluster and database user.
2. Add your deployment host's IP/network access according to Atlas guidance.
3. Push this project to GitHub. Confirm `.env` is not committed.
4. Create a Web Service on Render (or another Node.js host) connected to the repository.
5. Set build command to `npm install`, start command to `npm start`, and add `MONGO_URI` as a private environment variable.
6. After deployment, update the Postman `baseUrl` variable to your live API URL and test the endpoints.

A live URL is intentionally not included: it must be created from your own hosting account.

## Git commit suggestions
Make regular commits as you complete real milestones, for example:
1. Initialize Node project
2. Add Express server and health route
3. Add MongoDB connection
4. Create task schema
5. Add task routes
6. Implement create task
7. Implement read tasks
8. Implement update and delete
9. Add validation and error middleware
10. Add filters and search
11. Add sorting and statistics
12. Add Postman collection and documentation

Use commits that reflect work actually completed; do not create misleading history.

## AI usage note
AI assistance was used to help draft the starter structure, implementation examples, documentation and Postman collection. Review, run, test and understand every file before submission. Update this note to accurately describe your own use and changes.

## Before submission
- [ ] Run `npm install` and test locally.
- [ ] Confirm MongoDB persists data after server restarts.
- [ ] Test successful and error responses in Postman and save screenshots.
- [ ] Create your own public GitHub repository and push the code.
- [ ] Deploy the API and add the real live URL here.
- [ ] Export/update the Postman collection if you change endpoints.
- [ ] Be ready to explain routes, controllers, schema, middleware, async/await and status codes in your viva.
