const jwt = require("jsonwebtoken");
const JWT_SECRET = "mysecretkey";

module.exports = function (req, res, next) {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ error: "Access Denied" });

    try {
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified;
        next();
    } catch {
        res.status(400).json({ error: "Invalid Token" });
    }
};
