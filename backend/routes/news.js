// routes/news.js
const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', async (req, res) => {
  try {
    const { q = 'cryptocurrency bitcoin ethereum', limit = 20 } = req.query;
    // Use a free news API or fall back to mock
    if (process.env.FINNHUB_API_KEY) {
      const response = await axios.get(`https://finnhub.io/api/v1/news?category=crypto&token=${process.env.FINNHUB_API_KEY}`);
      return res.json(response.data.slice(0, parseInt(limit)));
    }
    // Mock news data
    const mockNews = Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      headline: ['Bitcoin Surges Past $70K Amid ETF Optimism', 'Ethereum Upgrade Boosts Network Performance', 'Solana DeFi Ecosystem Reaches New ATH', 'Crypto Market Cap Breaks $3 Trillion', 'SEC Approves New Crypto ETFs'][i % 5],
      summary: 'The cryptocurrency market continues to show strong momentum as institutional investors pour capital into digital assets.',
      source: ['CoinDesk', 'CryptoNews', 'Bloomberg Crypto', 'Reuters', 'The Block'][i % 5],
      url: '#',
      image: `https://picsum.photos/seed/${i + 100}/600/400`,
      datetime: Date.now() / 1000 - i * 3600,
      category: 'crypto',
    }));
    res.json(mockNews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

module.exports = router;
