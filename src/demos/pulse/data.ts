export type RangeKey = '7d' | '30d' | '90d';
export type OrderStatus = 'Delivered' | 'In transit' | 'Delayed' | 'Processing';

export type DailyPoint = {
  date: string;
  revenue: number;
  orders: number;
  sessions: number;
  onTimeRate: number;
};

export type Order = {
  id: string;
  customer: string;
  city: string;
  status: OrderStatus;
  amount: number;
  date: string;
};

export type CategorySlice = {
  name: string;
  share: number;
  color: string;
  volume: number;
  percentOfMax: number;
};

export type RangeSummary = {
  range: RangeKey;
  days: number;
  points: DailyPoint[];
  revenue: number;
  orderCount: number;
  avgOrderValue: number;
  onTimeRate: number;
  categories: CategorySlice[];
  orders: Order[];
  peakPoint: DailyPoint;
};

export const END_DATE = '2026-12-22';

export const RANGES: { key: RangeKey; label: string; days: number }[] = [
  { key: '7d', label: '7d', days: 7 },
  { key: '30d', label: '30d', days: 30 },
  { key: '90d', label: '90d', days: 90 },
];

export const CATEGORY_SHARES: { name: string; share: number; color: string }[] = [
  { name: 'Same-day', share: 0.31, color: '#22D3EE' },
  { name: 'Standard', share: 0.34, color: '#60A5FA' },
  { name: 'Freight', share: 0.17, color: '#818CF8' },
  { name: 'Cold chain', share: 0.12, color: '#FBBF24' },
  { name: 'Bulk', share: 0.06, color: '#34D399' },
];

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function isoDateDaysBefore(days: number): string {
  return new Date(Date.UTC(2026, 11, 22 - days)).toISOString().slice(0, 10);
}

function buildDailyPoints(): DailyPoint[] {
  const rand = mulberry32(20261223);
  // Sun, Mon, Tue, Wed, Thu, Fri, Sat demand weights.
  const dayWeights = [0.82, 1.02, 1.05, 1.08, 1.06, 1.12, 0.92];
  const points: DailyPoint[] = [];

  for (let i = 0; i < 90; i += 1) {
    const date = new Date(Date.UTC(2026, 11, 22 - (89 - i)));
    const dow = date.getUTCDay();
    const growth = 1 + i * 0.0035;
    const noise = 0.9 + rand() * 0.2;
    const revenue = Math.round(9400 * growth * dayWeights[dow] * noise);
    const orders = Math.round(revenue / (118 + rand() * 34));
    const sessions = Math.round(orders * (24 + rand() * 8));
    const rawRate = 91 + rand() * 6 - (dow === 1 ? 1.2 : 0) + i * 0.012;
    const onTimeRate = Math.min(99.2, Math.max(86, Math.round(rawRate * 10) / 10));

    points.push({
      date: date.toISOString().slice(0, 10),
      revenue,
      orders,
      sessions,
      onTimeRate,
    });
  }

  return points;
}

export const DAILY: DailyPoint[] = buildDailyPoints();

type OrderSeed = Omit<Order, 'date'> & { daysAgo: number };

