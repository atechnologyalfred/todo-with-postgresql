const openApiSpec = {
    openapi: "3.0.3",
    info: {
        title: "Todo API",
        version: "1.0.0",
        description: "API for creating, reading, updating, and deleting todos.",
    },
    servers: [{ url: "/" }],
    tags: [{ name: "Todos" }],
    paths: {
        "/todos": {
            get: {
                tags: ["Todos"],
                summary: "List all todos",
                responses: {
                    "200": {
                        description: "Todos retrieved successfully",
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    properties: {
                                        success: { type: "boolean", example: true },
                                        count: { type: "integer", nullable: true, example: 2 },
                                        data: {
                                            type: "array",
                                            items: { $ref: "#/components/schemas/Todo" },
                                        },
                                    },
                                },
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
                                schema: { $ref: "#/components/schemas/TodoResponse" },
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
                parameters: [{ $ref: "#/components/parameters/TodoId" }],
                responses: {
                    "200": {
                        description: "Todo lookup completed; data is empty when no todo matches",
                        content: {
                            "application/json": {
                                schema: { $ref: "#/components/schemas/TodoResponse" },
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
                description: "Todo identifier",
                schema: { type: "integer", example: 1 },
            },
        },
        schemas: {
            Todo: {
                type: "object",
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
                    completed: { type: "boolean", example: false },
                },
            },
            TodoMutationResponse: {
                type: "object",
                properties: {
                    success: { type: "boolean", example: true },
                    message: { type: "string", example: "Todo fetched" },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            TodoResponse: {
                type: "object",
                properties: {
                    sucess: { type: "boolean", example: true },
                    message: { type: "string", example: "Todo created" },
                    data: {
                        type: "array",
                        items: { $ref: "#/components/schemas/Todo" },
                    },
                },
            },
            Error: {
                type: "object",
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