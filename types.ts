
export interface Account {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Credit Card';
  balance: number;
  last4: string;
}

export interface Investment {
  id: string;
  name: string;
  ticker: string;
  value: number;
  change: number;
  changePercent: number;
  type: 'Stock' | 'ETF' | 'Crypto';
}

export interface Debt {
  id: string;
  name: string;
  type: 'Loan' | 'Mortgage' | 'Credit Card';
  balance: number;
  apr: number;
  minPayment: number;
}

export interface Insurance {
  id: string;
  provider: string;
  type: 'Health' | 'Auto' | 'Home';
  monthlyPremium: number;
  coverage: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
}
