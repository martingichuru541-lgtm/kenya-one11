export type Currency = 'USD' | 'KES' | 'EUR' | 'GBP';

export const CURRENCY_RATES: Record<Currency, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: '$', rate: 1.0, label: 'USD ($)' },
  KES: { symbol: 'KSh ', rate: 130.0, label: 'KES (KSh)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.78, label: 'GBP (£)' }
};

export function formatCurrency(amountUSD: number, currency: Currency = 'USD'): string {
  const { symbol, rate } = CURRENCY_RATES[currency];
  const converted = amountUSD * rate;

  if (converted >= 1_000_000_000) {
    return `${symbol}${(converted / 1_000_000_000).toFixed(2)}B`;
  }
  if (converted >= 1_000_000) {
    return `${symbol}${(converted / 1_000_000).toFixed(1)}M`;
  }
  if (converted >= 1_000) {
    return `${symbol}${(converted / 1_000).toLocaleString('en-US', { maximumFractionDigits: 0 })}K`;
  }
  return `${symbol}${converted.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}
