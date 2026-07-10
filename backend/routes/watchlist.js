// routes/watchlist.js
const express = require('express');
const router = express.Router();
const Watchlist = require('../models/Watchlist');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const watchlists = await Watchlist.find({ user: req.user._id });
    res.json(watchlists);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch watchlists' }); }
});

router.post('/', async (req, res) => {
  try {
    const watchlist = await Watchlist.create({ user: req.user._id, ...req.body });
    res.status(201).json(watchlist);
  } catch (err) { res.status(500).json({ error: 'Failed to create watchlist' }); }
});

router.put('/:id', async (req, res) => {
  try {
    const wl = await Watchlist.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
    if (!wl) return res.status(404).json({ error: 'Watchlist not found' });
    res.json(wl);
  } catch (err) { res.status(500).json({ error: 'Failed to update watchlist' }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Watchlist.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Watchlist deleted' });
  } catch (err) { res.status(500).json({ error: 'Failed to delete watchlist' }); }
});

router.post('/:id/items', async (req, res) => {
  try {
    const wl = await Watchlist.findOne({ _id: req.params.id, user: req.user._id });
    if (!wl) return res.status(404).json({ error: 'Watchlist not found' });
    const exists = wl.items.find(i => i.symbol === req.body.symbol);
    if (exists) return res.status(409).json({ error: 'Item already in watchlist' });
    wl.items.push(req.body);
    await wl.save();
    res.json(wl);
  } catch (err) { res.status(500).json({ error: 'Failed to add item' }); }
});

router.delete('/:id/items/:symbol', async (req, res) => {
  try {
    const wl = await Watchlist.findOne({ _id: req.params.id, user: req.user._id });
    if (!wl) return res.status(404).json({ error: 'Watchlist not found' });
    wl.items = wl.items.filter(i => i.symbol !== req.params.symbol);
    await wl.save();
    res.json(wl);
  } catch (err) { res.status(500).json({ error: 'Failed to remove item' }); }
});

module.exports = router;
