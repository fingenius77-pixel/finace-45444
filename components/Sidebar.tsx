import React from 'react';
import Icon from './Icon';
import { View } from '../App';

interface TabBarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
  iconPath: string;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ iconPath, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 group w-16 h-16 ${
      isActive ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
    }`}
    aria-label={label}
  >
    <Icon path={iconPath} className="w-7 h-7 mb-1" />
    <span className="text-xs font-medium">{label}</span>
  </button>
);

const TabBar: React.FC<TabBarProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { view: View.Dashboard, label: 'Dashboard', icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z' },
    { view: View.Budget, label: 'Budget', icon: 'M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414-.336.75-.75.75h-.75m0-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-1.5a1.125 1.125 0 01-1.125-1.125v-9.75c0-.621.504-1.125 1.125-1.125h.375m-13.5 6.075v2.175c0 .621.504 1.125 1.125 1.125h2.25c.621 0 1.125-.504 1.125-1.125v-2.175a2.25 2.25 0 00-4.5 0z' },
    { view: View.Investments, label: 'Invest', icon: 'M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941' },
    { view: View.Debt, label: 'Debt', icon: 'M14.25 7.756a4.5 4.5 0 100 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { view: View.Insurance, label: 'Protect', icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.017h-.008v-.017z' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-lg border-t border-gray-200/80 z-50">
      <nav className="flex justify-around items-center h-full max-w-lg mx-auto px-2">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            iconPath={item.icon}
            label={item.label}
            isActive={activeView === item.view}
            onClick={() => setActiveView(item.view)}
          />
        ))}
      </nav>
    </footer>
  );
};

export default TabBar;
