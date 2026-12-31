const openApiSpec = {
    openapi: "3.0.3",
    info: {
        title: "Todo API",
        version: "1.0.0",
        description: "A REST API for creating, reading, updating, and deleting todos stored in PostgreSQL. " +
            "Use the production or local server selector to choose where requests are sent.",
    },
    servers: [
        {
            url: "https://todo-with-postgresql-7f2f.onrender.com",
            description: "Production",
        },
        { url: "http://localhost:3000", description: "Local development" },
    ],
    tags: [{ name: "Todos" }],
    paths: {
        "/todos": {
            get: {
                tags: ["Todos"],
                summary: "List all todos",
                description: "Returns every todo currently stored in the database.",
                responses: {
                    "200": {
                        description: "Todos retrieved successfully",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/TodoListResponse" },
                            },
                        },
                    },
                    "500": { $ref: "#/components/responses/ServerError" },
                },
            },
        },
        "/todo": {
            post: {
                tags: ["Todos"],
                summary: "Create a todo",
                description: "Creates a todo. The new todo starts incomplete.",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/CreateTodo" },
                        },
                    },
                },
                responses: {
                    "200": {
                        description: "Todo created successfully",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/CreateTodoResponse" },
                            },
                        },
                    },
                    "500": { $ref: "#/components/responses/ServerError" },
                },
            },
        },
        "/todo/{id}": {
            get: {
                tags: ["Todos"],
                summary: "Get a todo by ID",
                description: "Looks up a todo by its integer ID. If no todo matches, the response is still 200 with an empty data array.",
                parameters: [{ $ref: "#/components/parameters/TodoId" }],
                responses: {
                    "200": {
                        description: "Todo lookup completed",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/TodoLookupResponse" },
                            },
                        },
                    },
                    "500": { $ref: "#/components/responses/ServerError" },
                },
            },
        },
        "/update-todo/{id}": {
            patch: {
                tags: ["Todos"],
                summary: "Update a todo",
                description: "Replaces the todo title, content, and completed status. All three fields are required.",
                parameters: [{ $ref: "#/components/parameters/TodoId" }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: { $ref: "#/components/schemas/UpdateTodo" },
                        },
                    },
                },
                responses: {
                    "200": {
                        description: "Todo updated successfully",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/TodoMutationResponse" },
                            },
                        },
                    },
                    "404": { $ref: "#/components/responses/NotFound" },
                    "500": { $ref: "#/components/responses/ServerError" },
                },
            },
        },
        "/delete-todo/{id}": {
            delete: {
                tags: ["Todos"],
                summary: "Delete a todo",
                description: "Permanently deletes the todo with the specified ID.",
                parameters: [{ $ref: "#/components/parameters/TodoId" }],
                responses: {
                    "200": {
                        description: "Todo deleted successfully",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/TodoMutationResponse" },
                            },
                        },
                    },
                    "404": { $ref: "#/components/responses/NotFound" },
                    "500": { $ref: "#/components/responses/ServerError" },
                },
            },
        },
    },
    components: {
        parameters: {
            TodoId: {
                name: "id",
                in: "path",
                required: true,
                description: "Integer todo identifier",
                schema: { type: "integer", example: 1 },
            },
        },
        schemas: {
            Todo: {
                type: "object",
                required: ["id", "title", "content", "completed"],
                properties: {
                    id: { type: "integer", example: 1 },
                    title: { type: "string", example: "Buy groceries" },
                    content: { type: "string", example: "Milk and bread" },
                    completed: { type: "boolean", example: false },
                },
            },
            CreateTodo: {
                type: "object",
                required: ["title", "content"],
                properties: {
                    title: { type: "string", example: "Buy groceries" },
                    content: { type: "string", example: "Milk and bread" },
                },
            },
            UpdateTodo: {
                type: "object",
                required: ["title", "content", "completed"],
                properties: {
                    title: { type: "string", example: "Buy groceries" },
                    content: { type: "string", example: "Milk, bread, and eggs" },
                    completed: { type: "boolean", example: true },
                },
            },
            TodoListResponse: {
                type: "object",
                required: ["success", "count", "data"],
                properties: {
                    success: { type: "boolean", example: true },
                    count: { type: "integer", nullable: true, example: 1 },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            CreateTodoResponse: {
                type: "object",
                required: ["sucess", "message", "data"],
                properties: {
                    sucess: { type: "boolean", example: true },
                    message: { type: "string", example: "todo created" },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            TodoLookupResponse: {
                type: "object",
                required: ["sucess", "message", "data"],
                properties: {
                    sucess: { type: "boolean", example: true },
                    message: { type: "string", example: "Todo fetched" },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            TodoMutationResponse: {
                type: "object",
                required: ["success", "message", "data"],
                properties: {
                    success: { type: "boolean", example: true },
                    message: { type: "string", example: "Todo updated" },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            Error: {
                type: "object",
                required: ["message"],
                properties: { message: { type: "string", example: "Todo not found" } },
            },
        },
        responses: {
            NotFound: {
                description: "Todo not found",
                content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Error" } },
                },
            },
            ServerError: {
                description: "Internal server error",
                content: {
                    "application/json": { schema: { $ref: "#/components/schemas/Error" } },
                },
            },
        },
    },
};
export default openApiSpec;
//# sourceMappingURL=openapi.js.map