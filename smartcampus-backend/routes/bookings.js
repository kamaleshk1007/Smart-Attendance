const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const auth = require("../middleware/auth");

// Book a room if free
router.post("/book", auth, async (req, res) => {
    const { room, date, startTime, endTime } = req.body;

    // Check overlapping booking
    const conflict = await Booking.findOne({
        room,
        date,
        $or: [
            { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
        ]
    });

    if (conflict) {
        return res.status(400).json({ error: "Room slot booked already!" });
    }

    const booking = new Booking({
        room,
        date,
        startTime,
        endTime,
        user: req.user.id
    });

    await booking.save();
    res.json({ msg: "Room booked!", booking });
});

module.exports = router;
