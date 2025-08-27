import React, { useState, useEffect } from 'react';
import Card from './Card';
import Icon from './Icon';
import { getInvestmentInsights } from '../services/geminiService';
import { mockInvestments } from '../services/mockData';
import type { Investment } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const InvestmentRow: React.FC<{ investment: Investment }> = ({ investment }) => (
    <Card className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${investment.type === 'Stock' ? 'bg-blue-100' : investment.type === 'ETF' ? 'bg-green-100' : 'bg-yellow-100'}`}>
                <Icon path="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" 
                      className={`w-6 h-6 ${investment.type === 'Stock' ? 'text-blue-600' : investment.type === 'ETF' ? 'text-green-600' : 'text-yellow-500'}`} />
            </div>
            <div>
                <p className="text-lg font-semibold text-gray-800">{investment.name}</p>
                <p className="text-sm text-gray-500">{investment.ticker}</p>
            </div>
        </div>
        <div className="text-right">
            <p className="font-mono text-lg text-gray-800">{currencyFormatter.format(investment.value)}</p>
            <p className={`text-sm font-mono ${investment.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {investment.change >= 0 ? '+' : ''}{currencyFormatter.format(investment.change)} ({investment.changePercent}%)
            </p>
        </div>
    </Card>
);

const LoadingAnalysis: React.FC = () => (
    <div className="flex items-center space-x-3 text-gray-600">
        <svg className="animate-spin h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p>Aura is scanning the markets for insights...</p>
    </div>
);

const COLORS = { Stock: '#3b82f6', ETF: '#22c55e', Crypto: '#f59e0b' };

const InvestmentInsights: React.FC = () => {
    const [insights, setInsights] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const assetAllocation = mockInvestments.reduce((acc, inv) => {
        const existing = acc.find(item => item.name === inv.type);
        if (existing) {
            existing.value += inv.value;
        } else {
            acc.push({ name: inv.type, value: inv.value });
        }
        return acc;
    }, [] as { name: 'Stock' | 'ETF' | 'Crypto'; value: number }[]);

    const fetchInsights = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getInvestmentInsights(mockInvestments);
            setInsights(result);
        } catch (err) {
            setError('Failed to get AI insights. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInsights();
    }, []);

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Investment Insights</h1>
                <p className="text-gray-500 mt-1">Monitor your portfolio and discover new opportunities with AI analysis.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Asset Allocation</h2>
                    <div className="h-64 w-full">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie data={assetAllocation} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5}>
                                    {assetAllocation.map((entry) => <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />)}
                                </Pie>
                                <Tooltip formatter={(value: number) => currencyFormatter.format(value)} />
                                <Legend iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card className="lg:col-span-2 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">Aura's Insights</h2>
                        <button onClick={fetchInsights} disabled={isLoading} className="px-4 py-2 bg-blue-100 text-blue-700 font-semibold rounded-lg hover:bg-blue-200 transition-colors disabled:opacity-50 flex items-center gap-2">
                             <Icon path="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-11.667 0l-3.181 3.183m0 0v-4.992m0 0h4.992m-4.993 0l3.181-3.183a8.25 8.25 0 00-11.667 0l3.181 3.183" className="w-5 h-5"/>
                            Re-analyze
                        </button>
                    </div>
                     <div className="border-t border-gray-200 pt-4">
                        {isLoading && <LoadingAnalysis />}
                        {error && <p className="text-red-600">{error}</p>}
                        {!isLoading && !error && insights && (
                            <div className="prose prose-p:text-gray-600 prose-headings:text-blue-600 prose-strong:text-gray-900 max-w-none">
                                 {insights.split('\n').map((line, index) => <p key={index}>{line}</p>)}
                            </div>
                        )}
                    </div>
                </Card>
            </div>
            
            <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Holdings</h2>
                <div className="space-y-4">
                    {mockInvestments.map(inv => <InvestmentRow key={inv.id} investment={inv} />)}
                </div>
            </div>
        </div>
    );
};

export default InvestmentInsights;
