import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-white border border-gray-200/80 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;