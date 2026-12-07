
const express = require("express");
const router = express.Router();

const { saveContact } = require("../controllers/contactController");

// Test route
router.get("/", (req, res) => {
    res.json({
        message: "Contact API is working!"
    });
});

// Save contact form
router.post("/", saveContact);

module.exports = router;
