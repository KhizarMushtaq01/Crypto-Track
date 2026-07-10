const express = require('express');
const router = express.Router();
const passport = require('passport');
const { body, validationResult } = require('express-validator');
const crypto = require('crypto');
const User = require('../models/User');
const Watchlist = require('../models/Watchlist');
const Portfolio = require('../models/Portfolio');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken, generateVerificationToken, hashToken } = require('../utils/jwt');
const { sendVerificationEmail, sendPasswordResetEmail, sendWelcomeEmail } = require('../utils/email');
const { protect } = require('../middleware/auth');

// Register
router.post('/register', [
  body('firstName').trim().notEmpty().withMessage('First name is required'),
  body('lastName').trim().notEmpty().withMessage('Last name is required'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/).withMessage('Password must contain uppercase, lowercase, and number'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { firstName, lastName, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: 'Email already registered.' });

    const verificationToken = generateVerificationToken();
    const hashedToken = hashToken(verificationToken);

    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
      emailVerificationToken: hashedToken,
      emailVerificationExpires: Date.now() + 24 * 60 * 60 * 1000,
    });

    // Create default watchlist and portfolio
    await Watchlist.create({ user: user._id, name: 'My Watchlist', isDefault: true });
    await Portfolio.create({ user: user._id, name: 'My Portfolio', isDefault: true });

    await sendVerificationEmail(user, verificationToken);

    res.status(201).json({
      message: 'Account created! Please verify your email.',
      userId: user._id,
    });
  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Registration failed.' });
  }
});

// Verify email
router.get('/verify-email/:token', async (req, res) => {
  try {
    const hashedToken = hashToken(req.params.token);
    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: Date.now() },
    }).select('+emailVerificationToken +emailVerificationExpires');

    if (!user) return res.status(400).json({ error: 'Invalid or expired verification link.' });

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    await sendWelcomeEmail(user);

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    res.json({
      message: 'Email verified successfully!',
      accessToken,
      refreshToken,
      user: user.toSafeObject(),
    });
  } catch (err) {
    res.status(500).json({ error: 'Email verification failed.' });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, isDeleted: false }).select('+password');
    if (!user) return res.status(401).json({ error: 'Invalid credentials.' });
    if (user.isLocked) return res.status(403).json({ error: 'Account temporarily locked due to too many failed attempts.' });
    if (user.isBanned) return res.status(403).json({ error: `Account banned: ${user.banReason}` });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      await user.incLoginAttempts();
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    await User.findByIdAndUpdate(user._id, {
      loginAttempts: 0,
      $unset: { lockUntil: 1 },
      lastLogin: new Date(),
      lastSeen: new Date(),
      lastLoginIp: req.ip,
      $inc: { totalLogins: 1 },
    });

    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id);

    res.json({
      message: 'Login successful',
      accessToken,
      refreshToken,
      user: user.toSafeObject(),
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed.' });
  }
});

// Refresh token
router.post('/refresh', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token required.' });

    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findById(decoded.userId);
    if (!user || !user.isActive || user.isDeleted) {
      return res.status(401).json({ error: 'Invalid refresh token.' });
    }

    const accessToken = generateAccessToken(user._id, user.role);
    res.json({ accessToken });
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired refresh token.' });
  }
});

// Logout
router.post('/logout', protect, (req, res) => {
  req.logout?.(() => {});
  res.json({ message: 'Logged out successfully.' });
});

// Forgot password
router.post('/forgot-password', [body('email').isEmail().normalizeEmail()], async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email, isDeleted: false });
    if (!user) return res.json({ message: 'If that email exists, a reset link has been sent.' });

    const resetToken = generateVerificationToken();
    const hashedToken = hashToken(resetToken);

    await User.findByIdAndUpdate(user._id, {
      passwordResetToken: hashedToken,
      passwordResetExpires: Date.now() + 60 * 60 * 1000,
    });

    await sendPasswordResetEmail(user, resetToken);
    res.json({ message: 'Password reset email sent.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to send reset email.' });
  }
});

// Reset password
router.post('/reset-password/:token', [
  body('password').isLength({ min: 8 }).matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/),
], async (req, res) => {
  try {
    const hashedToken = hashToken(req.params.token);
    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    }).select('+passwordResetToken +passwordResetExpires');

    if (!user) return res.status(400).json({ error: 'Invalid or expired reset link.' });

    user.password = req.body.password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    user.loginAttempts = 0;
    user.lockUntil = undefined;
    await user.save();

    const accessToken = generateAccessToken(user._id, user.role);
    res.json({ message: 'Password reset successful.', accessToken });
  } catch (err) {
    res.status(500).json({ error: 'Password reset failed.' });
  }
});

// Resend verification email
router.post('/resend-verification', [body('email').isEmail()], async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email }).select('+emailVerificationToken +emailVerificationExpires');
    if (!user || user.isEmailVerified) return res.json({ message: 'If unverified, a new link has been sent.' });

    const verificationToken = generateVerificationToken();
    user.emailVerificationToken = hashToken(verificationToken);
    user.emailVerificationExpires = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    await sendVerificationEmail(user, verificationToken);
    res.json({ message: 'Verification email resent.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to resend verification email.' });
  }
});

// Google OAuth
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false, failureRedirect: `${process.env.CLIENT_URL}/auth?error=oauth_failed` }), async (req, res) => {
  const accessToken = generateAccessToken(req.user._id, req.user.role);
  const refreshToken = generateRefreshToken(req.user._id);
  res.redirect(`${process.env.CLIENT_URL}/auth/callback?accessToken=${accessToken}&refreshToken=${refreshToken}`);
});

// Get current user
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user.toSafeObject() });
});

module.exports = router;
