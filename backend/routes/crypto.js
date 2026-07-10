const express = require('express');
const router = express.Router();
const { protect, optionalAuth } = require('../middleware/auth');
const { fetchTopCryptos, fetchCryptoDetail, fetchCryptoHistory, fetchGlobalData, fetchTrendingCryptos, fetchCryptoPrices } = require('../services/priceService');

// Get global crypto market data
router.get('/global', async (req, res) => {
  try {
    const data = await fetchGlobalData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch global data' });
  }
});

// Get trending cryptos
router.get('/trending', async (req, res) => {
  try {
    const data = await fetchTrendingCryptos();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch trending data' });
  }
});

// Get top cryptos
router.get('/markets', async (req, res) => {
  try {
    const { currency = 'usd', limit = 100, page = 1 } = req.query;
    const data = await fetchTopCryptos(parseInt(limit), currency, parseInt(page));
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
});

// Get specific crypto prices
router.get('/prices', async (req, res) => {
  try {
    const { ids, currency = 'usd' } = req.query;
    const idList = ids ? ids.split(',') : [];
    const data = await fetchCryptoPrices(idList, currency);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch prices' });
  }
});

// Get crypto detail
router.get('/:id', async (req, res) => {
  try {
    const data = await fetchCryptoDetail(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch coin details' });
  }
});

// Get price history
router.get('/:id/history', async (req, res) => {
  try {
    const { days = 7, currency = 'usd' } = req.query;
    const data = await fetchCryptoHistory(req.params.id, days, currency);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch price history' });
  }
});

module.exports = router;
