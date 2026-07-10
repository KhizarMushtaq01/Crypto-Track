const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  type: { type: String, enum: ['buy', 'sell'], required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  fee: { type: Number, default: 0 },
  date: { type: Date, default: Date.now },
  notes: { type: String, maxlength: 500 },
  exchange: { type: String },
});

const holdingSchema = new mongoose.Schema({
  symbol: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['crypto', 'stock'], required: true },
  quantity: { type: Number, required: true, default: 0 },
  averageBuyPrice: { type: Number, required: true },
  totalInvested: { type: Number, required: true },
  transactions: [transactionSchema],
  logo: { type: String },
});

const portfolioSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, default: 'My Portfolio', maxlength: 100 },
  description: { type: String, maxlength: 500 },
  currency: { type: String, default: 'USD' },
  isDefault: { type: Boolean, default: false },
  isPublic: { type: Boolean, default: false },
  holdings: [holdingSchema],
  totalInvested: { type: Number, default: 0 },
  realizedPnL: { type: Number, default: 0 },
  color: { type: String, default: '#00D4FF' },
}, { timestamps: true });

portfolioSchema.index({ user: 1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
