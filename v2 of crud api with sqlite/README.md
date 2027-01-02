# Task Api

A simple CRUD API for managing tasks, built with Node.js, Express.js and better-sqlite3. It stores tasks in a SQLite database and starts with 3 example tasks. Data persists even if the server restarts.

**Features**

- Create a new task
- Read all tasks or a single task
- Update a task
- Delete an existing task

## Install and run

Requirements: [Node.js](https://nodejs.org) 18 or newer

```bash
git clone https://github.com/aliasghar-codes/task-api-v2--Internship.git
cd task-api-v2--Internship
npm install
npm run start
```

The server will run on http://localhost:3000 by default.  
Interactive Swagger UI: http://localhost:3000/docs

## Endpoints in the project

| Method | Path       | Description                     |
| ------ | ---------- | ------------------------------- |
| GET    | /          | Get API info                    |
| GET    | /health    | Get server status               |
| GET    | /tasks     | Get all tasks                   |
| GET    | /tasks/:id | Get a specific task based on ID |
| POST   | /tasks     | Create a task                   |
| PUT    | /tasks/:id | Update a task                   |
| DELETE | /tasks/:id | Delete a task                   |

## Example request

```bash
curl -i http://localhost:3000/tasks
```

```
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 173
ETag: W/"ad-ldBNm5sOdGaDrBVd4yc8cI0iFeg"
Date: Sat, 26 Dec 2026 18:29:13 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[{"id":1,"title":"This is the first dummy task","done":1},{"id":2,"title":"This is the second dummy task","done":0},{"id":3,"title":"This is the third dummy task","done":0}]
```

## Why SQLite was chosen

SQLite was chosen because it is a lightweight relational database that doesn't need a separate server. It is well suited to small projects like this Task API.

## Where the database file is stored

The database is stored in `tasks.db` in the project root. It is created automatically, along with the table and example tasks, when you first start the server.

## Example Qery I executed
```
SELECT * FROM tasks
```

## A screenshot of database viewer

![DB Browser for SQLite](docs/DBBrowser.PNG)

## Swagger UI

![Swagger UI](docs/Swagger.png)


