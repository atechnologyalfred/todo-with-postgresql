import { express, pool, cors, morgan, dotenv } from "./imports.js";
import swaggerUi from "swagger-ui-express";
import openApiSpec from "./openapi.js";
import type { Request, Response } from "express";
dotenv.config();
const PORT = process.env.PORT ?? 3000;
const app = express();
app.use(express.json());
app.use(morgan("dev"));
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", `${process.env.CLIENT_URL}`]
}));



app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));


app.get("/todos", async (req: Request, res: Response) => {
  try {
    const data = await pool.query("SELECT * from todo");
    res.json({
      success: true,
      count: data.rowCount,
      data: data.rows,
    });
  } catch (err) {
    console.error(
      err instanceof Error
        ? err.message
        : res.status(500).json({ message: "Something went wrong" }),
    );
  }
});

app.post("/todo", async (req: Request, res: Response) => {
  const { title, content } = req.body;
  try {
    const data = await pool.query(
      "INSERT INTO todo(title, content) VALUES($1, $2) Returning * ",
      [title, content],
    );
    res.status(200).json({
      sucess: true,
      message: "todo created",
      data: data.rows,
    });
  } catch (err: unknown) {
    console.error(
      err instanceof Error
        ? err.message
        : res.status(500).json({ message: "Internal server error" }),
    );
  }
});

// QUERY ONE TODO
app.get("/todo/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const data = await pool.query("select * from todo where id=$1", [id]);
    if (!data) {
      return res.status(400).json({ message: "Todo not found" });
    }
    return res.status(200).json({
      sucess: true,
      message: "Todo fetched",
      data: data.rows,
    });
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error(err.message);
    } else {
      res.status(500).json({ message: "Server Error" });
    }
  }
});

//UPDATE TODO
app.patch("/update-todo/:id", async (req: Request, res: Response) => {
  const { title, content, completed } = req.body;
  const { id } = req.params;
  try {
    const data = await pool.query(
      "UPDATE todo SET title = $1, content = $2, completed = $3 WHERE id = $4 Returning * ",
      [title, content, completed, id],
    );
    if (data.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Todo updated",
      data: data.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
});

//DELETE TODO
app.delete("/delete-todo/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const data = await pool.query(
      "DELETE from todo where id = $1 RETURNING * ",
      [id],
    );
    if (data.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }                                                          
    return res.status(200).json({
      success: true,
      message: "Todo deleted",
      data: data.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
});

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
