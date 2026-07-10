// routes/contact.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');
const { sendEmail } = require('../utils/email');

router.post('/', [
  body('name').trim().notEmpty().isLength({ max: 100 }),
  body('email').isEmail().normalizeEmail(),
  body('subject').trim().notEmpty().isLength({ max: 200 }),
  body('message').trim().notEmpty().isLength({ max: 5000 }),
  body('category').optional().isIn(['general', 'bug', 'feature', 'billing', 'security', 'other']),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const contact = await Contact.create({ ...req.body, ipAddress: req.ip });

    // Send confirmation email to user
    await sendEmail({
      to: req.body.email,
      subject: `✅ We received your message - CryptoTrack Support`,
      html: `<div style="background:#0a0e1a;color:#e2e8f0;padding:40px;border-radius:16px;font-family:Arial,sans-serif;max-width:600px;margin:auto"><h2 style="color:#00d4ff">Thanks for contacting us, ${req.body.name}!</h2><p>We've received your message and will respond within 24-48 hours.</p><div style="background:#161b2e;padding:20px;border-radius:12px;margin:20px 0"><strong>Subject:</strong> ${req.body.subject}<br><strong>Category:</strong> ${req.body.category || 'general'}</div><p style="color:#64748b">Ticket ID: #${contact._id}</p></div>`,
    });

    // Notify admin
    await sendEmail({
      to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
      subject: `🚨 New Contact: ${req.body.subject}`,
      html: `<div style="background:#0a0e1a;color:#e2e8f0;padding:40px;border-radius:16px;font-family:Arial,sans-serif;max-width:600px;margin:auto"><h2 style="color:#ff4747">New Support Request</h2><p><strong>From:</strong> ${req.body.name} (${req.body.email})</p><p><strong>Category:</strong> ${req.body.category}</p><p><strong>Subject:</strong> ${req.body.subject}</p><p><strong>Message:</strong></p><div style="background:#161b2e;padding:20px;border-radius:12px">${req.body.message}</div></div>`,
    });

    res.status(201).json({ message: 'Message sent successfully! We\'ll respond within 24-48 hours.', ticketId: contact._id });
  } catch (err) {
    console.error('Contact form error:', err);
    res.status(500).json({ error: 'Failed to send message.' });
  }
});

module.exports = router;
