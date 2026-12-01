const express = require("express");
const Contact = require("../models/Contact");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required." });
    }
    const saved = await Contact.create({ name, email, message });
    res.status(201).json({ message: "Thank you! Your message has been received.", contact: saved });
  } catch (error) {
    res.status(400).json({ message: "Unable to submit your message." });
  }
});

module.exports = router;
