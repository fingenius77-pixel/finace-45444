import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';
import Card from './Card';
import { mockAccounts, mockInvestments, mockTransactions, netWorthData, spendingData } from '../services/mockData';
import type { Account, Investment, Transaction } from '../types';
import { View } from '../App';
import Icon from './Icon';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white/80 p-2 border border-gray-200 rounded-lg shadow-lg backdrop-blur-sm">
                <p className="label text-sm text-gray-600">{`${label}`}</p>
                <p className="intro font-semibold text-blue-600">{currencyFormatter.format(payload[0].value)}</p>
            </div>
        );
    }
    return null;
};

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];


const AccountCard: React.FC<{ account: Account }> = ({ account }) => (
    <div className="flex justify-between items-center p-3 bg-gray-50/80 rounded-xl">
        <div>
            <p className="font-semibold text-gray-800">{account.name}</p>
            <p className="text-sm text-gray-500">{account.type} •••• {account.last4}</p>
        </div>
        <p className={`font-mono text-lg ${account.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {currencyFormatter.format(account.balance)}
        </p>
    </div>
);

const InvestmentRow: React.FC<{ investment: Investment }> = ({ investment }) => (
    <div className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors">
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-full bg-gray-100`}>
                <Icon path="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" className="w-5 h-5 text-blue-500" />
            </div>
            <div>
                <p className="font-semibold text-gray-800">{investment.name}</p>
                <p className="text-sm text-gray-500">{investment.ticker}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="font-mono text-base text-gray-800">{currencyFormatter.format(investment.value)}</p>
            <p className={`text-sm font-mono ${investment.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {investment.change >= 0 ? '+' : ''}{currencyFormatter.format(investment.change)} ({investment.changePercent}%)
            </p>
        </div>
    </div>
);

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction }) => (
    <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0">
        <div>
            <p className="font-medium text-gray-800">{transaction.description}</p>
            <p className="text-sm text-gray-500">{transaction.date} - {transaction.category}</p>
        </div>
        <p className={`font-mono ${transaction.amount > 0 ? 'text-green-600' : 'text-gray-800'}`}>{currencyFormatter.format(transaction.amount)}</p>
    </div>
);


const Dashboard: React.FC<{ setActiveView: (view: View) => void; }> = ({ setActiveView }) => {
    const totalAssets = mockAccounts.filter(a => a.balance > 0).reduce((sum, a) => sum + a.balance, 0) + mockInvestments.reduce((sum, i) => sum + i.value, 0);
    const totalLiabilities = mockAccounts.filter(a => a.balance < 0).reduce((sum, a) => sum + a.balance, 0);
    const netWorth = totalAssets + totalLiabilities;
    
    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Overview</h1>
                <p className="text-gray-500 mt-1">Your financial command center.</p>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Net Worth Chart */}
                <Card className="lg:col-span-2 p-4 sm:p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-1">Net Worth</h2>
                    <p className="text-3xl font-bold text-blue-600 font-mono">{currencyFormatter.format(netWorth)}</p>
                    <div className="h-64 mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={netWorthData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                                <defs>
                                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.7}/>
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#0ea5e9', strokeWidth: 1, strokeDasharray: '3 3' }} />
                                <Area type="monotone" dataKey="value" stroke="#0ea5e9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorUv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Spending Summary */}
                <Card className="p-4 sm:p-6">
                     <h2 className="text-xl font-semibold text-gray-800 mb-2">Spending</h2>
                     <div className="h-64 w-full">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={spendingData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" labelLine={false}>
                                    {spendingData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                </Pie>
                                <Tooltip formatter={(value: number) => currencyFormatter.format(value)} />
                                <Legend iconSize={10} iconType="circle" wrapperStyle={{fontSize: "12px", color: "#4b5563"}}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                     <button onClick={() => setActiveView(View.Budget)} className="mt-4 w-full text-center bg-blue-100 text-blue-700 py-2.5 rounded-lg hover:bg-blue-200 transition-colors font-semibold">View Budget</button>
                </Card>

                {/* Accounts */}
                <Card className="lg:col-span-3 p-4 sm:p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Accounts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {mockAccounts.map(acc => <AccountCard key={acc.id} account={acc} />)}
                    </div>
                </Card>

                {/* Investments */}
                <Card className="lg:col-span-2 p-4 sm:p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">Investments</h2>
                        <button onClick={() => setActiveView(View.Investments)} className="text-sm font-semibold text-blue-600 hover:text-blue-500">View All</button>
                    </div>
                    <div className="space-y-2">
                        {mockInvestments.slice(0, 3).map(inv => <InvestmentRow key={inv.id} investment={inv} />)}
                    </div>
                </Card>

                {/* Recent Transactions */}
                 <Card className="lg:col-span-1 p-4 sm:p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h2>
                    <div className="space-y-2">
                        {mockTransactions.slice(0, 4).map(tx => <TransactionRow key={tx.id} transaction={tx} />)}
                    </div>
                </Card>
            </div>
        </div>
    );
}

export default Dashboard;
