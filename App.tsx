import React, { useState } from 'react';
import TabBar from './components/Sidebar'; // The file is Sidebar.tsx, but it's now a TabBar
import Dashboard from './components/Dashboard';
import DebtPlanner from './components/DebtPlanner';
import InsuranceOptimizer from './components/InsuranceOptimizer';
import InvestmentInsights from './components/InvestmentInsights';
import BudgetingTool from './components/BudgetingTool';

export enum View {
  Dashboard,
  Budget,
  Investments,
  Debt,
  Insurance,
}

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.Dashboard);

  const renderView = () => {
    switch (activeView) {
      case View.Dashboard:
        return <Dashboard setActiveView={setActiveView} />;
      case View.Budget:
        return <BudgetingTool />;
      case View.Investments:
        return <InvestmentInsights />;
      case View.Debt:
        return <DebtPlanner />;
      case View.Insurance:
        return <InsuranceOptimizer />;
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans antialiased">
      <div className="relative">
        <main className="p-4 sm:p-6 lg:p-8 pb-24">
          {renderView()}
        </main>
        <TabBar activeView={activeView} setActiveView={setActiveView} />
      </div>
    </div>
  );
};

export default App;