export interface QueryItem {
  id: string;
  text: string;
  category: Category;
  platform: Platform; // Added Platform
  timestamp: number;
  volume: number; // Simulated current active searchers
  trend: 'up' | 'down' | 'stable';
  region: string;
}

export type Category = 'Tech' | 'News' | 'Health' | 'Entertainment' | 'Sports' | 'Study' | 'Crypto';

export type Platform = 'Google' | 'YouTube' | 'Facebook' | 'Instagram' | 'Twitter' | 'TikTok' | 'AI Tools' | 'Reddit';

export enum TimeFrame {
  Live = 'Live',
  OneMin = '1 Min',
  FiveMin = '5 Min',
  OneHour = '1 Hour',
  TwentyFourHour = '24 Hour'
}

export type RegionalTimeFrame = 'Today' | 'Tomorrow' | 'Yesterday' | 'Weekend' | 'Month';

export interface TrendStats {
  totalQueries: number;
  activeUsers: number;
  topCategory: Category;
}

export interface ChartDataPoint {
  name: string; // Time label
  value: number; // Volume
}