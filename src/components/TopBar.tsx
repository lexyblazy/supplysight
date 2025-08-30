import React, { useState } from 'react';

const TopBar: React.FC = () => {
  const [selectedRange, setSelectedRange] = useState('7d');
  
  const dateRanges = [
    { id: '7d', label: '7d' },
    { id: '14d', label: '14d' },
    { id: '30d', label: '30d' }
  ];

  return (
    <div className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">
              SupplySight
            </h1>
          </div>
          
          <div className="flex items-center space-x-2">
            {dateRanges.map((range) => (
              <button
                key={range.id}
                onClick={() => setSelectedRange(range.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  selectedRange === range.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar; 