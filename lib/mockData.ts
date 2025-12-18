export interface Venue {
  id: string;
  name: string;
}

export interface MenuItem {
  name: string;
}

export interface StatValue {
  value: number;
  trend: 'up' | 'down' | 'neutral';
  trendValue?: number;
  lastDate?: string;
  lastSpend?: number;
}

export interface CustomerStats {
  totalVisits: StatValue;
  averageSpend: StatValue;
  totalSpend: StatValue;
  cancellationRate: string;
  noShowRate: string;
  avgGroupSize: number;
  mostOrderedFood: MenuItem[];
  mostOrderedBeverages: MenuItem[];
}

export type TimeRange = '1m' | '1y' | 'all';

export const venues: Venue[] = [
  { id: 'venue-a', name: 'Venue A (Master)' },
  { id: 'venue-b', name: 'Venue B' },
  { id: 'venue-c', name: 'Venue C' },
];

export const mockData: Record<string, Record<TimeRange, CustomerStats>> = {
  'venue-a': {
    '1m': {
      totalVisits: { value: 36, trend: 'up', lastDate: '2 Sep 2024' },
      averageSpend: { value: 225.00, trend: 'up', lastSpend: 150.00 },
      totalSpend: { value: 5655.00, trend: 'down' },
      cancellationRate: '8%',
      noShowRate: 'N/A',
      avgGroupSize: 6,
      mostOrderedFood: [{ name: 'Pork Belly' }, { name: 'Beef Burger' }],
      mostOrderedBeverages: [{ name: 'Balvenie 12Y' }]
    },
    '1y': {
      totalVisits: { value: 340, trend: 'up', lastDate: '2 Sep 2024' },
      averageSpend: { value: 210.00, trend: 'neutral', lastSpend: 150.00 },
      totalSpend: { value: 71400.00, trend: 'up' },
      cancellationRate: '5%',
      noShowRate: '2%',
      avgGroupSize: 5,
      mostOrderedFood: [{ name: 'Steak Frites' }, { name: 'Garlic Bread' }],
      mostOrderedBeverages: [{ name: 'Garage Project Beer' }]
    },
    'all': {
      totalVisits: { value: 1250, trend: 'up', lastDate: '2 Sep 2024' },
      averageSpend: { value: 195.00, trend: 'up', lastSpend: 150.00 },
      totalSpend: { value: 243750.00, trend: 'up' },
      cancellationRate: '6%',
      noShowRate: '3%',
      avgGroupSize: 5,
      mostOrderedFood: [{ name: 'Pork Belly' }, { name: 'Beef Burger' }, { name: 'Steak Frites' }],
      mostOrderedBeverages: [{ name: 'Balvenie 12Y' }, { name: 'Garage Project Beer' }]
    }
  },
  'venue-b': {
    '1m': {
      totalVisits: { value: 12, trend: 'up', lastDate: '15 Aug 2024' },
      averageSpend: { value: 85.00, trend: 'down', lastSpend: 60.00 },
      totalSpend: { value: 1020.00, trend: 'neutral' },
      cancellationRate: '2%',
      noShowRate: '1%',
      avgGroupSize: 2,
      mostOrderedFood: [{ name: 'Caesar Salad' }],
      mostOrderedBeverages: [{ name: 'Coke Zero' }]
    },
    '1y': {
      totalVisits: { value: 140, trend: 'down', lastDate: '15 Aug 2024' },
      averageSpend: { value: 90.00, trend: 'neutral', lastSpend: 60.00 },
      totalSpend: { value: 12600.00, trend: 'down' },
      cancellationRate: '1%',
      noShowRate: '1%',
      avgGroupSize: 3,
      mostOrderedFood: [{ name: 'Fries' }],
      mostOrderedBeverages: [{ name: 'Coke Zero' }]
    },
    'all': {
      totalVisits: { value: 450, trend: 'up', lastDate: '15 Aug 2024' },
      averageSpend: { value: 88.00, trend: 'up', lastSpend: 60.00 },
      totalSpend: { value: 39600.00, trend: 'up' },
      cancellationRate: '2%',
      noShowRate: '1%',
      avgGroupSize: 3,
      mostOrderedFood: [{ name: 'Caesar Salad' }, { name: 'Fries' }],
      mostOrderedBeverages: [{ name: 'Coke Zero' }]
    }
  },
  'venue-c': {
    '1m': {
      totalVisits: { value: 5, trend: 'neutral', lastDate: '10 Jul 2024' },
      averageSpend: { value: 45.00, trend: 'up', lastSpend: 50.00 },
      totalSpend: { value: 225.00, trend: 'up' },
      cancellationRate: '0%',
      noShowRate: '0%',
      avgGroupSize: 4,
      mostOrderedFood: [{ name: 'Pizza' }],
      mostOrderedBeverages: [{ name: 'Lemonade' }]
    },
    '1y': {
      totalVisits: { value: 60, trend: 'up', lastDate: '10 Jul 2024' },
      averageSpend: { value: 48.00, trend: 'down', lastSpend: 50.00 },
      totalSpend: { value: 2880.00, trend: 'up' },
      cancellationRate: '0%',
      noShowRate: '1%',
      avgGroupSize: 4,
      mostOrderedFood: [{ name: 'Pizza' }],
      mostOrderedBeverages: [{ name: 'Lemonade' }]
    },
    'all': {
      totalVisits: { value: 180, trend: 'up', lastDate: '10 Jul 2024' },
      averageSpend: { value: 46.00, trend: 'up', lastSpend: 50.00 },
      totalSpend: { value: 8280.00, trend: 'up' },
      cancellationRate: '1%',
      noShowRate: '1%',
      avgGroupSize: 4,
      mostOrderedFood: [{ name: 'Pizza' }],
      mostOrderedBeverages: [{ name: 'Lemonade' }]
    }
  },
};

// Helper for aggregation
const addStats = (a: CustomerStats, b: CustomerStats): CustomerStats => {
  // Simplified logic: sum values, average rates/spends roughly
  return {
    totalVisits: { ...a.totalVisits, value: a.totalVisits.value + b.totalVisits.value },
    totalSpend: { ...a.totalSpend, value: a.totalSpend.value + b.totalSpend.value },
    // Averages are just approximated by taking 'a' for prototype simplicity or doing real weighted avg if we had counts
    averageSpend: { ...a.averageSpend, value: (a.averageSpend.value + b.averageSpend.value) / 2 },
    cancellationRate: a.cancellationRate, // placeholder
    noShowRate: a.noShowRate, // placeholder
    avgGroupSize: Math.round((a.avgGroupSize + b.avgGroupSize) / 2),
    mostOrderedFood: [...a.mostOrderedFood, ...b.mostOrderedFood].slice(0, 4), // basic merge
    mostOrderedBeverages: [...a.mostOrderedBeverages, ...b.mostOrderedBeverages].slice(0, 2)
  };
};

export const getVenueData = (venueId: string | 'all', timeRange: TimeRange): CustomerStats => {
  if (venueId === 'all') {
    // Aggregate on the fly
    const vA = mockData['venue-a'][timeRange];
    const vB = mockData['venue-b'][timeRange];
    const vC = mockData['venue-c'][timeRange];
    let agg = addStats(vA, vB);
    agg = addStats(agg, vC);
    return agg;
  }
  return mockData[venueId][timeRange];
};
