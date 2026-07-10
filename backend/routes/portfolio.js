// routes/portfolio.js
const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ user: req.user._id });
    res.json(portfolios);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch portfolios' }); }
});

router.post('/', async (req, res) => {
  try {
    const portfolio = await Portfolio.create({ user: req.user._id, ...req.body });
    res.status(201).json(portfolio);
  } catch (err) { res.status(500).json({ error: 'Failed to create portfolio' }); }
});

router.put('/:id', async (req, res) => {
  try {
    const p = await Portfolio.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
    if (!p) return res.status(404).json({ error: 'Portfolio not found' });
    res.json(p);
  } catch (err) { res.status(500).json({ error: 'Failed to update portfolio' }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Portfolio.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Portfolio deleted' });
  } catch (err) { res.status(500).json({ error: 'Failed to delete portfolio' }); }
});

router.post('/:id/transactions', async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ _id: req.params.id, user: req.user._id });
    if (!portfolio) return res.status(404).json({ error: 'Portfolio not found' });

    const { symbol, name, type, assetType, quantity, price, fee = 0, transactionType, date, notes, exchange } = req.body;
    let holding = portfolio.holdings.find(h => h.symbol === symbol);

    if (!holding) {
      portfolio.holdings.push({ symbol, name, type: assetType, quantity: 0, averageBuyPrice: price, totalInvested: 0, transactions: [] });
      holding = portfolio.holdings[portfolio.holdings.length - 1];
    }

    holding.transactions.push({ type: transactionType, quantity, price, fee, date, notes, exchange });

    const totalQty = holding.transactions.reduce((sum, t) => sum + (t.type === 'buy' ? t.quantity : -t.quantity), 0);
    const totalCost = holding.transactions.filter(t => t.type === 'buy').reduce((sum, t) => sum + (t.quantity * t.price + t.fee), 0);
    holding.quantity = totalQty;
    holding.totalInvested = totalCost;
    holding.averageBuyPrice = totalQty > 0 ? totalCost / totalQty : 0;

    portfolio.totalInvested = portfolio.holdings.reduce((sum, h) => sum + h.totalInvested, 0);
    await portfolio.save();
    res.json(portfolio);
  } catch (err) { res.status(500).json({ error: 'Failed to add transaction' }); }
});

module.exports = router;