const ORDER_SEEDS: OrderSeed[] = [
  { id: 'PL-2041', customer: 'Harbor & Pine', city: 'Portland, OR', status: 'Delivered', amount: 1284.5, daysAgo: 0 },
  { id: 'PL-2040', customer: 'Dunes Coffee Co.', city: 'Austin, TX', status: 'In transit', amount: 642.0, daysAgo: 0 },
  { id: 'PL-2039', customer: 'Northline Books', city: 'Seattle, WA', status: 'Processing', amount: 318.75, daysAgo: 1 },
  { id: 'PL-2038', customer: 'Vela Studio', city: 'Chicago, IL', status: 'Delivered', amount: 2110.0, daysAgo: 2 },
  { id: 'PL-2037', customer: 'Cinder Goods', city: 'Denver, CO', status: 'Delayed', amount: 486.2, daysAgo: 3 },
  { id: 'PL-2036', customer: 'Moss & Main', city: 'Nashville, TN', status: 'Delivered', amount: 924.4, daysAgo: 4 },
  { id: 'PL-2035', customer: 'Orchard Supply', city: 'Sacramento, CA', status: 'In transit', amount: 1580.0, daysAgo: 6 },
  { id: 'PL-2034', customer: 'Lantern Labs', city: 'Boston, MA', status: 'Delivered', amount: 742.8, daysAgo: 8 },
  { id: 'PL-2033', customer: 'Juniper Market', city: 'Minneapolis, MN', status: 'Delayed', amount: 396.6, daysAgo: 10 },
  { id: 'PL-2032', customer: 'Fielding & Co.', city: 'Atlanta, GA', status: 'Processing', amount: 864.0, daysAgo: 12 },
  { id: 'PL-2031', customer: 'Copper Table', city: 'Phoenix, AZ', status: 'Delivered', amount: 1342.25, daysAgo: 14 },
  { id: 'PL-2030', customer: 'Bluebird Florist', city: 'Tampa, FL', status: 'In transit', amount: 275.4, daysAgo: 17 },
  { id: 'PL-2029', customer: 'Ridgeway Outfitters', city: 'Salt Lake City, UT', status: 'Delivered', amount: 1890.0, daysAgo: 21 },
  { id: 'PL-2028', customer: 'Paper Kite', city: 'Brooklyn, NY', status: 'Delayed', amount: 512.0, daysAgo: 25 },
  { id: 'PL-2027', customer: 'Ember Kitchen', city: 'Detroit, MI', status: 'Delivered', amount: 689.9, daysAgo: 28 },
  { id: 'PL-2026', customer: 'Tidewater Surf', city: 'San Diego, CA', status: 'In transit', amount: 1120.5, daysAgo: 34 },
  { id: 'PL-2025', customer: 'Grove Pharmacy', city: 'Columbus, OH', status: 'Delivered', amount: 432.1, daysAgo: 39 },
  { id: 'PL-2024', customer: 'Summit Cycle', city: 'Boulder, CO', status: 'Delayed', amount: 958.3, daysAgo: 43 },
  { id: 'PL-2023', customer: 'Maple Hardware', city: 'Pittsburgh, PA', status: 'Delivered', amount: 1205.75, daysAgo: 48 },
  { id: 'PL-2022', customer: 'Halo Bakery', city: 'Kansas City, MO', status: 'Processing', amount: 356.0, daysAgo: 52 },
  { id: 'PL-2021', customer: 'Wren & Willow', city: 'Charleston, SC', status: 'Delivered', amount: 804.2, daysAgo: 57 },
  { id: 'PL-2020', customer: 'Verdant Plants', city: 'Richmond, VA', status: 'In transit', amount: 498.6, daysAgo: 66 },
  { id: 'PL-2019', customer: 'Kestrel Coffee', city: 'Milwaukee, WI', status: 'Delivered', amount: 1520.0, daysAgo: 73 },
  { id: 'PL-2018', customer: 'Bay Window Co.', city: 'Oakland, CA', status: 'Delayed', amount: 670.45, daysAgo: 82 },
];

export const ORDERS: Order[] = ORDER_SEEDS.map(({ daysAgo, ...order }) => ({
  ...order,
  date: isoDateDaysBefore(daysAgo),
}));

function daysSince(date: string): number {
  const [year, month, day] = date.split('-').map(Number);
  const end = Date.UTC(2026, 11, 22);
  const start = Date.UTC(year, month - 1, day);
  return Math.round((end - start) / 86400000);
}

export function getRangeSummary(range: RangeKey): RangeSummary {
  const rangeMeta = RANGES.find((item) => item.key === range) ?? RANGES[1];
  const points = DAILY.slice(-rangeMeta.days);
  const revenue = points.reduce((total, point) => total + point.revenue, 0);
  const orderCount = points.reduce((total, point) => total + point.orders, 0);
  const avgOrderValue = orderCount === 0 ? 0 : revenue / orderCount;
  const weightedOnTime = points.reduce((total, point) => total + point.onTimeRate * point.orders, 0);
  const onTimeRate = orderCount === 0 ? 0 : weightedOnTime / orderCount;

  const rawCategories = CATEGORY_SHARES.map((category) => ({
    ...category,
    volume: Math.round(orderCount * category.share),
    percentOfMax: 0,
  }));
  const maxVolume = Math.max(...rawCategories.map((category) => category.volume), 1);
  const categories = rawCategories.map((category) => ({
    ...category,
    percentOfMax: Math.round((category.volume / maxVolume) * 100),
  }));

  const orders = ORDERS.filter((order) => daysSince(order.date) < rangeMeta.days);
  const peakPoint = points.reduce((best, point) => (point.revenue > best.revenue ? point : best), points[0]);

  return {
    range,
    days: rangeMeta.days,
    points,
    revenue,
    orderCount,
    avgOrderValue,
    onTimeRate,
    categories,
    orders,
    peakPoint,
  };
}

export function formatCurrency(value: number, decimals = 0): string {
  return `$${value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}

export function formatShortDate(iso: string): string {
  const [, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}`;
}

export function formatLongDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}
