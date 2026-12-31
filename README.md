# Todo API

A REST API for managing todo items with PostgreSQL, built with Express and TypeScript.

## Live API and documentation

- **Swagger UI:** [https://todo-with-postgresql-7f2f.onrender.com/api-docs/](https://todo-with-postgresql-7f2f.onrender.com/api-docs/)
- **OpenAPI JSON:** [https://todo-with-postgresql-7f2f.onrender.com/api-docs.json](https://todo-with-postgresql-7f2f.onrender.com/api-docs.json)

The root URL redirects to the Swagger UI. In Swagger, select **Production** or **Local development** in the server selector before trying an endpoint.

## API endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/todos` | List all todos |
| `POST` | `/todo` | Create a todo |
| `GET` | `/todo/{id}` | Get a todo by ID |
| `PATCH` | `/update-todo/{id}` | Update a todo |
| `DELETE` | `/delete-todo/{id}` | Delete a todo |

Todos have an integer `id`, a string `title`, a string `content`, and a boolean `completed` value. The create endpoint accepts `title` and `content`; updates require all three editable fields:

```json
{
  "title": "Buy groceries",
  "content": "Milk and bread",
  "completed": false
}
```

List, create, and lookup endpoints return todo rows in a `data` array. The lookup endpoint returns an empty `data` array (with status `200`) when the ID does not match a row. Update and delete return `404` when the ID does not exist. Database errors return `500`.

## Run locally

### Requirements

- Node.js 20 or newer
- A PostgreSQL database

### Install and configure

```sh
npm install
```

Create a `.env` file in the project root:

```dotenv
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
PORT=3000
CLIENT_URL=http://localhost:5173
```

`DATABASE_URL` is used by the PostgreSQL connection pool. `PORT` is optional and defaults to `3000`. `CLIENT_URL` is the allowed browser origin for CORS; set it to the origin of your frontend.

Create the table expected by the API in your database:

```sql
CREATE TABLE todo (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE
);
```

The application does not currently run database migrations automatically.

### Start the server

```sh
npm run dev
```

Open [http://localhost:3000/api-docs/](http://localhost:3000/api-docs/) for interactive API documentation. The root URL [http://localhost:3000/](http://localhost:3000/) redirects there.

For a production build:

```sh
npm run build
npm start
```

## Example requests

Create a todo:

```sh
curl -X POST http://localhost:3000/todo \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","content":"Milk and bread"}'
```

List todos:

```sh
curl http://localhost:3000/todos
```

Update a todo:

```sh
curl -X PATCH http://localhost:3000/update-todo/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","content":"Milk, bread, and eggs","completed":true}'
```
