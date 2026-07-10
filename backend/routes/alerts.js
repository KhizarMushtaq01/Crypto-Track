const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', async (req, res) => {
  try {
    const alerts = await Alert.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch alerts' }); }
});

router.post('/', async (req, res) => {
  try {
    const count = await Alert.countDocuments({ user: req.user._id, isActive: true });
    const limit = req.user.plan === 'free' ? 5 : req.user.plan === 'pro' ? 50 : 500;
    if (count >= limit) return res.status(403).json({ error: `Alert limit (${limit}) reached for your plan.` });
    const alert = await Alert.create({ user: req.user._id, ...req.body });
    res.status(201).json(alert);
  } catch (err) { res.status(500).json({ error: 'Failed to create alert' }); }
});

router.put('/:id', async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, req.body, { new: true });
    if (!alert) return res.status(404).json({ error: 'Alert not found' });
    res.json(alert);
  } catch (err) { res.status(500).json({ error: 'Failed to update alert' }); }
});

router.delete('/:id', async (req, res) => {
  try {
    await Alert.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.json({ message: 'Alert deleted' });
  } catch (err) { res.status(500).json({ error: 'Failed to delete alert' }); }
});

module.exports = router;
