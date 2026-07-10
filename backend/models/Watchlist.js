const mongoose = require('mongoose');

const watchlistItemSchema = new mongoose.Schema({
  symbol: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['crypto', 'stock'], required: true },
  addedAt: { type: Date, default: Date.now },
  notes: { type: String, maxlength: 500 },
  targetPrice: { type: Number },
  alertEnabled: { type: Boolean, default: false },
});

const watchlistSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, default: 'My Watchlist', maxlength: 100 },
  description: { type: String, maxlength: 500 },
  isDefault: { type: Boolean, default: false },
  isPublic: { type: Boolean, default: false },
  items: [watchlistItemSchema],
  color: { type: String, default: '#00D4FF' },
  icon: { type: String, default: '📊' },
}, { timestamps: true });

watchlistSchema.index({ user: 1 });
watchlistSchema.index({ user: 1, isDefault: 1 });

module.exports = mongoose.model('Watchlist', watchlistSchema);
