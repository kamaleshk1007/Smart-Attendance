const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Attendance = require("../models/Attendance");

router.get("/status", async (req, res) => {
    try {
        const token = req.headers.authorization;
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        const today = new Date().toISOString().split("T")[0];
        const record = await Attendance.findOne({ userId: user._id, date: today });

        res.json({
            user,
            status: record?.status || null
        });
    } catch {
        res.json({ error: "Invalid token" });
    }
});

router.post("/mark", async (req, res) => {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const today = new Date().toISOString().split("T")[0];

    await Attendance.findOneAndUpdate(
        { userId: decoded.id, date: today },
        { status: req.body.status },
        { upsert: true }
    );

    res.json({ success: true });
});

module.exports = router;
