export const formatPrice = (price, currency = 'USD', decimals = null) => {
  if (price === null || price === undefined) return '—';
  const num = parseFloat(price);
  if (isNaN(num)) return '—';
  
  let d = decimals;
  if (d === null) {
    if (num >= 1000) d = 2;
    else if (num >= 1) d = 4;
    else if (num >= 0.01) d = 6;
    else d = 8;
  }
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  }).format(num);
};

export const formatNumber = (num, compact = false) => {
  if (num === null || num === undefined) return '—';
  const n = parseFloat(num);
  if (isNaN(n)) return '—';
  
  if (compact || Math.abs(n) >= 1e9) {
    return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 2 }).format(n);
  }
  return new Intl.NumberFormat('en-US').format(n);
};

export const formatMarketCap = (num) => {
  if (!num) return '—';
  const n = parseFloat(num);
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  return `$${n.toLocaleString()}`;
};

export const formatPercent = (num, showSign = true) => {
  if (num === null || num === undefined) return '—';
  const n = parseFloat(num);
  if (isNaN(n)) return '—';
  const sign = showSign && n > 0 ? '+' : '';
  return `${sign}${n.toFixed(2)}%`;
};

export const formatDate = (date, options = {}) => {
  if (!date) return '—';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
    ...options,
  }).format(new Date(date));
};

export const timeAgo = (date) => {
  const now = Date.now();
  const diff = now - new Date(date).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const getPriceClass = (change) => {
  if (!change) return 'price-neutral';
  return parseFloat(change) >= 0 ? 'price-up' : 'price-down';
};

export const getPriceBadgeClass = (change) => {
  return parseFloat(change) >= 0 ? 'badge-green' : 'badge-red';
};

export const truncate = (str, len = 20) => {
  if (!str) return '';
  return str.length > len ? `${str.slice(0, len)}...` : str;
};

export const generateAvatar = (name) => {
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '??';
  return initials;
};
