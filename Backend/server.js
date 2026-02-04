const express = require("express");
const db = require("./db");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.post("/users", (req, res) => {
  const { name, email, address } = req.body;

  db.query(
    "INSERT INTO users (name,email,address) VALUES (?,?,?)",
    [name, email, address],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("User Added");
    }
  );
});



app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

app.put("/users/:id", (req, res) => {
  const { name, email, address } = req.body;

  db.query(
    "UPDATE users SET name=?, email=?, address=? WHERE id=?",
    [name, email, address, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Updated");
    }
  );
});

app.delete("/users/:id", (req, res) => {
  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send("Deleted");
    }
  );
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

