const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    complaintText: { type: String, required: true },
    status: { type: String, default: "Pending" },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Complaint", ComplaintSchema);
