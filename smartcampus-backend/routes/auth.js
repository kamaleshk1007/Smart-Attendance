const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const router = express.Router();

// REGISTER
router.post('/register', async (req, res) => {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedPassword, role });
    await user.save();
    res.json({ msg: "User registered successfully" });
});

// LOGIN
router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    if (password !== user.password) {
        return res.status(401).json({ error: "Wrong password" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);

    res.json({
        message: "Login successful",
        token,
        user: {
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});


module.exports = router;
router.get('/users', async (req, res) => {
    const users = await User.find({}, "-password");
    res.json(users);
});
