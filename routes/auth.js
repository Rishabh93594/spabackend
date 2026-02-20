const router = require("express").Router();

// Simple hardcoded credentials (can be enhanced later with database)
const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123"
};

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            // Generate a simple token (in production, use JWT)
            const token = Buffer.from(`${username}:${Date.now()}`).toString('base64');
            res.json({ success: true, token });
        } else {
            res.status(401).json({ error: "Invalid credentials" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
