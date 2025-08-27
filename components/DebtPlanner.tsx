import React, { useState } from 'react';
import Card from './Card';
import Icon from './Icon';
import { getDebtPayoffStrategy } from '../services/geminiService';
import { mockDebts } from '../services/mockData';
import type { Debt } from '../types';

const currencyFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

interface Strategy {
    strategyName: string;
    reasoning: string;
    payoffOrder: string[];
    projectedDebtFreeDate: string;
}

const DebtCard: React.FC<{ debt: Debt }> = ({ debt }) => (
    <Card className="p-4">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-lg font-semibold text-gray-800">{debt.name}</p>
                <p className="text-sm text-gray-500">{debt.type}</p>
            </div>
            <div className="text-right">
                <p className="text-xl font-mono text-red-600">{currencyFormatter.format(debt.balance)}</p>
                <p className="text-sm text-gray-500">{debt.apr}% APR</p>
            </div>
        </div>
    </Card>
);

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center space-x-2">
        <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="text-gray-600">Aura is analyzing your debts...</span>
    </div>
);


const DebtPlanner: React.FC = () => {
    const [extraPayment, setExtraPayment] = useState(200);
    const [strategy, setStrategy] = useState<Strategy | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateStrategy = async () => {
        setIsLoading(true);
        setError(null);
        setStrategy(null);
        try {
            const response = await getDebtPayoffStrategy(mockDebts, extraPayment);
            const parsedResponse = JSON.parse(response);
            setStrategy(parsedResponse);
        } catch (err) {
            console.error(err);
            setError('Failed to parse AI strategy. The AI may be busy, please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold text-gray-900">Debt Payoff Planner</h1>
                <p className="text-gray-500 mt-1">Let Aura craft the most effective strategy to become debt-free.</p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockDebts.map(debt => <DebtCard key={debt.id} debt={debt} />)}
            </div>

            <Card className="p-6">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="flex-1">
                        <h2 className="text-xl font-semibold text-gray-800">Generate Your AI Payoff Plan</h2>
                        <p className="text-gray-600 mt-1">How much extra can you pay towards debts each month?</p>
                    </div>
                    <div className="flex items-center gap-4">
                         <label htmlFor="extra-payment" className="text-lg font-mono text-gray-800">{currencyFormatter.format(extraPayment)}</label>
                         <input
                            id="extra-payment"
                            type="range"
                            min="50"
                            max="1000"
                            step="50"
                            value={extraPayment}
                            onChange={(e) => setExtraPayment(Number(e.target.value))}
                            className="w-48 accent-blue-600"
                        />
                    </div>
                    <button 
                        onClick={handleGenerateStrategy} 
                        disabled={isLoading}
                        className="w-full md:w-auto px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-500 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                        <Icon path="M9.953 16.122a3 3 0 01-5.657-2.316m5.657 2.316a3 3 0 005.657 2.316m-11.314-4.632a3 3 0 015.657-2.316m-5.657 2.316a3 3 0 00-5.657 2.316m11.314 0a3 3 0 01-5.657 2.316m5.657-2.316a3 3 0 005.657 2.316M9.953 8.122a3 3 0 015.657-2.316M9.953 8.122a3 3 0 00-5.657-2.316m11.314 4.632a3 3 0 01-5.657-2.316m-5.657 2.316a3 3 0 005.657-2.316" className="w-5 h-5" />
                        Generate Plan
                    </button>
                </div>
            </Card>

            {isLoading && <Card className="p-6"><LoadingSpinner /></Card>}
            {error && <Card className="p-6 bg-red-50 border-red-200"><p className="text-red-700">{error}</p></Card>}
            {strategy && (
                <Card className="p-6">
                    <h3 className="text-2xl font-bold text-blue-600 mb-2">{strategy.strategyName}</h3>
                    <p className="text-gray-600 italic mb-4">"{strategy.reasoning}"</p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Recommended Payoff Order:</h4>
                            <ol className="list-decimal list-inside space-y-2">
                                {strategy.payoffOrder.map((debtName, index) => (
                                    <li key={index} className="text-gray-700 bg-gray-100 p-3 rounded-lg flex items-center">
                                      <span className="mr-3 text-blue-600 font-bold">{index + 1}</span>  {debtName}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg flex flex-col items-center justify-center text-center">
                            <p className="text-gray-500 text-sm">Projected Debt-Free Date</p>
                             <p className="text-3xl font-bold text-green-600 mt-2">{strategy.projectedDebtFreeDate}</p>
                             <p className="text-xs text-gray-500 mt-2">Based on ${extraPayment}/mo extra payment.</p>
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

export default DebtPlanner;
