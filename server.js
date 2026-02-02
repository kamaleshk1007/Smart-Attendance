// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- DB setup ---
const DB_PATH = path.join(__dirname, "database.sqlite");
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) return console.error("DB open error:", err);
  console.log("✅ SQLite DB opened:", DB_PATH);
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS sessions (
    session_id TEXT PRIMARY KEY,
    teacher_id TEXT,
    latitude REAL,
    longitude REAL,
    radius_meters INTEGER,
    expires_at TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT,
    roll_no TEXT,
    latitude REAL,
    longitude REAL,
    distance_meters REAL,
    status TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// Helper: haversine distance (meters)
function haversine(lat1, lon1, lat2, lon2) {
  function toRad(v){ return v * Math.PI / 180; }
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

// --- API: create session (teacher) ---
app.post("/api/create-session", (req, res) => {
  const { teacher_id, latitude, longitude, radius_meters = 30, duration_minutes = 10 } = req.body;
  if (!latitude || !longitude) return res.status(400).json({ error: "latitude & longitude required" });

  const session_id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2,7)}`;
  const expires_at = new Date(Date.now() + (duration_minutes * 60 * 1000)).toISOString();

  db.run(
    `INSERT INTO sessions (session_id, teacher_id, latitude, longitude, radius_meters, expires_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [session_id, teacher_id || "teacher", latitude, longitude, radius_meters, expires_at],
    function(err){
      if (err) return res.status(500).json({ error: "DB error creating session" });
      const host = req.headers.host;
      const link = `http://${host}/gps.html?session=${session_id}`;
      res.json({ success: true, session_id, link, expires_at });
    }
  );
});

// --- API: mark attendance (student) ---
app.post("/api/mark-attendance", (req, res) => {
  const { session_id, roll_no, latitude, longitude } = req.body;
  if (!session_id || !roll_no || !latitude || !longitude) {
    return res.status(400).json({ error: "session_id, roll_no, latitude, longitude required" });
  }

  db.get(`SELECT * FROM sessions WHERE session_id = ?`, [session_id], (err, session) => {
    if (err || !session) return res.status(404).json({ error: "Invalid or expired session" });

    if (new Date(session.expires_at) < new Date()) {
      return res.status(410).json({ error: "Session expired" });
    }

    const dist = haversine(session.latitude, session.longitude, latitude, longitude);
    const status = dist <= session.radius_meters ? "Present" : "Out of Range";

    db.run(`INSERT INTO attendance (session_id, roll_no, latitude, longitude, distance_meters, status)
            VALUES (?, ?, ?, ?, ?, ?)`,
      [session_id, roll_no, latitude, longitude, dist, status],
      function(err){
        if (err) return res.status(500).json({ error: "DB insert failed: " + err.message });
        res.json({ success: true, status, distance_meters: dist });
      }
    );
  });
});

// Debug routes
app.get("/api/sessions", (req, res) => {
  db.all(`SELECT * FROM sessions ORDER BY expires_at DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});
app.get("/api/records", (req, res) => {
  db.all(`SELECT * FROM attendance ORDER BY timestamp DESC LIMIT 200`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// --- Serve static files *after* APIs ---
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`✅ Server listening on http://localhost:${PORT}`);
});
