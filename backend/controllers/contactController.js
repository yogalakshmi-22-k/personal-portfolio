
const db = require("../config/db");

const saveContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const sql = `
            INSERT INTO contacts (name, email, message)
            VALUES (?, ?, ?)
        `;

        await db.execute(sql, [name, email, message]);

        res.status(201).json({
            message: "Your message has been saved successfully!"
        });

    } catch (error) {
        console.log("Contact Error:", error.message);

        res.status(500).json({
            message: "Database error. Please try again."
        });
    }
};

module.exports = { saveContact };
