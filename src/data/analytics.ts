export interface DashboardMetrics {
  totalProperties: number;
  activeListings: number;
  newLeadsCount: number;
  upcomingVisitsCount: number;
  conversionRate: string;
  totalPipelineValue: string;
  averageDaysOnMarket: number;
  clientSatisfactionScore: string;
}

export const dashboardMetricsData: DashboardMetrics = {
  totalProperties: 48,
  activeListings: 32,
  newLeadsCount: 14,
  upcomingVisitsCount: 9,
  conversionRate: '24.8%',
  totalPipelineValue: '₹142.5 Cr',
  averageDaysOnMarket: 41,
  clientSatisfactionScore: '98.2%'
};

export const monthlyPerformanceData = [
  { month: 'Mar', views: 18400, enquiries: 142, visits: 38, closures: 4 },
  { month: 'Apr', views: 22100, enquiries: 168, visits: 45, closures: 5 },
  { month: 'May', views: 25600, enquiries: 195, visits: 52, closures: 6 },
  { month: 'Jun', views: 24200, enquiries: 180, visits: 49, closures: 5 },
  { month: 'Jul', views: 29800, enquiries: 224, visits: 64, closures: 8 },
  { month: 'Aug', views: 34100, enquiries: 260, visits: 78, closures: 9 }
];

export const cityDistributionData = [
  { city: 'Mumbai', count: 16, percentage: 33, value: '₹68 Cr' },
  { city: 'Pune', count: 12, percentage: 25, value: '₹34 Cr' },
  { city: 'Goa', count: 8, percentage: 17, value: '₹28 Cr' },
  { city: 'Bengaluru', count: 7, percentage: 15, value: '₹18 Cr' },
  { city: 'Alibaug / Lonavala', count: 5, percentage: 10, value: '₹22 Cr' }
];

export const propertyTypeBreakdown = [
  { type: 'Private Residence', percentage: 35, color: '#2C4334' },
  { type: 'Luxury Penthouse', percentage: 28, color: '#9C7E5A' },
  { type: 'Heritage Villa', percentage: 18, color: '#4B4D54' },
  { type: 'Waterfront Estate', percentage: 12, color: '#16221A' },
  { type: 'Architectural Studio', percentage: 7, color: '#71737D' }
];
