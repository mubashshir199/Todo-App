const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_app",
});

db.connect((err) => {
  if (err) {
    console.log("MySQL connection error:", err.message);
    return;
  }

  console.log("MySQL connected successfully");
});

app.get("/api/todos", (req, res) => {
  db.query("SELECT * FROM todos ORDER BY id DESC", (err, result) => {
    if (err) {
      console.log("GET TODO ERROR:", err.message);

      return res.status(500).json({
        message: err.message,
      });
    }

    res.json(result);
  });
});

app.post("/api/todos", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required",
    });
  }

  db.query(
    "INSERT INTO todos (title) VALUES (?)",
    [title],
    (err, result) => {
      if (err) {
        console.log("ADD TODO ERROR:", err.message);

        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        id: result.insertId,
        title: title,
        completed: false,
      });
    }
  );
});

app.put("/api/todos/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  db.query(
    "UPDATE todos SET title = ?, completed = ? WHERE id = ?",
    [title, completed, id],
    (err) => {
      if (err) {
        console.log("UPDATE TODO ERROR:", err.message);

        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        message: "Todo updated",
      });
    }
  );
});

app.delete("/api/todos/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM todos WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.log("DELETE TODO ERROR:", err.message);

        return res.status(500).json({
          message: err.message,
        });
      }

      res.json({
        message: "Todo deleted",
      });
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});