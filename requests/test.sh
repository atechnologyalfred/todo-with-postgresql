# GET ALL TODOS
# curl  http://localhost:5000/todos | jq

# POST TODO
curl -X POST http://localhost:5000/todo \
-H 'Content-Type: application/json' \
-d '{"title": "neon database sql",
    "content": "this is a  an online structured query language"
}' | jq

# GET TODO
# curl  http://localhost:5000/todo/5 | jq

# UPDATE TODO
# curl -X PATCH http://localhost:5000/update-todo/2 \
# -H 'Content-Type: application/json' \
# -d '{"title":"updated with nodejs","content":"contents updated with nodejs","completed":"true"}' | jq

# DELETE TODO
# curl -X DELETE http://localhost:5000/delete-todo/1 |jq