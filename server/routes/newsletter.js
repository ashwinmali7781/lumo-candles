const express = require('express');
const router = express.Router();

let Subscriber;
try { Subscriber = require('../models/Subscriber'); } catch (e) { Subscriber = null; }

// POST subscribe
router.post('/subscribe', async (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
  }
  try {
    if (Subscriber) {
      const exists = await Subscriber.findOne({ email });
      if (exists) return res.json({ success: true, message: 'You\'re already subscribed! 🕯️' });
      await Subscriber.create({ email });
    }
    res.json({ success: true, message: 'Welcome to the inner glow! 🕯️' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
});

module.exports = router;
