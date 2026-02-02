const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    room: { type: mongoose.Schema.Types.ObjectId, ref: "Room" },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    date: String,
    startTime: String,
    endTime: String
});

module.exports = mongoose.model("Booking", BookingSchema);
