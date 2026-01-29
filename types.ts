export interface Combo {
  id: string;
  title: string;
  type: 'HOTMAIL' | 'OUTLOOK' | 'MIXED';
  count: number;
  uploader: string;
  date: string;
  validityRate: number; // Percentage
  isVerified: boolean;
  downloads: number;
  content?: string; // Content for detail view
}

export interface StatMetric {
  label: string;
  value: number;
  suffix?: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  ip: string;
  timestamp: string;
  status: 'SUCCESS' | 'WARNING' | 'ERROR';
}

export enum ViewState {
  HOME = 'HOME',
  COMBOS = 'COMBOS',
  DETAIL = 'DETAIL',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
}
