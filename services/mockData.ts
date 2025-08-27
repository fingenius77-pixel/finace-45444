
import type { Account, Investment, Debt, Insurance, Transaction } from '../types';

export const mockAccounts: Account[] = [
  { id: 'acc1', name: 'Main Checking', type: 'Checking', balance: 12542.88, last4: '1234' },
  { id: 'acc2', name: 'High-Yield Savings', type: 'Savings', balance: 58231.45, last4: '5678' },
  { id: 'acc3', name: 'Travel Rewards Card', type: 'Credit Card', balance: -2341.92, last4: '9012' },
  { id: 'acc4', name: 'Cashback Card', type: 'Credit Card', balance: -856.11, last4: '3456' },
];

export const mockInvestments: Investment[] = [
  { id: 'inv1', name: 'NVIDIA Corp', ticker: 'NVDA', value: 24500.00, change: 150.25, changePercent: 1.23, type: 'Stock' },
  { id: 'inv2', name: 'Vanguard S&P 500 ETF', ticker: 'VOO', value: 45200.50, change: -50.75, changePercent: -0.11, type: 'ETF' },
  { id: 'inv3', name: 'Bitcoin', ticker: 'BTC', value: 18340.20, change: 850.40, changePercent: 4.86, type: 'Crypto' },
  { id: 'inv4', name: 'Apple Inc.', ticker: 'AAPL', value: 31200.75, change: 210.10, changePercent: 0.68, type: 'Stock' },
  { id: 'inv5', name: 'Ethereum', ticker: 'ETH', value: 9870.00, change: 450.00, changePercent: 4.78, type: 'Crypto' },
];

export const mockDebts: Debt[] = [
  { id: 'debt1', name: 'Student Loan', type: 'Loan', balance: 18500.00, apr: 5.8, minPayment: 250 },
  { id: 'debt2', name: 'Auto Loan', type: 'Loan', balance: 12000.00, apr: 3.9, minPayment: 350 },
  { id: 'debt3', name: 'Travel Rewards Card', type: 'Credit Card', balance: 2341.92, apr: 22.9, minPayment: 100 },
];

export const mockInsurances: Insurance[] = [
  { id: 'ins1', provider: 'State Farm', type: 'Auto', monthlyPremium: 150, coverage: 'Full Coverage - $500 Deductible' },
  { id: 'ins2', provider: 'Blue Cross', type: 'Health', monthlyPremium: 450, coverage: 'PPO Gold Plan' },
  { id: 'ins3', provider: 'Lemonade', type: 'Home', monthlyPremium: 80, coverage: 'Standard HO-3 Policy' },
];

export const mockTransactions: Transaction[] = [
    { id: 'txn1', date: '2024-07-28', description: 'Grocery Store', amount: -124.50, category: 'Food & Dining' },
    { id: 'txn2', date: '2024-07-28', description: 'Gas Station', amount: -55.20, category: 'Transportation' },
    { id: 'txn3', date: '2024-07-27', description: 'Netflix', amount: -15.99, category: 'Bills & Utilities' },
    { id: 'txn4', date: '2024-07-26', description: 'Direct Deposit - Employer', amount: 2500.00, category: 'Income' },
    { id: 'txn5', date: '2024-07-25', description: 'Restaurant', amount: -88.75, category: 'Food & Dining' },
    { id: 'txn6', date: '2024-07-24', description: 'Amazon.com', amount: -210.45, category: 'Shopping' },
];

export const netWorthData = [
    { name: 'Jan', value: 85000 },
    { name: 'Feb', value: 88000 },
    { name: 'Mar', value: 95000 },
    { name: 'Apr', value: 93000 },
    { name: 'May', value: 102000 },
    { name: 'Jun', value: 110000 },
    { name: 'Jul', value: 119857 },
];

export const spendingData = [
  { name: 'Food & Dining', value: 850 },
  { name: 'Shopping', value: 650 },
  { name: 'Transportation', value: 300 },
  { name: 'Bills & Utilities', value: 450 },
  { name: 'Entertainment', value: 250 },
];
