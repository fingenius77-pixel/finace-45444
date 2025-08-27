import React, { useState, useEffect } from 'react';
import Card from './Card';
import Icon from './Icon';
import { getBudgetingAdvice } from '../services/geminiService';
import { spendingData, mockAccounts } from '../services/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const LoadingAnalysis: React.FC = () => (
    <div className="flex items-center space-x-3 text-gray-600">
        <svg className="animate-spin h-5 w-5 text-pink-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p>Aura is analyzing your spending habits for savings opportunities...</p>
    </div>
);

// A more futuristic tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        // In our stacked chart, payload[0] is the "value" bar.
        // Its original value is in its payload property.
        const originalValue = payload[0].payload.value;
        return (
            <div className="bg-gray-800/80 p-3 border border-pink-500/50 rounded-xl shadow-lg backdrop-blur-sm">
                <p className="label text-sm text-gray-300 font-medium">{label}</p>
                <p className="intro font-bold text-white text-lg">{currencyFormatter.format(originalValue)}</p>
            </div>
        );
    }
    return null;
};

const BudgetingTool: React.FC = () => {
    const [advice, setAdvice] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const mockIncome = mockAccounts.filter(a => a.type === 'Checking').reduce((sum, a) => sum + a.balance, 5000); // Simulated income for prompt

    const fetchAdvice = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getBudgetingAdvice(spendingData, mockIncome);
            setAdvice(result);
        } catch (err) {
            setError('Failed to get AI advice. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAdvice();
    }, []);

    // Transform data for the futuristic stacked bar chart
    const maxValue = Math.max(...spendingData.map(d => d.value));
    // We create a "background" value to make the bars full-width (stacked)
    const chartData = spendingData.map(d => ({
        ...d,
        background: maxValue - d.value,
    }));

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Budgeting & Spending</h1>
                <p className="text-gray-500 mt-1">Take control of your cash flow with intelligent insights.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-3 p-6">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Spending Breakdown</h2>
                    <div className="h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart 
                                data={chartData} 
                                layout="vertical" 
                                margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
                                stackOffset="expand" // This makes it a 100% stacked bar chart
                            >
                                <defs>
                                    <linearGradient id="colorPink" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#c026d3" stopOpacity={1}/>
                                        <stop offset="100%" stopColor="#db2777" stopOpacity={1}/>
                                    </linearGradient>
                                </defs>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" stroke="#6b7280" fontSize={13} tickLine={false} axisLine={false} width={120} />
                                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(236, 72, 153, 0.1)' }} />
                                {/* The main value bar, rounded on the left */}
                                <Bar dataKey="value" stackId="a" fill="url(#colorPink)" radius={[10, 0, 0, 10]} barSize={24} />
                                {/* The background bar, to fill the rest of the space, rounded on the right */}
                                <Bar dataKey="background" stackId="a" fill="rgba(229, 231, 235, 0.8)" radius={[0, 10, 10, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card className="lg:col-span-2 p-6">
                     <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-gray-800">AI Budgeting Advice</h2>
                        <button onClick={fetchAdvice} disabled={isLoading} className="p-2 bg-pink-100 rounded-full hover:bg-pink-200 disabled:opacity-50">
                             <Icon path="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-11.667 0l-3.181 3.183m0 0v-4.992m0 0h4.992m-4.993 0l3.181-3.183a8.25 8.25 0 00-11.667 0l3.181 3.183" className="w-5 h-5 text-pink-600"/>
                        </button>
                    </div>
                    <div className="border-t border-gray-200 pt-4 h-96 overflow-y-auto">
                        {isLoading && <LoadingAnalysis />}
                        {error && <p className="text-red-600">{error}</p>}
                        {!isLoading && !error && advice && (
                            <div className="prose prose-p:text-gray-600 prose-ul:list-disc prose-ul:ml-5 prose-li:marker:text-pink-500 space-y-4 max-w-none">
                                {advice.split('\n').map((line, index) => {
                                    if (line.trim().startsWith('*') || line.trim().startsWith('-') || /\d\./.test(line.trim())) {
                                        const content = line.replace(/^[\*\-\d\.]\s*/, '');
                                        return <p key={index} className="flex items-start"><Icon path="M9.813 15.904L9 15.25l-.813.654-.286 1.894.183 1.834.494.434.654.813.813-.654.494-.434.183-1.834z" className="w-5 h-5 mr-3 mt-1 text-pink-500 flex-shrink-0" />{content}</p>;
                                    }
                                    return <p key={index}>{line}</p>;
                                })}
                            </div>
                        )}
                    </div>
                </Card>
            </div>
            <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-800">Upcoming Bills & Subscriptions</h3>
                 <p className="text-sm text-gray-500">Aura has detected these recurring charges.</p>
                 <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="p-3 bg-gray-100 rounded-lg text-center">
                        <p className="text-gray-800 font-medium">Netflix</p>
                        <p className="font-mono text-pink-600">$15.99</p>
                        <p className="text-xs text-gray-500">Next on Aug 5</p>
                    </div>
                     <div className="p-3 bg-gray-100 rounded-lg text-center">
                        <p className="text-gray-800 font-medium">Spotify</p>
                        <p className="font-mono text-pink-600">$10.99</p>
                        <p className="text-xs text-gray-500">Next on Aug 12</p>
                    </div>
                    <div className="p-3 bg-gray-100 rounded-lg text-center">
                        <p className="text-gray-800 font-medium">Gym</p>
                        <p className="font-mono text-pink-600">$45.00</p>
                        <p className="text-xs text-gray-500">Next on Aug 1</p>
                    </div>
                    <div className="p-3 bg-gray-100 rounded-lg text-center">
                        <p className="text-gray-800 font-medium">Car Insurance</p>
                        <p className="font-mono text-pink-600">$150.00</p>
                        <p className="text-xs text-gray-500">Next on Aug 1</p>
                    </div>
                 </div>
            </Card>
        </div>
    );
};

export default BudgetingTool;
