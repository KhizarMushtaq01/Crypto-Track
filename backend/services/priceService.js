const axios = require('axios');
const WebSocket = require('ws');

// Cache for price data
const priceCache = new Map();
const CACHE_TTL = 30 * 1000; // 30 seconds

// Connected WebSocket clients
const clients = new Set();

const initWebSocket = (wss) => {
  wss.on('connection', (ws, req) => {
    console.log('📡 New WebSocket client connected');
    clients.add(ws);

    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data);
        if (msg.type === 'subscribe') {
          ws.subscriptions = ws.subscriptions || new Set();
          if (Array.isArray(msg.symbols)) {
            msg.symbols.forEach(s => ws.subscriptions.add(s.toUpperCase()));
          }
        }
        if (msg.type === 'unsubscribe') {
          ws.subscriptions?.delete(msg.symbol?.toUpperCase());
        }
        if (msg.type === 'ping') {
          ws.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
        }
      } catch (_) {}
    });

    ws.on('close', () => {
      clients.delete(ws);
      console.log('📡 WebSocket client disconnected');
    });

    ws.on('error', () => clients.delete(ws));

    // Send initial connection confirmation
    ws.send(JSON.stringify({ type: 'connected', timestamp: Date.now() }));
  });

  // Broadcast price updates every 30 seconds
  setInterval(async () => {
    if (clients.size === 0) return;
    try {
      const prices = await fetchCryptoPrices(['bitcoin', 'ethereum', 'binancecoin', 'cardano', 'solana', 'ripple', 'dogecoin', 'polkadot', 'avalanche-2', 'chainlink', 'matic-network', 'uniswap', 'stellar', 'vechain', 'theta-token']);
      broadcastToClients({ type: 'price_update', data: prices, timestamp: Date.now() });
    } catch (err) {
      console.error('Price broadcast error:', err.message);
    }
  }, 30000);
};

const broadcastToClients = (data) => {
  const message = JSON.stringify(data);
  clients.forEach(ws => {
    if (ws.readyState === WebSocket.OPEN) {
      try { ws.send(message); } catch (_) {}
    }
  });
};

const fetchCryptoPrices = async (ids = [], currency = 'usd') => {
  const cacheKey = `crypto_${ids.join(',')}_${currency}`;
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    const idsParam = ids.length ? ids.join(',') : 'bitcoin,ethereum,binancecoin,cardano,solana,ripple,dogecoin,polkadot';
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
      params: {
        vs_currency: currency,
        ids: idsParam,
        order: 'market_cap_desc',
        per_page: 100,
        page: 1,
        sparkline: true,
        price_change_percentage: '1h,24h,7d',
      },
      headers: process.env.COINGECKO_API_KEY ? { 'x-cg-demo-api-key': process.env.COINGECKO_API_KEY } : {},
      timeout: 10000,
    });

    const data = response.data;
    priceCache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (err) {
    console.error('CoinGecko API error:', err.message);
    // Return mock data if API fails
    return getMockCryptoData();
  }
};

const fetchTopCryptos = async (limit = 100, currency = 'usd', page = 1) => {
  const cacheKey = `top_crypto_${limit}_${currency}_${page}`;
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
      params: {
        vs_currency: currency,
        order: 'market_cap_desc',
        per_page: limit,
        page,
        sparkline: true,
        price_change_percentage: '1h,24h,7d',
      },
      timeout: 10000,
    });
    const data = response.data;
    priceCache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  } catch (err) {
    return getMockCryptoData(limit);
  }
};

const fetchCryptoDetail = async (id) => {
  const cacheKey = `crypto_detail_${id}`;
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < 60000) return cached.data;

  try {
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}`, {
      params: { localization: false, tickers: true, market_data: true, community_data: true, developer_data: false, sparkline: true },
      timeout: 10000,
    });
    priceCache.set(cacheKey, { data: response.data, timestamp: Date.now() });
    return response.data;
  } catch (err) {
    throw new Error('Failed to fetch crypto details');
  }
};

const fetchCryptoHistory = async (id, days = 7, currency = 'usd') => {
  const cacheKey = `history_${id}_${days}_${currency}`;
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < 5 * 60000) return cached.data;

  try {
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart`, {
      params: { vs_currency: currency, days, interval: days > 30 ? 'daily' : 'hourly' },
      timeout: 10000,
    });
    priceCache.set(cacheKey, { data: response.data, timestamp: Date.now() });
    return response.data;
  } catch (err) {
    throw new Error('Failed to fetch price history');
  }
};

