declare const openApiSpec: {
    openapi: string;
    info: {
        title: string;
        version: string;
        description: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    tags: {
        name: string;
    }[];
    paths: {
        "/todos": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/todo": {
            post: {
                tags: string[];
                summary: string;
                description: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/todo/{id}": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/update-todo/{id}": {
            patch: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    $ref: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/delete-todo/{id}": {
            delete: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                            };
                        };
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
    };
    components: {
        parameters: {
            TodoId: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                    example: number;
                };
            };
        };
        schemas: {
            Todo: {
                type: string;
                required: string[];
                properties: {
                    id: {
                        type: string;
                        example: number;
                    };
                    title: {
                        type: string;
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                    completed: {
                        type: string;
                        example: boolean;
                    };
                };
            };
            CreateTodo: {
                type: string;
                required: string[];
                properties: {
                    title: {
                        type: string;
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                };
            };
            UpdateTodo: {
                type: string;
                required: string[];
                properties: {
                    title: {
                        type: string;
                        example: string;
                    };
                    content: {
                        type: string;
                        example: string;
                    };
                    completed: {
                        type: string;
                        example: boolean;
                    };
                };
            };
            TodoListResponse: {
                type: string;
                required: string[];
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    count: {
                        type: string;
                        nullable: boolean;
                        example: number;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            CreateTodoResponse: {
                type: string;
                required: string[];
                properties: {
                    sucess: {
                        type: string;
                        example: boolean;
                    };
                    message: {
                        type: string;
                        example: string;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            TodoLookupResponse: {
                type: string;
                required: string[];
                properties: {
                    sucess: {
                        type: string;
                        example: boolean;
                    };
                    message: {
                        type: string;
                        example: string;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            TodoMutationResponse: {
                type: string;
                required: string[];
                properties: {
                    success: {
                        type: string;
                        example: boolean;
                    };
                    message: {
                        type: string;
                        example: string;
                    };
                    data: {
                        type: string;
                        items: {
                            $ref: string;
                        };
                    };
                };
            };
            Error: {
                type: string;
                required: string[];
                properties: {
                    message: {
                        type: string;
                        example: string;
                    };
                };
            };
        };
        responses: {
            NotFound: {
                description: string;
                content: {
                    "application/json": {
                        schema: {
                            $ref: string;
                        };
                    };
                };
            };
            ServerError: {
                description: string;
                content: {
                    "application/json": {
                        schema: {
                            $ref: string;
                        };
                    };
                };
            };
        };
    };
};
export default openApiSpec;
//# sourceMappingURL=openapi.d.ts.map