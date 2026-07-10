const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  firstName: { type: String, required: true, trim: true, maxlength: 50 },
  lastName: { type: String, required: true, trim: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, minlength: 8, select: false },
  username: { type: String, unique: true, sparse: true, trim: true, maxlength: 30 },
  avatar: { type: String, default: '' },
  bio: { type: String, maxlength: 500, default: '' },
  phone: { type: String, default: '' },
  country: { type: String, default: '' },
  timezone: { type: String, default: 'UTC' },
  currency: { type: String, default: 'USD' },
  language: { type: String, default: 'en' },

  // Role
  role: { type: String, enum: ['user', 'admin', 'moderator'], default: 'user' },

  // OAuth providers
  googleId: { type: String, sparse: true },
  appleId: { type: String, sparse: true },
  twitterId: { type: String, sparse: true },
  facebookId: { type: String, sparse: true },
  authProvider: { type: String, enum: ['local', 'google', 'apple', 'twitter', 'facebook'], default: 'local' },

  // Email verification
  isEmailVerified: { type: Boolean, default: false },
  emailVerificationToken: { type: String, select: false },
  emailVerificationExpires: { type: Date, select: false },

  // Password reset
  passwordResetToken: { type: String, select: false },
  passwordResetExpires: { type: Date, select: false },

  // 2FA
  twoFactorEnabled: { type: Boolean, default: false },
  twoFactorSecret: { type: String, select: false },
  twoFactorBackupCodes: [{ type: String, select: false }],

  // Account status
  isActive: { type: Boolean, default: true },
  isBanned: { type: Boolean, default: false },
  banReason: { type: String, default: '' },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date },

  // Subscription
  plan: { type: String, enum: ['free', 'pro', 'enterprise'], default: 'free' },
  planExpires: { type: Date },

  // Preferences
  preferences: {
    theme: { type: String, enum: ['dark', 'light', 'auto'], default: 'dark' },
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      priceAlerts: { type: Boolean, default: true },
      newsAlerts: { type: Boolean, default: false },
      weeklyReport: { type: Boolean, default: true },
    },
    defaultView: { type: String, enum: ['crypto', 'stocks', 'portfolio'], default: 'crypto' },
    chartType: { type: String, enum: ['line', 'candlestick', 'area'], default: 'area' },
    dataRefreshInterval: { type: Number, default: 30 },
  },

  // Security
  loginAttempts: { type: Number, default: 0 },
  lockUntil: { type: Date },
  lastLogin: { type: Date },
  lastLoginIp: { type: String },
  sessions: [{
    token: String,
    device: String,
    ip: String,
    createdAt: { type: Date, default: Date.now },
    lastActive: { type: Date, default: Date.now },
  }],

  // Activity
  lastSeen: { type: Date, default: Date.now },
  totalLogins: { type: Number, default: 0 },

}, { timestamps: true });

// Virtual: full name
userSchema.virtual('fullName').get(function () {
  return `${this.firstName} ${this.lastName}`;
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Check if account is locked
userSchema.virtual('isLocked').get(function () {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

// Increment login attempts
userSchema.methods.incLoginAttempts = async function () {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    return this.updateOne({
      $set: { loginAttempts: 1 },
      $unset: { lockUntil: 1 },
    });
  }
  const updates = { $inc: { loginAttempts: 1 } };
  if (this.loginAttempts + 1 >= 5 && !this.isLocked) {
    updates.$set = { lockUntil: Date.now() + 2 * 60 * 60 * 1000 };
  }
  return this.updateOne(updates);
};

// Generate username from email
userSchema.methods.generateUsername = function () {
  return this.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '') + Math.floor(Math.random() * 1000);
};

// To JSON - remove sensitive fields
userSchema.methods.toSafeObject = function () {
  const obj = this.toObject({ virtuals: true });
  delete obj.password;
  delete obj.emailVerificationToken;
  delete obj.emailVerificationExpires;
  delete obj.passwordResetToken;
  delete obj.passwordResetExpires;
  delete obj.twoFactorSecret;
  delete obj.twoFactorBackupCodes;
  delete obj.sessions;
  return obj;
};

// Indexes - FIXED: Removed duplicate indexes
// Note: 'unique: true' in the schema automatically creates an index
// We only need to add indexes for fields that don't already have 'unique: true'
userSchema.index({ role: 1 });
userSchema.index({ isActive: 1, isDeleted: 1 });
userSchema.index({ createdAt: -1 });

module.exports = mongoose.model('User', userSchema);