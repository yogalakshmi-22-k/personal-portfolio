
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// Server test
app.get("/", (req, res) => {
    res.send("MY PORTFOLIO BACKEND WORKING");
});

// Contact API GET test
app.get("/api/contact", (req, res) => {
    res.json({
        message: "CONTACT API WORKING SUCCESSFULLY"
    });
});

// Save contact form in MySQL
app.post("/api/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        await db.execute(
            "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
            [name, email, message]
        );

        res.status(201).json({
            message: "Your message saved successfully!"
        });

    } catch (error) {
        console.log("Contact Error:", error.message);

        res.status(500).json({
            message: "Database error"
        });
    }
});

const PORT = 5000;

async function startServer() {
    try {
        const connection = await db.getConnection();
        connection.release();

        console.log("MYSQL CONNECTED");

        app.listen(PORT, () => {
            console.log("CORRECT SERVER STARTED ON PORT 5000");
        });

    } catch (error) {
        console.log("MYSQL ERROR:", error.message);
    }
}

startServer();