const fetchGlobalData = async () => {
  const cacheKey = 'global_data';
  const cached = priceCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < 60000) return cached.data;

  try {
    const response = await axios.get('https://api.coingecko.com/api/v3/global', { timeout: 10000 });
    priceCache.set(cacheKey, { data: response.data, timestamp: Date.now() });
    return response.data;
  } catch (err) {
    return { data: { total_market_cap: { usd: 2.5e12 }, total_volume: { usd: 1e11 }, market_cap_change_percentage_24h_usd: 2.5, active_cryptocurrencies: 25000, markets: 750, bitcoin_dominance_percentage: 52 } };
  }
};

const fetchTrendingCryptos = async () => {
  try {
    const response = await axios.get('https://api.coingecko.com/api/v3/search/trending', { timeout: 10000 });
    return response.data;
  } catch (err) {
    return { coins: [] };
  }
};

// Mock data fallback
const getMockCryptoData = (limit = 15) => {
  const coins = [
    { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png', current_price: 67234.50, market_cap: 1320000000000, market_cap_rank: 1, total_volume: 28000000000, price_change_percentage_24h: 2.34, price_change_percentage_7d_in_currency: 5.67, high_24h: 68000, low_24h: 65500, circulating_supply: 19600000, sparkline_in_7d: { price: Array.from({length: 168}, (_, i) => 65000 + Math.sin(i/10) * 2000 + Math.random() * 1000) } },
    { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png', current_price: 3456.78, market_cap: 415000000000, market_cap_rank: 2, total_volume: 15000000000, price_change_percentage_24h: 1.89, price_change_percentage_7d_in_currency: 3.21, high_24h: 3500, low_24h: 3350, circulating_supply: 120000000, sparkline_in_7d: { price: Array.from({length: 168}, (_, i) => 3300 + Math.sin(i/12) * 150 + Math.random() * 100) } },
    { id: 'binancecoin', symbol: 'bnb', name: 'BNB', image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png', current_price: 425.30, market_cap: 65000000000, market_cap_rank: 3, total_volume: 2000000000, price_change_percentage_24h: -0.54, high_24h: 430, low_24h: 418, sparkline_in_7d: { price: Array.from({length: 168}, (_, i) => 410 + Math.random() * 30) } },
    { id: 'solana', symbol: 'sol', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png', current_price: 178.45, market_cap: 78000000000, market_cap_rank: 4, total_volume: 4500000000, price_change_percentage_24h: 4.12, high_24h: 182, low_24h: 168, sparkline_in_7d: { price: Array.from({length: 168}, (_, i) => 165 + Math.sin(i/8) * 15 + Math.random() * 10) } },
    { id: 'ripple', symbol: 'xrp', name: 'XRP', image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png', current_price: 0.6234, market_cap: 34000000000, market_cap_rank: 5, total_volume: 1500000000, price_change_percentage_24h: -1.23, high_24h: 0.64, low_24h: 0.60, sparkline_in_7d: { price: Array.from({length: 168}, () => 0.58 + Math.random() * 0.08) } },
    { id: 'cardano', symbol: 'ada', name: 'Cardano', image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png', current_price: 0.4523, market_cap: 16000000000, market_cap_rank: 8, total_volume: 400000000, price_change_percentage_24h: 0.78, sparkline_in_7d: { price: Array.from({length: 168}, () => 0.42 + Math.random() * 0.05) } },
    { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', image: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png', current_price: 0.1234, market_cap: 17500000000, market_cap_rank: 9, total_volume: 800000000, price_change_percentage_24h: 3.45, sparkline_in_7d: { price: Array.from({length: 168}, () => 0.11 + Math.random() * 0.03) } },
    { id: 'avalanche-2', symbol: 'avax', name: 'Avalanche', image: 'https://assets.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png', current_price: 38.45, market_cap: 15700000000, market_cap_rank: 11, total_volume: 700000000, price_change_percentage_24h: 2.11, sparkline_in_7d: { price: Array.from({length: 168}, () => 35 + Math.random() * 8) } },
  ];
  return coins.slice(0, limit);
};

module.exports = { initWebSocket, fetchCryptoPrices, fetchTopCryptos, fetchCryptoDetail, fetchCryptoHistory, fetchGlobalData, fetchTrendingCryptos, broadcastToClients };
