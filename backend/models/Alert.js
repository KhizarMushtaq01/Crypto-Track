const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  symbol: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['crypto', 'stock'], required: true },
  condition: { type: String, enum: ['above', 'below', 'percent_change', 'volume_spike'], required: true },
  targetValue: { type: Number, required: true },
  currentValue: { type: Number },
  isActive: { type: Boolean, default: true },
  isTriggered: { type: Boolean, default: false },
  triggeredAt: { type: Date },
  notifyVia: {
    email: { type: Boolean, default: true },
    push: { type: Boolean, default: false },
  },
  repeatAlert: { type: Boolean, default: false },
  notes: { type: String, maxlength: 500 },
}, { timestamps: true });

alertSchema.index({ user: 1, isActive: 1 });
alertSchema.index({ symbol: 1, isActive: 1 });

module.exports = mongoose.model('Alert', alertSchema);
