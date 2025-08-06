const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const  transporter  = require('../config/nodemailer');

router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    console.log(message)

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newContact = new Contact({ name, email, message });
    const mailOption = {
            from: process.env.SMTP_SENDER,
            to: email,
            subject: "Send message to admin",
            text: `${name} Message sent successfully!<br/> ${message}`
        }
                await transporter.sendMail(mailOption);

    await newContact.save();

    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
