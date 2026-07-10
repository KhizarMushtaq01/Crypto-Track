const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { sendAccountDeletedEmail } = require('../utils/email');

// Get my profile
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user.toSafeObject() });
});

// Update profile
router.put('/me', protect, [
  body('firstName').optional().trim().notEmpty().isLength({ max: 50 }),
  body('lastName').optional().trim().notEmpty().isLength({ max: 50 }),
  body('username').optional().trim().isLength({ min: 3, max: 30 }).matches(/^[a-zA-Z0-9_]+$/),
  body('bio').optional().isLength({ max: 500 }),
  body('phone').optional(),
  body('country').optional(),
  body('timezone').optional(),
  body('currency').optional(),
  body('language').optional(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const allowedFields = ['firstName', 'lastName', 'username', 'bio', 'phone', 'country', 'timezone', 'currency', 'language', 'avatar'];
    const updates = {};
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    // Check username uniqueness
    if (updates.username) {
      const existing = await User.findOne({ username: updates.username, _id: { $ne: req.user._id } });
      if (existing) return res.status(409).json({ error: 'Username already taken.' });
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json({ message: 'Profile updated.', user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ error: 'Profile update failed.' });
  }
});

// Update preferences
router.put('/me/preferences', protect, async (req, res) => {
  try {
    const { preferences } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { preferences: { ...req.user.preferences.toObject?.() || req.user.preferences, ...preferences } } },
      { new: true }
    );
    res.json({ message: 'Preferences updated.', preferences: user.preferences });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update preferences.' });
  }
});

// Change password
router.put('/me/password', protect, [
  body('currentPassword').notEmpty(),
  body('newPassword').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const user = await User.findById(req.user._id).select('+password');
    if (!user.password) return res.status(400).json({ error: 'Account uses social login. Please use forgot password.' });
    const isMatch = await user.comparePassword(req.body.currentPassword);
    if (!isMatch) return res.status(401).json({ error: 'Current password is incorrect.' });

    user.password = req.body.newPassword;
    await user.save();
    res.json({ message: 'Password changed successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Password change failed.' });
  }
});

// Update email
router.put('/me/email', protect, [body('newEmail').isEmail().normalizeEmail()], async (req, res) => {
  try {
    const { newEmail } = req.body;
    const existing = await User.findOne({ email: newEmail });
    if (existing) return res.status(409).json({ error: 'Email already in use.' });

    await User.findByIdAndUpdate(req.user._id, { email: newEmail, isEmailVerified: false });
    res.json({ message: 'Email updated. Please verify your new email.' });
  } catch (err) {
    res.status(500).json({ error: 'Email update failed.' });
  }
});

// Delete account
router.delete('/me', protect, async (req, res) => {
  try {
    const user = req.user;
    await User.findByIdAndUpdate(user._id, {
      isDeleted: true,
      isActive: false,
      deletedAt: new Date(),
      email: `deleted_${Date.now()}_${user.email}`,
    });
    await sendAccountDeletedEmail(user);
    res.json({ message: 'Account deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Account deletion failed.' });
  }
});

// Get user stats
router.get('/me/stats', protect, async (req, res) => {
  try {
    const Watchlist = require('../models/Watchlist');
    const Portfolio = require('../models/Portfolio');
    const Alert = require('../models/Alert');

    const [watchlists, portfolios, alerts] = await Promise.all([
      Watchlist.find({ user: req.user._id }),
      Portfolio.find({ user: req.user._id }),
      Alert.find({ user: req.user._id, isActive: true }),
    ]);

    const totalWatchlistItems = watchlists.reduce((sum, w) => sum + w.items.length, 0);
    const totalHoldings = portfolios.reduce((sum, p) => sum + p.holdings.length, 0);

    res.json({
      watchlistCount: watchlists.length,
      totalWatchlistItems,
      portfolioCount: portfolios.length,
      totalHoldings,
      activeAlerts: alerts.length,
      memberSince: req.user.createdAt,
      plan: req.user.plan,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats.' });
  }
});

module.exports = router;
