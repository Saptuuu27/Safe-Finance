export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number; // Negative for expense, positive for income
  date: string; // ISO string or human readable like "Today, 10:30 AM", "Yesterday", "Oct 24, 2023"
  categoryIcon: string;
  rawDate: Date;
}

export type NavTab = 'dashboard' | 'add' | 'history' | 'settings';

export interface CategoryOption {
  id: string;
  name: string;
  icon: string;
  description?: string;
}
