// index.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Default route -> login page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Simple login handler (demo)
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  // demo credentials
  if (username === "admin" && password === "1234") {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
  } else {
    // simple inline failure page
    res.status(401).send(`
      <h2>Login failed</h2>
      <p>Invalid username or password.</p>
      <p><a href="/">Back to login</a></p>
    `);
  }
});

// Optional route to serve teacher page if you placed it
app.get("/teacher", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "teacher.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Smart Attendance server running at http://localhost:${PORT}`);
});
