require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI)
.then(async () => {
    await User.deleteMany({}); // RESET DB for clean test

    await User.create([
        { name: "Admin Master", email: "admin@campus.com", password: "admin123", role: "admin" },
        { name: "Faculty John", email: "faculty@campus.com", password: "faculty123", role: "faculty" },
        { name: "Student Arun", email: "student@campus.com", password: "student123", role: "student" }
    ]);

    console.log("Default users added ✔");
    process.exit();
});
