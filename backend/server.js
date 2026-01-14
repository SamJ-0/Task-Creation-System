import express from "express";
import db from "./database.js";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(
  express.json({
    strict: true,
  })
);
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  next();
});

const insert = db.prepare(
  `INSERT INTO tasks(title, description, status, dueDate)
    VALUES(?, ?, ?, ?)`
);

app.post("/tasks", (req, res) => {
  const { title, description, status, dueDate } = req.body;

  if (!title || !status || !dueDate) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const result = insert.run(title, description || null, status, dueDate);

  const taskCreated = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(result.lastInsertRowid);

  res.status(201).json({
    message: "Task created successfully.",
    task: taskCreated,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
