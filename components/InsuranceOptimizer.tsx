import React, { useState, useEffect } from 'react';
import Card from './Card';
import Icon from './Icon';
import { getInsuranceAnalysis } from '../services/geminiService';
import { mockInsurances } from '../services/mockData';
import type { Insurance } from '../types';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const InsuranceCard: React.FC<{ insurance: Insurance }> = ({ insurance }) => (
    <Card className="p-5 flex flex-col h-full">
        <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-purple-100 rounded-full">
                 <Icon path="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.017h-.008v-.017z" className="w-6 h-6 text-purple-600"/>
            </div>
            <div>
                <p className="text-xl font-bold text-gray-800">{insurance.type} Insurance</p>
                <p className="text-sm text-gray-500">{insurance.provider}</p>
            </div>
        </div>
        <div className="mt-auto space-y-2">
            <p className="text-gray-600">{insurance.coverage}</p>
            <p className="text-2xl font-mono text-purple-700">{currencyFormatter.format(insurance.monthlyPremium)}<span className="text-base text-gray-500">/month</span></p>
        </div>
    </Card>
);

const LoadingAnalysis: React.FC = () => (
    <div className="flex items-center space-x-3 text-gray-600">
        <svg className="animate-spin h-5 w-5 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p>Aura is analyzing your policies for optimization opportunities...</p>
    </div>
);


const InsuranceOptimizer: React.FC = () => {
    const [analysis, setAnalysis] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAnalysis = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await getInsuranceAnalysis(mockInsurances);
            setAnalysis(result);
        } catch (err) {
            console.error(err);
            setError('Failed to get AI analysis. Please try again later.');
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        fetchAnalysis();
    }, []);

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Insurance Optimizer</h1>
                <p className="text-gray-500 mt-1">Ensure you're adequately protected without overpaying.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockInsurances.map(ins => <InsuranceCard key={ins.id} insurance={ins} />)}
            </div>

            <Card className="p-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-gray-800">Aura's Analysis</h2>
                    <button onClick={fetchAnalysis} disabled={isLoading} className="px-4 py-2 bg-purple-100 text-purple-700 font-semibold rounded-lg hover:bg-purple-200 transition-colors disabled:opacity-50 flex items-center gap-2">
                        <Icon path="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0l3.181-3.183m-11.667 0l-3.181 3.183m0 0v-4.992m0 0h4.992m-4.993 0l3.181-3.183a8.25 8.25 0 00-11.667 0l3.181 3.183" className="w-5 h-5"/>
                        Re-analyze
                    </button>
                </div>
                <div className="mt-4 border-t border-gray-200 pt-4">
                    {isLoading && <LoadingAnalysis />}
                    {error && <p className="text-red-600">{error}</p>}
                    {!isLoading && !error && analysis && (
                        <div className="prose prose-p:text-gray-600 prose-ul:list-disc prose-ul:ml-5 prose-li:marker:text-purple-500 max-w-none">
                            {analysis.split('\n').map((line, index) => {
                                if (line.trim().startsWith('*') || line.trim().startsWith('-')) {
                                    return <p key={index} className="flex items-start"><Icon path="M9 12.75L11.25 15 15 9.75" className="w-5 h-5 mr-2 mt-1 text-purple-500 flex-shrink-0" />{line.substring(1).trim()}</p>;
                                }
                                return <p key={index}>{line}</p>;
                            })}
                        </div>
                    )}
                </div>
            </Card>

        </div>
    );
};

export default InsuranceOptimizer;
