const express = require('express');
const router = express.Router();
const axios = require('axios');

const stockCache = new Map();

const getMockStocks = (limit = 20) => {
  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.30, change: 2.45, changePercent: 1.31, volume: 52000000, marketCap: 2950000000000, sector: 'Technology', logo: 'https://logo.clearbit.com/apple.com' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.20, change: 5.80, changePercent: 1.42, volume: 20000000, marketCap: 3080000000000, sector: 'Technology', logo: 'https://logo.clearbit.com/microsoft.com' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 175.60, change: -1.20, changePercent: -0.68, volume: 18000000, marketCap: 2180000000000, sector: 'Communication', logo: 'https://logo.clearbit.com/google.com' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 198.40, change: 3.15, changePercent: 1.61, volume: 35000000, marketCap: 2080000000000, sector: 'Consumer Discretionary', logo: 'https://logo.clearbit.com/amazon.com' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.40, change: 22.30, changePercent: 2.62, volume: 42000000, marketCap: 2150000000000, sector: 'Technology', logo: 'https://logo.clearbit.com/nvidia.com' },
    { symbol: 'META', name: 'Meta Platforms', price: 520.80, change: 8.60, changePercent: 1.68, volume: 12000000, marketCap: 1320000000000, sector: 'Communication', logo: 'https://logo.clearbit.com/meta.com' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.50, change: -4.30, changePercent: -1.70, volume: 85000000, marketCap: 790000000000, sector: 'Consumer Discretionary', logo: 'https://logo.clearbit.com/tesla.com' },
    { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 415.20, change: 1.80, changePercent: 0.44, volume: 3000000, marketCap: 890000000000, sector: 'Financials', logo: 'https://logo.clearbit.com/berkshirehathaway.com' },
    { symbol: 'JPM', name: 'JPMorgan Chase', price: 207.40, change: 2.10, changePercent: 1.02, volume: 8500000, marketCap: 595000000000, sector: 'Financials', logo: 'https://logo.clearbit.com/jpmorganchase.com' },
    { symbol: 'V', name: 'Visa Inc.', price: 280.60, change: 1.40, changePercent: 0.50, volume: 6200000, marketCap: 573000000000, sector: 'Financials', logo: 'https://logo.clearbit.com/visa.com' },
    { symbol: 'JNJ', name: 'Johnson & Johnson', price: 152.30, change: -0.80, changePercent: -0.52, volume: 7800000, marketCap: 366000000000, sector: 'Healthcare', logo: 'https://logo.clearbit.com/jnj.com' },
    { symbol: 'WMT', name: 'Walmart Inc.', price: 68.90, change: 0.45, changePercent: 0.66, volume: 9500000, marketCap: 556000000000, sector: 'Consumer Staples', logo: 'https://logo.clearbit.com/walmart.com' },
    { symbol: 'UNH', name: 'UnitedHealth Group', price: 525.40, change: 7.20, changePercent: 1.39, volume: 2800000, marketCap: 485000000000, sector: 'Healthcare', logo: 'https://logo.clearbit.com/unitedhealthgroup.com' },
    { symbol: 'XOM', name: 'Exxon Mobil Corp.', price: 118.20, change: -0.95, changePercent: -0.80, volume: 14000000, marketCap: 472000000000, sector: 'Energy', logo: 'https://logo.clearbit.com/exxonmobil.com' },
    { symbol: 'PG', name: 'Procter & Gamble', price: 165.80, change: 0.90, changePercent: 0.55, volume: 5500000, marketCap: 390000000000, sector: 'Consumer Staples', logo: 'https://logo.clearbit.com/pg.com' },
  ];

  return stocks.slice(0, limit).map(s => ({
    ...s,
    high52w: s.price * 1.35,
    low52w: s.price * 0.72,
    pe: (15 + Math.random() * 25).toFixed(2),
    dividend: (Math.random() * 3).toFixed(2),
    sparkline: Array.from({ length: 30 }, (_, i) => s.price * (0.95 + Math.sin(i / 5) * 0.03 + Math.random() * 0.02)),
  }));
};

router.get('/markets', async (req, res) => {
  try {
    const { limit = 20, sector } = req.query;
    let stocks = getMockStocks(parseInt(limit));
    if (sector) stocks = stocks.filter(s => s.sector === sector);
    res.json(stocks);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch stocks' }); }
});

router.get('/quote/:symbol', async (req, res) => {
  try {
    const all = getMockStocks(20);
    const stock = all.find(s => s.symbol === req.params.symbol.toUpperCase());
    if (!stock) return res.status(404).json({ error: 'Stock not found' });
    res.json(stock);
  } catch (err) { res.status(500).json({ error: 'Failed to fetch quote' }); }
});

router.get('/sectors', (req, res) => {
  const sectors = ['Technology', 'Healthcare', 'Financials', 'Consumer Discretionary', 'Consumer Staples', 'Communication', 'Energy', 'Industrials', 'Materials', 'Utilities', 'Real Estate'];
  res.json(sectors);
});

module.exports = router;
