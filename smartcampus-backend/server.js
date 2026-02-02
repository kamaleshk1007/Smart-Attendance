const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const attendanceRoutes = require('./routes/attendance');
const app = express();
const eventRoutes = require('./routes/eventRoutes');
app.use('/api/events', eventRoutes);
app.use('/api/attendance', attendanceRoutes);
require('dotenv').config();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
app.use('/api/auth', authRoutes);
app.use('/api/attendance', require('./routes/attendance'));
app.get('/', (req, res) => {
    res.send("SmartCampus Live Backend Running!");
});
app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);
