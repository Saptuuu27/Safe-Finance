import { Transaction, CategoryOption } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Grocery Store',
    category: 'Food & Dining',
    amount: -84.20,
    date: 'Today, 10:30 AM',
    categoryIcon: 'shopping_cart',
    rawDate: new Date(2023, 9, 24, 10, 30)
  },
  {
    id: 'tx-2',
    title: 'Pension Deposit',
    category: 'Income',
    amount: 1200.00,
    date: 'Yesterday',
    categoryIcon: 'arrow_downward',
    rawDate: new Date(2023, 9, 23, 9, 0)
  },
  {
    id: 'tx-3',
    title: 'Electric Bill',
    category: 'Bills & Utilities',
    amount: -112.50,
    date: 'Oct 12, 2023',
    categoryIcon: 'electric_bolt',
    rawDate: new Date(2023, 9, 12, 14, 15)
  },
  {
    id: 'tx-4',
    title: 'Pharmacy',
    category: 'Health',
    amount: -35.00,
    date: 'Oct 10, 2023',
    categoryIcon: 'local_hospital',
    rawDate: new Date(2023, 9, 10, 11, 20)
  },
  {
    id: 'tx-5',
    title: 'Dinner Out',
    category: 'Food & Dining',
    amount: -48.30,
    date: 'Oct 08, 2023',
    categoryIcon: 'restaurant',
    rawDate: new Date(2023, 9, 8, 19, 45)
  },
  {
    id: 'tx-6',
    title: 'Gas Station',
    category: 'Auto & Transport',
    amount: -45.00,
    date: 'Oct 05, 2023',
    categoryIcon: 'directions_car',
    rawDate: new Date(2023, 9, 5, 16, 10)
  },
  {
    id: 'tx-7',
    title: 'Water Utility',
    category: 'Bills & Utilities',
    amount: -62.40,
    date: 'Oct 02, 2023',
    categoryIcon: 'water_drop',
    rawDate: new Date(2023, 9, 2, 8, 30)
  }
];

export const CATEGORY_OPTIONS: CategoryOption[] = [
  { id: 'food', name: 'Food', icon: 'restaurant', description: 'Groceries, Dining & Cafes' },
  { id: 'health', name: 'Health', icon: 'local_hospital', description: 'Pharmacy, Doctors & Wellness' },
  { id: 'home', name: 'Home', icon: 'home', description: 'Rent, Repairs & Supplies' },
  { id: 'bills', name: 'Bills', icon: 'electric_bolt', description: 'Electricity, Water & Internet' },
  { id: 'transport', name: 'Transport', icon: 'directions_car', description: 'Fuel, Transit & Parking' },
  { id: 'income', name: 'Income', icon: 'arrow_downward', description: 'Pension, Salary & Deposits' },
];

export const AVATAR_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQPqwMBI_oMSOwEx7L1lCx8BQLN6-xOwpL0XtbULr928xjCwa30QWOC61xyrJVlFf4U5hKNGNvyhPLkgE5R3zZ_pVxvloDTpo5g_hsiTZClDCaCkLWdjtyorIfcg7mpaQHCDYHrnSZEkfUY05bvH_ctvsz5x9fDhpbnmG0Stt9v63D7BPKAthLCnHJ__ALqFdf-hVAQJQJBXwZ-pv4KJzxPyxUiEx8lOgFCvzKTU1pg9slsAO2unJ6';
